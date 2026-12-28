# LaVey LV

Web interactiva en 3D del rapero LaVey LV. Una celda acolchada e inundada que se transforma con cada sección: LaVey LV, Génesis 7:11, Videoclips, Redes sociales, Merchandising y Tour.

Esta es la versión 8.

## Verla en tu ordenador

Descarga el repositorio, abre una terminal en la carpeta y, con Python 3.9 o posterior, ejecuta:

```
python3 servidor.py
```

Después entra en http://127.0.0.1:8080. Abrir `index.html` con doble clic no funciona: el navegador bloquea los modelos 3D si no llegan desde un servidor.

## Publicarla con Netlify

1. En Netlify, abre el proyecto y conéctalo a este repositorio (rama `main`).
2. Deja vacío **Build command** y pon `.` en **Publish directory**.

Desde entonces, cada cambio que se suba a `main` se publica solo.

Netlify, tal como está, solo sirve los archivos: la lista de espera de Merchandising no guarda los correos, abre un email ya escrito para que la persona lo envíe. Para guardarlos hace falta `servidor.py` en un alojamiento con Python, en el mismo dominio y detrás de HTTPS.

El plan gratuito añade la insignia «Powered by Netlify» abajo a la derecha. El menú le deja sitio cuando aparece.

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
| `servidor.py` | Servidor local y lista de espera |

## Lista de espera

`servidor.py` guarda cada correo una sola vez en `privado/espera.sqlite3`. Para sacar la lista:

```
python3 servidor.py --exportar altas.csv
```

La carpeta `privado/` y los CSV tienen datos personales. Están en `.gitignore` para que no se suban nunca al repositorio.
