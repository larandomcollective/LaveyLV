# LaVey LV

Web interactiva en 3D del rapero LaVey LV. Una celda acolchada e inundada que se transforma con cada sección: LaVey LV, Génesis 7:11, Videoclips, Redes sociales, Merchandising y Tour.

Esta es la versión 8.

## Verla en tu ordenador

Descarga el repositorio, abre una terminal en la carpeta y, con Python 3.9 o posterior, ejecuta:

```
python3 servidor.py
```

Después entra en http://127.0.0.1:8080. Abrir `index.html` con doble clic no funciona: el navegador bloquea los modelos 3D si no llegan desde un servidor.

## Publicarla con Cloudflare

1. En Cloudflare, entra en **Workers & Pages → Create application → From Git repository** y elige este repositorio.
2. Deja vacío el comando de compilación. El de publicación es `npx wrangler deploy`.

`wrangler.jsonc` ya dice qué se publica y `.assetsignore` qué se queda fuera. Desde entonces, cada cambio que se suba a `main` se publica solo.

La lista de espera de Merchandising guarda los correos en la base de datos `lavey-lv-espera` de esa cuenta de Cloudflare. Para verlos: **Storage & databases → D1 → lavey-lv-espera → tabla `espera`**.

## Qué hay en cada archivo

| Archivo | Contenido |
| --- | --- |
| `index.html` | Estructura de la página |
| `web.js` | Los textos y enlaces (arriba del todo) y toda la escena 3D |
| `estilo.css` | Colores, letras y tamaños |
| `clips/`, `portada.jpg` | Miniaturas de los videoclips y portada del disco |
| `g/`, `m/`, `x/` | Logos, personajes y texturas de la sala |
| `s/` | Imágenes fijas para equipos sin 3D |
| `t/` | Tipografías |
| `three.js` | Librería 3D (three.js r170) |
| `cloudflare/espera.js` | Lista de espera en la web publicada |
| `servidor.py` | Servidor para probarla en tu ordenador, con su propia lista |

## Lista de espera en tu ordenador

`servidor.py` guarda cada correo una sola vez en `privado/espera.sqlite3`. Para sacar la lista:

```
python3 servidor.py --exportar altas.csv
```

La carpeta `privado/` y los CSV tienen datos personales. Están en `.gitignore` para que no se suban nunca al repositorio.
