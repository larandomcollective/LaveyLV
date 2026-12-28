"""LaVey LV · Web y lista de espera. Solo requiere la biblioteca estándar de Python 3.9+."""
import argparse
import csv
import json
import os
import re
import sqlite3
import sys
import time
from contextlib import closing
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Lock
from urllib.parse import unquote, urlsplit

HERE = Path(__file__).resolve().parent
SITE = HERE / 'index.html'
# Solo se sirve lo que forma parte de la web. La base, los CSV y este archivo, nunca.
FOLDERS = {'clips', 'g', 'm', 's', 't', 'x'}
PUBLIC = {'.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
          '.json': 'application/json; charset=utf-8', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg'}
DB = Path(os.getenv('LAVEY_DB', str(HERE / 'privado' / 'espera.sqlite3')))
ADDRESS = re.compile(r"([a-z0-9_%+'-]+\.)*[a-z0-9_%+'-]+@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}", re.I | re.ASCII)
lock = Lock()
rates = {}

def valid(s):
    return isinstance(s, str) and len(s) <= 254 and len(s.split('@')[0]) <= 64 and bool(ADDRESS.fullmatch(s))

def init():
    DB.parent.mkdir(mode=0o700, parents=True, exist_ok=True)
    with closing(sqlite3.connect(DB)) as cx, cx:
        cx.execute('CREATE TABLE IF NOT EXISTS espera(email TEXT PRIMARY KEY COLLATE NOCASE, alta_utc TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)')

def insert(email):
    with closing(sqlite3.connect(DB, timeout=4)) as cx, cx:
        cx.execute('INSERT OR IGNORE INTO espera(email) VALUES (?)', (email,))

def export(dest):
    with closing(sqlite3.connect(DB)) as cx, open(dest, 'x', encoding='utf-8-sig', newline='') as fh:
        writer = csv.writer(fh)
        writer.writerow(['email', 'alta_utc'])
        for email, stamp in cx.execute('SELECT email, alta_utc FROM espera ORDER BY alta_utc'):
            writer.writerow([("'" if email[0] in '=-+@' else '') + email, stamp])

class Web(BaseHTTPRequestHandler):
    server_version = 'LaVey'
    sys_version = ''
    def setup(self):
        super().setup()
        self.connection.settimeout(12)

    def log_message(self, *args):
        pass

    def headers_for(self, status, mime, n, extra=()):
        self.send_response(status)
        self.send_header('Content-Type', mime)
        self.send_header('Content-Length', str(n))
        self.send_header('Cache-Control', 'no-store' if self.command == 'POST' else 'no-cache')
        self.send_header('X-Content-Type-Options', 'nosniff')
        self.send_header('Referrer-Policy', 'strict-origin-when-cross-origin')
        for name, value in extra:
            self.send_header(name, value)
        self.end_headers()

    def result(self, status):
        b = json.dumps({'ok':status == 200}).encode()
        self.headers_for(status, 'application/json; charset=utf-8', len(b))
        self.wfile.write(b)

    def public_file(self):
        parts = [p for p in unquote(urlsplit(self.path).path).split('/') if p] or [SITE.name]
        if len(parts) > 2 or (len(parts) == 2 and parts[0] not in FOLDERS) or not all(re.fullmatch(r'[a-z0-9][a-z0-9_.-]*', p) for p in parts):
            return None
        path = HERE.joinpath(*parts)
        return path if path.suffix in PUBLIC and path.is_file() else None

    def do_GET(self):
        path = self.public_file()
        if path is None:
            return self.send_error(404)
        mime = PUBLIC[path.suffix]
        with path.open('rb') as fp:
            size = os.fstat(fp.fileno()).st_size
            first, last, status, extra = 0, size - 1, 200, [('Accept-Ranges', 'bytes')]
            asked = re.fullmatch(r'bytes=(\d*)-(\d*)', self.headers.get('Range', ''))  # Safari pide la música por trozos
            if asked and any(asked.groups()):
                if asked[1]:
                    first, last = int(asked[1]), min(int(asked[2] or last), last)
                else:
                    first = max(0, size - int(asked[2]))
                if first > last:
                    return self.headers_for(416, mime, 0, [('Content-Range', f'bytes */{size}')])
                status = 206
                extra.append(('Content-Range', f'bytes {first}-{last}/{size}'))
            left = last - first + 1
            self.headers_for(status, mime, left, extra)
            if self.command == 'HEAD':
                return
            fp.seek(first)
            while left > 0 and (chunk := fp.read(min(65536, left))):
                self.wfile.write(chunk)
                left -= len(chunk)
    do_HEAD = do_GET

    def do_POST(self):
        if self.path != '/api/espera':
            return self.result(404)
        if self.headers.get_content_type() != 'application/json':
            return self.result(415)
        if self.headers.get('Sec-Fetch-Site', 'same-origin') != 'same-origin':
            return self.result(403)
        try:
            if 'Origin' in self.headers and urlsplit(self.headers['Origin']).netloc.lower() != self.headers['Host'].lower():
                return self.result(403)
            length = int(self.headers.get('Content-Length', '0'))
            if length <= 0 or length > 1024:
                return self.result(413)
            payload = json.loads(self.rfile.read(length))
            if not isinstance(payload,dict) or not valid(payload.get('email')):
                return self.result(400)
        except (TypeError, ValueError, RecursionError):
            return self.result(400)
        ip, minute = self.client_address[0], int(time.monotonic()//60)
        with lock:
            if len(rates) > 1000:
                for key in [key for key in rates if key[0] != minute]:
                    rates.pop(key,None)
            key = (minute,ip)
            rates[key] = rates.get(key,0) + 1
            if rates[key] > 60:
                return self.result(429)
        try:
            insert(payload['email'].lower())
        except sqlite3.Error:
            return self.result(503)
        return self.result(200)

if __name__ == '__main__':
    os.umask(0o077)
    parser=argparse.ArgumentParser(description='LaVey LV · lista de espera')
    parser.add_argument('--port', type=int, default=int(os.getenv('PORT','8080')))
    parser.add_argument('--exportar', metavar='NUEVO.csv')
    args=parser.parse_args()
    init()
    if args.exportar:
        export(args.exportar)
        sys.exit(0)
    with ThreadingHTTPServer(('127.0.0.1', args.port), Web) as http:
        print('Web local en http://127.0.0.1:'+str(http.server_port), flush=True)
        try:
            http.serve_forever()
        except KeyboardInterrupt:
            pass
