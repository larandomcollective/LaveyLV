/* LaVey LV · versión 8 */
// las imágenes y los modelos se cargan por su ruta
const ARCH=new Proxy({},{get:(_,k)=>k}),DATOS=async f=>(await fetch(f)).json();
document.getElementById('au').src='amo_la_traicion.mp3';


/* ═════════ CONTENIDO: todo lo que se lee en la web se cambia aquí ═════════ */
const SPOTIFY='https://open.spotify.com/artist/0HXMbFAvtkiXltQkmmVUAS', DISCO='https://open.spotify.com/album/2ZquTdo10kiL4U45zy79Ff',
      INSTA='https://www.instagram.com/lavey_lv/', YT='https://www.youtube.com/@laveylv', MAIL='larandomcollective@gmail.com';
const TEMAS=['Frío','Muriéndome','Arsénico','Cielo','Justo antes','Oporto','Ego','Eva','Redstone','Ohisa','Maldición','A flor de piel','29 de marzo','Superhéroe','Amo la traición','Degeneraciones'];
// [miniatura en clips/, título, id de YouTube]
const CLIPS=[["intro", "Intro (Génesis 7:11)", "u-tJ0BzctRc"], ["eva", "Eva", "aWTHET9EsCA"], ["redstone", "Redstone", "Tkagmbj5L5o"], ["arsenico", "Arsénico", "VjUuDP4YaCE"], ["maldicion", "Maldición", "m-WaP0sFucA"], ["amo_la_traicion", "Amo la Traición", "5YUycW8eDTk"], ["ohisa", "Ohisa", "O2xrA73ca1M"], ["mi_superheroe", "Tu Hijo – Mi Superhéroe", "S7T1XFI-yiE"], ["full_album", "Génesis 7:11 – Full Album", "o1qSHrjM4Xc"]];
// [cuándo, qué, detalle]
const VIDEOS={2:CLIPS[3][2],7:CLIPS[1][2],8:CLIPS[2][2],9:CLIPS[6][2],10:CLIPS[4][2],13:CLIPS[7][2],14:CLIPS[5][2]};
const FECHAS=[['Sábado 23 de enero de 2027','Batalla de Promesas','LaVey LV es el finalista de Andorra. En la primera participación del país, se enfrentará en la final internacional a representantes de Chile, Perú, República Dominicana, Cuba, México, Argentina, España y otros países hispanohablantes.']];
// Cuando haya productos: ['foto.jpg','Nombre','35 €','https://enlace-de-compra']  → la tienda aparece sola
const MERCH=[];
const REDES=[
 ['Instagram','@lavey_lv',INSTA,'M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.600-.1 4.800c-.1 3.200-1.700 4.800-4.900 4.900-1.300.1-1.600.1-4.800.1s-3.600 0-4.800-.1c-3.300-.1-4.800-1.700-4.900-4.900C2.200 15.600 2.200 15.200 2.200 12s0-3.600.1-4.800C2.400 3.900 4 2.400 7.200 2.300 8.400 2.200 8.800 2.200 12 2.200zM12 0C8.700 0 8.300 0 7.100.1 2.700.3.300 2.700.1 7.100 0 8.300 0 8.700 0 12s0 3.700.1 4.900c.2 4.400 2.600 6.800 7 7C8.300 24 8.700 24 12 24s3.700 0 4.900-.1c4.400-.2 6.800-2.600 7-7 .1-1.200.1-1.600.1-4.900s0-3.700-.1-4.900c-.2-4.400-2.600-6.800-7-7C15.700 0 15.300 0 12 0zm0 5.800a6.200 6.200 0 1 0 0 12.400 6.200 6.200 0 0 0 0-12.400zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.400-11.800a1.400 1.400 0 1 0 0 2.900 1.400 1.400 0 0 0 0-2.900z'],
 ['YouTube','@laveylv',YT,'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z'],
 ['Spotify','LaVey LV',SPOTIFY,'M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z'],
 ['Apple Music','LaVey LV','https://music.apple.com/es/artist/lavey-lv/1548086007','M6.5 0h11Q24 0 24 6.5v11Q24 24 17.5 24h-11Q0 24 0 17.5v-11Q0 0 6.5 0ZM18.4 4.6q0-.9-.95-.72L9.2 5.56q-.9.19-.9 1.08v8.57q0 .75-.68.89l-1.88.38c-2.9.62-2.42 4.91.72 4.31 1.94-.31 2.99-1.13 2.99-3.23V9.83q0-.48.51-.58l6.76-1.37q.48-.09.48.43v5.12q0 .71-.68.86l-1.84.38c-3.08.67-2.22 4.96.83 4.28 1.91-.4 2.89-1.1 2.89-3.18Z'],
 ['TikTok','@laveylv','https://www.tiktok.com/@laveylv','M13.05.6h3.99c.08 1.7.68 3.01 1.74 4.03 1.09 1.07 2.37 1.58 4.02 1.71v4.06c-2.11-.04-4.1-.7-5.76-1.87l.01 7.61a7.53 7.53 0 1 1-8.73-7.36c.75-.12 1.48-.11 2.17 0v4.18c-.44-.15-.93-.19-1.45-.13a3.43 3.43 0 1 0 3.99 3.38z'],
];
const out='target="_blank" rel="noopener"';
// asterisco de brazos rectos y puntas cuadradas
const AST='<svg class="ast" viewBox="-12 -12 24 24" aria-hidden="true"><path d="'+[0,60,120].map(a=>{const c=Math.cos(a*Math.PI/180),s=Math.sin(a*Math.PI/180),p=(x,y)=>(x*c-y*s).toFixed(2)+' '+(x*s+y*c).toFixed(2);return'M'+p(-2.9,-11.6)+'L'+p(2.9,-11.6)+'L'+p(2.9,11.6)+'L'+p(-2.9,11.6)+'Z'}).join('')+'"/></svg>';
const PANEL={
 lavey:()=>`<h2 class="lg"><img data-f="x/logo_normal.webp" src="${ARCH['x/logo_normal.webp']}" alt="LaVey LV" width="1400" height="448"></h2><div class="go album arriba"><a href="${SPOTIFY}" ${out}>Escuchar en Spotify</a><a href="https://music.apple.com/es/artist/lavey-lv/1548086007" ${out}>Escuchar en Apple Music</a><a href="https://www.youtube.com/watch?v=u-tJ0BzctRc&amp;list=PLXqTglmaDngt-4khxcbyeV33vvLckRuzy" ${out}>Ver en YouTube</a></div><p class="big">Se inició en las batallas de gallos. Hoy su poesía se mueve entre el neo boom bap, el trap y el drill.</p><p>Su último disco es Génesis 7:11, producido por VendettaBeats_ y con videoclips de La Random Collective.</p><p>El 23 de enero de 2027 representa a Andorra en la final internacional de Batalla de Promesas, contra los finalistas del resto de países hispanohablantes.</p>`,
 genesis:()=>`<h2 aria-label="Génesis 7:11">G<span class="ac">e</span>nesis 7:11</h2><p class="ver">«Aquel día fueron rotas todas las fuentes del grande abismo, y las cataratas de los cielos fueron abiertas.»</p><div class="disco"><img src="${ARCH['portada.jpg']}" alt="Portada de Génesis 7:11: un arca de madera navega sobre una ciudad inundada" width="720" height="720"><ol>${TEMAS.map((t,i)=>`<li><i>${i+1}</i>${VIDEOS[i]?`<a class="temavideo" href="https://www.youtube.com/watch?v=${VIDEOS[i]}" ${out} aria-label="${t} · Ver videoclip en YouTube">${t}${AST}</a>`:t}</li>`).join('')}</ol></div><div class="leyenda">${AST}Videoclip en YouTube</div><div class="go album"><a href="${DISCO}" ${out}>Escuchar en Spotify</a><a href="https://music.apple.com/es/album/g%C3%A9nesis-7-11/6827084408" ${out}>Escuchar en Apple Music</a><a href="https://www.youtube.com/watch?v=o1qSHrjM4Xc" data-v="8" ${out}>Verlo entero</a></div>`,
 videoclips:()=>`<h2 aria-label="Vídeos"><img class="inicial" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMYAAAEvCAQAAAC0rnYoAAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAACYktHRAD/h4/MvwAAAAd0SU1FB+oMGBQzMgzFPykAACMESURBVHja5Z15fBRVtse/3VlISCAsQSK7rCKgAioICLg+cdSnKK7jjIrrODCjoo7juI0oKjpuI4iOqPhQcRCfOzjyXFEQBUUFZUdA9gAJCUk63ef90Z1e0pXuut11b3XwV58PVKpP1b3nnqq7nHsWj6ARXTiO4RTjBSpYwJts1FmcBgzjL/TGS4AqFvIySyjVV5hHkzCacAqHcyrDAMETuvoe17FOHzOO42Seomv4L2En8/ma91iOnmYT5w+vHCxTZYvUShABqYNfXpX2GkrUcwyRZeKXCIJ8VMsKuVxyxON8ic6z0F4myg6ROCbqzuZIsevNbOfoLstFGuRjnVwuTTNdGP3l3yIJmBDxyzjXG9rO8UASPnbKY1KSucJoJhNkTbhzaogJkQ3S3fWmTnYcKxuS8uGTt6S/ZGeeMLzSR96sV+WGmKiVqZLjenMnOlrKv23wISKyW+6UtpklDI+cKF+Hvgk7THwuXV1v8ETHYFllUxgiVTJDejpTrteBCVk2xzOT/niD4o0XeNxZG9qZmJmmjJYcZIsPQcjlAmbQ3Yli0xdGE8bwP7TFEzoIn8VfqTvLI9/Fpk6ObHJs8RE8z2EQszkyvJpKGekL41zuo0TxHh8+HW3oGKrZr3hHX55lWLriSE8Y2ZzDFLoo3uVnAUvSq7ZmfMcH+JXuyKI/M+mfZrlpDTlDZHXcgJZs4PPJ69LO9SE62dFT5tgcwKPPF0gL9wbwwXRSvGMX9/JHfknzDdKPldzATAKKd7VT7iVikJ1WlfMU71/H1Xyc4eNFHdZzLd8xXmne50lv1Ejny/CQpVB4DR9zCR80ElEAlPMAf2KZwvfhpUk6BaYijGa0AuBghircdQeX8YUTbWQUr3MxD1Jtk7opndMpTHU/4yCuZBxFCOAlx9aXUcMi/soXyj1wpsDLOTxIJ1u8LuVd2tGaLL7lLb6xLcYglMb7djJDaXYRxDTp5vrsKL3DK0PlP1F7G/Zmj+vlGrVyVIg7y0ypkYDSsVWul9auN6YTR2d5RPYrcr9drlApw3431Y/HGVnvo/LEnQXPy1lGJbCcaaxwqXPRgT78lt7k0ZqjLFrBql2qeJJ72WPz+Tal1lc+UFgETZWWrr/JOo8ustT2IrdaHrK752FvNtWPfzAi7l5rLSbU8Cm73X6JtWIj8yx5t2qXHK7lTgrsPNbOou1w/sXRST7H6G6qmiq3W0szhHJL3q3bpSm30Jbb2JHsscmF0Zd/cLRSVWsUJ3SND0KZEn0Ol+PnRioTkyXrpo7gMUYoVnUd6023jmEIq5M1bD1kcRmTaJ70uQmOw+RL2wNVHSrlz64PsPqPljJFqpXaJSBV8rAUJnpqogK7yVu2Fjexv70izV1vKhNHd/lWURgilTIp0cyq4cJ6yBypURRGjbwunVxvJlPH4bJOAkrCECmXOyRPVRjF8p6obRqJ1MprjcAiysljsCyNMQBNLgyRUhnX0NfRUDEPNviwhgt9p9HroFQPjwyRtYrCENnc0CtrXcR/yQZFLUxA3vgVdVDRbXWkbFNuq8cl1+ppVlPbg7iOThYmKYlNVz7iZ7dnnC5AWMVcmyY9kfMLGU1W/MOshHERJ6VQrUNp5nbLuILcFPa9i7mVwyyux30sI2Rfkj7Pum/0yQWudxpuHLfHmXrb2ecJyOfSLFk3lcM1NE3pDclmgtsvqQtoxaVWHU5SeDiW4+tfrC+MYQxKuWJd3G0XV9ArxVcX4GoKYy/ECqMj96fRpDkc7ma7uIJ+9pTjljiBcbGK2vrCOCYNy588Tne5aUwji75pfBlNGE7b6AvemPPL06paDkNo4WbbGEdH+qVleXYsPaL/jH7UuVyYVtU8tOVgF5vGPLpZTlDto4gnop0jooVxGnlpVi43PYu6RodCitJ8Ql8GRP6ICKM1Bzvix/RrQlZK09pYRLkRRJp/kANzIe+vTJxZaRqOA/SLnEYarx1t0n5wsbIPU2OGM1P5gyKnEWFkOfBWt+F8il1oFnfQmfEOPCXKAjkigO0OxIvJ4nfc6EKzuIFWTElqYGAHX0VOI8JYxHcxRHtZTyqxYy6jtzutYxhjGJzCXXt5kjejfFQ28ELkx+AAlEUJ3UOakgDbKaSQcn6hfQpdVzF/ZvwBbznVlyvra5ZsoZL/RaimIy3oSi7byKaYfSGzP0Hy5LyovdxS+X0o8ITqtmvd+Wb5L9cV23oPr0xMoV2C/26TxXK7FEgrWSEiIitlrkwK7pIiOTJWfom6qVIWyua0hCHyUmL7oEZ/NJPtKQojiI3ylPxDSsN/++U5aSMgbeXnFDZHEtP55DzXG0zncW+K7RI5rxVfDF2Z/E7wkkNHx3vUbK52uU/XiXZpa6c9ccvFZrQGLwH2aahwlwNYf3sGhzj+zAAB8LKXmfhivsKG/C7qf62J6NpwQfqBTTISHTibwpTbpSG6VSwELxU8zIcElExNktM142zau91uWnAUw9NoF2s6P0+zOLjoW8XVLMPp4KBH08ftdtOCkx0PzxTgAZ4KdlMA6xnleBiJlo4oCzIPhzr8vL38hXuD3h51K+xtXMN8xbA+v06kvudtjXuZWhfdKqLu+IkrWONoMQfmAJ7u3l40fEzkichsNlr3VM5SR6s9iFzNDWMehzqoBhVe5OFoZ9S6pUcJY+nDqY5W/GLW8IrOQO6G0ZLz+b2DzxOyOIp8lrA5fEWy5RT5RqocVIfUYa+slFekt2S5rsBI98iX6+VHKQur+9Jrl7or+2Sr7JA1Milod4tkybn1HD6cE0YQm+X8hl2nGsVRJFOl2vF2iQ7Y/4p0FJBiWZb2w5LRrZffud6gqR/N5Xmp0dIukbNKuV6yveQZWJx15gnOa5TDuYfDmc1vydFcTj7dyfPiRGzb5GjOI4xphOIo4X5OdsA6Kjk8ZgQRRDsmcrKx0pyBh/sZZais/fi91LKzXifphNbWiq4zL3Ck2+2rgAKe5EID7SKAj7Xs97KHmWlrHe3SteI2x9UJuuBhFBeSY6RdYAWfgJcq3jDop3pUSgYubqA5Y41tkAlfsDw4ZixkoTEWO3NbhqdrqMNNnGKsLH8w9roX2K8cEz91eDjB2JCYDvpyqcHJjZ+foG42VWU05uxNKZl/mURzxsU6eGlGgFVQJ4xn2WSw6EP4k8HSUsEgzjGytggiwD1B3W1QGIv5l0FWcxnpgPuBPuQwnNYGy9vM28GTun7xdaPsDuQEo+Wp4SD+YLS85XXbDHXCqDY6arTklgx2xbwxFHjfFNbVhZ+sE0ZlcDw3hv4ZazuSx3FGy9vN53Ubr3XC2Mo0aoxW4gqDQ6R9eDmfbkZLXBoZIuqE4We24ewWp9SLrJ4Z6MoVtDRa4ktWBgmb2W60EoUZqcPtbFyV+XXk1BtzuUa7djJyNZveht/B5PDQiwJN/FrTlfGDtTCeZZV27WT01SH8JsP8xrvwF438xtNVcXu0HWd0Y+zkn0ZZL+ayDDMB/a0GX5VE+I73ov+MfTMXGs6LNDzDhHGi4fIWsTH6z1hhlLHaaGWy007A6SRaGA55Wca3scktYoWxiWe0+DE1jHEORN9wCmfT1Wh5a/nf2AuxwqhherTHvgEMYpx2Mxh7GMJNjho1J8cMdsVeqD+bKWUdTrvNJEIh1zIqA+ZUfbnHeGSHefUvxDfDdMMJP3vwKNe4GjTMy2ieN65HnmfhgGFhzjhFoxmjNZ1fPpL+LhlvZsn4sE+2KX5Ftspx8XWx6iBeMawyBC8jeMJxBy17JV/CZLKNO/YsYa1VZeKxho+NjhtBDOVxehku08tFPOjCBGIPr7HV4rrlpztC1hn+bINXPpUBRruo32m3Lreme9O6PtbzmAV8bvxtARjGY4479jaMoa58FQDPWV+2FkYtd1GtWWtrTTeUPxqa6DbhWtpo4yMR3Xw+UhEGrGKydq2tNd1VHGNEGCMYgdeoljr4/xbuaSjZasNv4Wyr8d4AOnGsoXLciDRayzssaejHhoWxnAfrL9eNIJcTjViOOBGTVh0ruJ/yhn5sWBg+pnGP8RUHwCjOdqFUE1jF2ET9TeLB8inDRgp1dTowc9QEmJY47EFiYRQaNf+NoMSAS40Y3kgDD5WJy0wsjGtdUVEABrZ59hreuQEPVya24U0sjFRSxDkBr4EhfE/DA6k29E+cWT2xMNxSbGcxVHsZLV3JK5hwz8T9bR0rZDFC88SzkBMyzBiCTBUGdNZqNJPFHVzgCl+/JPoxsTBmuFJhgPYa1em9+IgbDHVSErMZsZEPExEn7gxeYLxLMf+LtCkrcjiHoYY2k/w8xy/kMJJBeCnnQXYmIk8sjCoeYVr4r/gNJ7H8zQm6JtpWGgWMiCtbFx/LuJFyPPTids5mHrOpTVS1xMIQPmQBw0LnnrhfPXFnztHpGs1y6FSvZH18rKYcEH7kYgqoSFa1ZCyv5l/s0dQs7kAMxig9JcrnPako7MymZvM2AWObS3Vn+lDFUmN8FDGNK+0HdkoujAqu5k0EU5tLHs2D6z6eYo0xPjpytf2piJ2euZK7+F5rA5nFl3xmUEmYa3/0s0e4gZXGKq8fPnYbFIaCU7c9YfSOzkB6AKCZQU9bhVmhPdJ2dDZWeRPIMWhBWGhfy2aP0EOW5jnOgYtmNm2z8jjf3pdxoIWYNxmcw14L53MVj9oj3cEWY5U3gU/tLMEcwr7EKpAQenMdLewJ43NmG86toXe1MYupMft8Pm3C8fNxYuVgCCV0t/sR1fA02zQ2Tjy8Wuc7Pu5mAh+E39lybQZ7a3iGvTbocvHan3h9z380No55VPI0d4ZjMxbRU0spfqbzpS3KpmB3NgXwN0bSpd61KspopsVufCWLtDRPBHmcHN7jz3L0O5zCJPyMoRPLeNnWVMFDHtCAf4bVkSVXyO4YP4QlcrOMlttljeN+DbUyUbNnhkdOC6dRddY/Y48UpVCbK0VE7K8P/czmxShzz6/5PZOZw4O84/hbG4pmqREtGKtplz03hXi4EuwwVWww9jCezZwK+PmaR0KOUK3o4DhD2YxmVmz0AIfRUluApXwms4cPbU1oI1jHVkrUP/As8YbPc2SkvCgVGtyvfpCBWrupHmnWLzHdF9JdsT6FcpuUqVsn1a03criS0fSgE1a7wOmiLV2jw2JpgGhcyQygn2IUln08SctUTcU68QSna7S6aqY5sqxQq9GfL5cjlYPT7uG21JqzLf/kN1rXyF7NFoU1mhexqUyVq1NhOZ+pnKZZj6t787WcRQoTj/1sYT1eulBMQZSNSA2l+DgotEqIQFIL9a8ujCLu4wztmzO6hbGbOZxKgU3q68LOwsfzB1rSFMFPOR/yHPu4gqs5LKZF1qU43Veeh5wp27XNQiJnu+R8zcu+LvKZzfr5pFXMbPIg6SqHSKfw4s4r/WWKVIbpa+Q+yU2lTqpjRja9KQ7dq9NUZ5F2XdgGVhKwVb/YXsDPdtayjp/DCsAAS7mZC1kVph/KKErUex3VG4oZbWFX57QlXg3PaM8JKzzNaIoU6gdQxAlRIcKqWckyfECAX9hO99A9wxnORm7lNbWFq6ow2jaqfGKJsZAlHK90Ryf+ygUUhQQl1LCapayihLZ04dAY8XXkPjbyidLzFfu1x7WuXCNn76SgblM9WskKm/ULjhltZZbUWNBVi78BPp7XO2aYSgo1UHuk9GIm090W5X6Ck/iunGO5UGzYTE1Ra6cqDFNZ9pprzz1zCINtdtJfhnTVzZUn9IohDTLVjWx/XYIPbVjKMuwsWyt4LLRDrm5RoujcrCoMU0nkvtWeO7CWvTaEUc3/sCB0vsvWbnY0FJ2bVYXxga62iUElf9OeVfMQ+tng/kv+Hk5lsZbXFL+ONUrUysK4mzns17zo+5ERBiLBVbIef9L6PR7ln7qH63mMUtt81PJ/alXKukuNvoKF7KSEthr9Gl7gFQNWWhV8y5EckqR+5XwStXCrZh6b2Uxnmtngo4YZavkPVYUBe1nEEvrRnmizz+jlTvzKVY1uK/ONWPztppbRSep3GCcxkkEM51C2UAl8xycMiEnf1RAf2fjVFIapqNBrqdAayGI0Pm5hg8YSgmjGuUlp8hgcztP8CItZwH76246pcjnLmaIQQTultesszStwv8yRXtpX4BeHNK06NQlfS0/7NVL/MrycxWmhSaEu/2kPvyGbP2jOOHsyTTTzAS0ose/1pS6MkUwOZS3W6Qeeyxls4Wrl2tlHG9qH5pI6+aim0n6VVKe2rZlgLOXHaVqfPsxIVpttKibVqsK4zmB2PZ2xn/MZaiSD6/aGYthaQVUYF2VQWp50UMQwI/5YHWlvnzhTtba6kWMoFGZXBtonVhXGgeJmqdsuqw5NVfI4qQpDt3W4OZjxBFcK2KoqjIcNZ2T6VUFVGJ/wdMraWFU6nXsn+8OGNXr5qFAJEKUqjAo+ocxANBoPHmZpFEYpsyg3wMe6xAG30xMGzOd9Iy7t83hS49NrmaXdaxB8PMxm++SeFKZHY3iepuhUI1Qxi78mDjvqAAYxmw4O81HBapbjoxXN2co/+Uxp/qms6+wmr0mtZm3nXCnQrrNFkPEO81Ejz0vb1Oujbt75MKfi1aztLKZEdf84JcxnHwUO8rGP/6Tj96E6ZtzLf9NE+8A3gIXcYGC1P5BCR/koYEBaGjXFT2l1mpst9unK5U+aO6lTZIPjfGySS6McUBUP1QH85yjvab1xbWE9h+j6JIAT+Se98DjOxzYmMZs9+NRTJGWqRSHoTWjSlr/Xsxp37smPsIl9/JuBqiqXTBaGThRwuOYSzmRaXKyVJFCdTa2LsazWt3csoNV2ykO2Za2c5KM/w9TmhKrCmMKA0A64/jFjmWLd1BCwqJWzfHhooVYl1W7qbV4wFpNtnsZn+2zFR0sXirMjdUXhnbxMLbq1ncI+5mtspt38J8362aFT2HJNRRiwi0uZAdq1tl9pjWFQzmts0b54PVNtczeV2ZSf+/hJY0MFsUpz6rbPVJTbKaIHN9vPEZDq1LaTge38dZqNn8tZp33083Jm4sx89cnVMZAnaamZDajSvmuyy8C+jFJoNHVh9OcRjZnCTKLcgDCUYqCoCqMFtzD0AFm3f2IgwXZAJTyearMOY7QRUYjqHD0FLA5FWdTLhwJUG/YqjfHLohEwss9uItWugjhU1SFHNqCVcV43pV8YJRyiecdS8aVSN3K00so4r5sygbPI17CfEUunFNNdXRhmvgwT6BAO7afzC9fYTf1kaKfPa2Ca4A1NPHXysVXFOlmV5amGcrLoTdkQRK32L9HPbH5UYVoNH/KmAW0n7DaQy6ZCOx97eUxlLaMqjN3MTVMba49umYEoJfna+Sikn0qFVIXhPWB8l9pylHaHmVwmqESuVvd21euDWodB3KHVAbIpN3KiFuuQWPSjr31iVWGMtB2qIT3kMY5rND6/DZfExWnWgSIOsk+sKow/GmCgDpdrfHaOgU0A0OxG1sUIC0G00PhsE+oW5XIyWRmuNwSfmaycHucT7UawwwgLQbyn8dmeTAwuoCqMmWmb4Nil+4GHNPLtY4cRPnxU6xPGHH4xsujz8SrrNQpjJ28Y4WOHShAz9W7qNY1NFMH3zNK6KVrBa9rjg4KfGSpGTarCqGSFdhagjGu0W2bN51PtisIyntSpmzKjDvmMxdrLECq0C6MZZ6iQq84p2nCW5RaLs5syqpGVU0EfBuLRvLmUzbV8YT+4n+qXcSvHGRj4zlEJDJQSinmUgQYG8F4cYb9SqsIYrEifGnKZSGetJRRxrBFO8mwn2SKV/QwzGKaY80UVphZ9Wlfg+uNtBFGgVTNlTjflVwkJpSqMuQZMIsFcY+nGFp0GCSt53wgTZiwKdcPHVJbbJ1cfM8wI48DADqbqNHwWQ93UgYEClU3X1PYzTGg7TUA/H0X8Ta95py+cSbux29rqz8QpdKGDfb2t+pex0kBmiwMHuSohj9SF8QVvqwxKGQsz264BFSdOdWH4eVw1/1wGwmMkyLCwWCVgZCoDuH6XXf3wG8nq9DOTdObPgNTyNGUadvGmgWXl12q7iakI43it6a/MoIzpWvfYgzhazUlbXRgd+fMBYfz8heYQSgAd+LtKLAl1YRzLMDyNftHn5Ri6aV/0eTiREfYrpd7/55AdmhY25kVfK+4M+07o5CNbxVVb/cs4MPSpRQw1Uk6tTuuQ4JehH0o7ZCk930wyEyWos1xrZP2tFAAlBYihtZLSJpn6W76KDRwWLoq4M2f8p3drzhFQSynt0qifXbo9KvHk1L+MxbyET7OJi/C+5k2snbxpxNZ2Nd/oFAY8rV2VUMsszYZsFXxjYCIirFfR46UijJ3a2fDQXHsJTQzobT1qIcQz03Mpm7EqjokpoCUnG1Git1fxHcxMYUBflZVrCmhuyKKwlc50oqbQghKtz8/WmoMgghy9O33Q3Ehvq/c1MWUk56PKPnEqLF+iYsybIkyEODKB7Sr5wNUXfQO4ilzNfg2wldVaG0liAhzp4sPPXJVlgLowetNNu9bWz/N8pFwzFfjYFR419PGB2jacujByHYnfuYZZbCafnpxlMYmdwYOaI2uW85WBaA9ZDCTLvhZMXRi1DqjYAsxiIvvx0Ilj6glDeImbtPuB7OENTjOwY3kw7dhol9gd4wIv5xDgA37h4rjwWAG+ZZeBOnzEVwzXXoqS55K6MPJoEh6gUh/4enIrl1BOl3A2zLpfvRxDiYFYzJvY6AAfyeia08Z+lELVCWRT+oSiXqar7fTSmb4UWtCdyzyO0D61zQrtUuvV2nZiqP0XXpXlE7hYcyMB9ONlRmneixvIQANrmRzGRO2bJIFqdW6kWDsDAIfyDKdoXOkXMY6eRjg5wn45qsLoZoQB8HAwr3Kytq+jNWcY2gXPigrLnASZrHQo4DFtfudZ2ndMIrA9gc5kYXjoyUOanPPFoFuDbb1tJgsDvAxmrJYnmxSGbY1FZgsD4Di3K5A2bAsjU1M2RM4O4yRWEwBq2e1gEEmPAa1t8Mz2nDBTk5lEfmvDu5RRQ4C9vM10Vjpiieshy4iDpYcavrNbKVVhKIQ/dAw5oXji7enO8czmYQdUldVs4hADda9mBv9nlzjrLrWH942JBOWxOLP6LJ2iy6I9I7iAaqA1rWiKTyVQShQqqOKEcG+ui4+93Mwk+5ZTal9GXga4kOVyKM8A1ZSzkU/5ih9YS5ninrafT/mRAZrr+jpTVchVGrc3t3BW1N/reIFvaMl4+mtmygpNaEJr+lPGJraxPySMBUyztRfShNPprr2OqkYPYvfoK9+JX6JxpHgFQc6WrVFXA1IfAcvf9NDVygI5WjxJueki2w3Ur0KG2G5fRGGdcTd961EPDUl+Hp9pf8fsIoshTLahgMhRSTKSMvK5mUL75HaF0dqiK5oQSmxSyd1G/PDs4jgbVnyS4sCvinbO589oyX0WqZQ7c38ohM9y7tcc018FXs6xQWVGZ6vkLmpHGCVM5CLLob4fFwHg5wnmZFAkqv9O+j6aChiZpVJOMmF051neZ2yDPd8fQv9v4Q4DscXtog9jklD4KTNSk3wVVX1iufVkDn0SUhSFz3LiFj/7+Zx9gJdOHKZsbbWLspTXyIUMoGnCqB07eYNLUny6CpSEkXiy9YKNKVyQsr3MlOp6dC9IK0EQjwyU5UpTQp+8KRfJybI05SnmJ9ItyUTyDNmmfWobkA1ykv2pbeIvo4dN7WQ2tzKanHoWuHMpDf29lDUcGvcMq+f5+JZ7WMs2dpHN+xwRR1fBlXwPQBceoHcDzzuKMTyDD6GWKstBdD5fcGbcnRmdaNeedjKHK8JWpZGrke2bAPdxBB2TaDv9rGEWE6MmAkFny1i66fw7pCj8ntqoVECxdPlM4lo2UMta5rKEtnQIzZ92soD9QCWLGEUuerW2lUq+iQk/nHk2u6l8S7oxMc86X5aHV8mrZVO91byISLVMlw5Rd/STlXHlVsg90lFKpJ00F6RAFtnoLnbKx7JafKG/tsoEaSII0lm2aO6m/PKKNLffTXkSfkVn87LFGx+RI7zHb4B8SsMpCCN0t/NQlKtINsXkh7Z0qmnP63FLM6GC3VGLsXwOrvee7WEBVRyDBwiwikcZzG1xNvHJ3uRKJjKFMmAyEzR+GcJyTlKxjUzcTb3Fi1zR4K/CV9wAQC3vMjru9wlk15vuehB87CaH/paT5cLQVbFQS2/hY76kL2fTIvRrZ/qyNwXbqgIm0YUv8TJE+d6GUMl8ttOZY8O2tX6+4ipFM9Ukn86A0Dwo/nP0yWzpF6YbKStsft41skN2i1+5G5gtLaWjLNTaraRKVyPXS7EgHWScfCQ/yyZZK09JHxsKy5gjGUGWjJLvJRBVgRrZLPdIV2krBTF0PeQ+WSPV2hrlexkg3eqNIpkhjFqZKPmhdsiW5tJaWkur8BWFw2Nj5jWY8yikOQH2UkM577KwAU19N55jmMN74JHzS1jE+3TROvtJhW4blzJPqTtqAHY0JwtZSC5NCVCRZPd5LcsZ5kS1LFFAdkZGR9zOdmcelM2eKClv5BFesXQJrLGlBgwucZw11YmcC9WUUuLY89TpKlnLHHpyWpQXuZ8PQ4vQtJEd49Xdh8kcxANp+EhXEb9hlawb2M+H9KBHUrp8dvA2PaK0YGa7qc+YzatsIZdrmRQ22nyLhxzbG4kbqEqlq/rQEz5Okx2KA+QeuUHayWnyU9KBdL40kyPkO1cG8P3ykvQIc5kjF8t8WSGfyl+kcxqtFTebiq/cyLQeebpskNoGmS2V1fUUitMlRxCkvSwOXws0cPcquUYeCK+l9QvDJ6XyjTwsh4o3bprqsbiW5uGRQNzn2D6tKGjZjGAIo6ICpUQ++O/5mh4cFaMRep+xobSCvZgeWoY13F2UU0WxkW6qkhdZwxY+V4lxkB48Ej8+FKS9heqlC6dzQ0yA3TIWMItTuZDcGNoqHuUuagAvt3J3xphi/8TRxgPwx322FZLn7McXdYy17BzKpKUgSFN53FD3Y4fuB22t0OAR/x7O0xjX0tq8v1moczgu6WapSSiY2DiF+sLw87JGI5bEW5DXaI4xpQYXjI/qC2O51jzcn1he3RZa1xxtnv0EKDVfZH1hrFWJw6qMF3k97tpeJocGSicCxDgHU4lToxCrmypjLjs0lraLmwhwZlSzl3I/UzIuh1OA1TzhQrkxM4jnJVf7nKFYnpfK0MzlF7ku6pftac1+nKPzy2dytPm5lOREL/re4o9GDNHaMjy0SbuNj6IUkKXhsKNuqsbLmc6z9l2/HMSYOmGU8hZ3GUh8kwj7wluWZoWxh31U4QeE73iSRSpBHh3EF9nATr7mGV5zpQLRMJM5rz4+ZwrLWGskO1li5GVzETtZoTkmf+ZiJ/fxjtuVqEM2r7hdhTCSLzZr6um10kU1M/jYbbbDCGSKWg5I0izVvMGDLHNwGryDR7k/g7JxLrZjkGAKx/IUhwNWA24tL3MTpfSifXih2owzo0KRqQ3g1czhORao5JfUju6ZJAzozY0cRnvaRS1GhRrWMpP7LRSYWfTiSo4kmyJ6xXVh1sKo5kc28zRvZ15S1MwSBkATjuV8zqFN6O+9zOQJfqqnuOvACRRSwRqWUQb0Za6FuWi8MNbyPNNVkt+aROYJA6A5PcMeq9WsrOfZ7eEMbqYPudSwm6XcwWou44E4nXBs3j/hXabxMysMuVamAheW/ekdTeWv4T32OvVFRVI1xyo5L7TXnsGH++En1FDIeO6u56nqTer37ecZXnW76snRuIRRwARuSMFpWBrHojaT1hnJ0YnxKWWE8diPLesmGpcwclXSScWgUfQAjUsYVWxJ6b6A/XjkbqJxCWMjUywcFncnEZHwOXPcrrodNC5hVPIUz9Yzy97EzYxjSQN3+FjNP7jS7YrbhNtza+WjQKZIeWgNEZBVcr5ki1cGytIoG1wRn2yVSXK4dJISjUZ5Dh+ZuQJPjGZcwAC8QICX+DR0tQvXRA3vu3mdL2lkzP0/HIV9nY6agNcAAAAldEVYdGRhdGU6Y3JlYXRlADIwMjYtMTItMjRUMjA6NTE6MzMrMDA6MDCvL8MqAAAAJXRFWHRkYXRlOm1vZGlmeQAyMDI2LTEyLTI0VDIwOjUxOjMzKzAwOjAw3nJ7lgAAACh0RVh0ZGF0ZTp0aW1lc3RhbXAAMjAyNi0xMi0yNFQyMDo1MTo1MCswMDowMH7gSVMAAAAASUVORK5CYII=" alt="V"><span class="ac"><i>i</i></span>deos</h2><ul class="clips">${CLIPS.map(([f,t,id],i)=>`<li><a data-v="${i}" href="https://www.youtube.com/watch?v=${id}" ${out}><img src="${ARCH[`clips/${f}.jpg`]}" alt="" width="672" height="288">${t}</a></li>`).join('')}</ul>`,
 tour:()=>`<h2>Tour</h2><ul class="gira">${FECHAS.map(([a,b,c])=>`<li><time datetime="2027-01-23">${a}</time><b>${b}<small>Las finales</small></b><span>${c}</span></li>`).join('')}</ul><p>Las próximas fechas se anuncian en Instagram.</p><p>Contratación: <a href="mailto:${MAIL}">${MAIL}</a></p><div class="go"><a href="${INSTA}" ${out}>Seguir en Instagram</a></div>`,
 merch:()=>MERCH.length?`<h2>Merch</h2><ul class="tienda">${MERCH.map(([f,n,p,u])=>`<li><a href="${u}" ${out}><img src="${f}" alt="">${n}<br>${p}</a></li>`).join('')}</ul>`
  :`<h2>Merch</h2><form id="espera" novalidate>
<label class="big" for="correo">Entra en la lista de espera</label>
<div class="alta"><div class="direccion"><input id="correo" type="text" name="email" placeholder="Tu email" inputmode="email" maxlength="254" autocomplete="email" autocorrect="off" autocapitalize="none" spellcheck="false" aria-label="Email, escribe tu usuario de Gmail o una dirección completa" aria-describedby="respuesta" required><button class="dominio" type="button" title="Cambiar el dominio" aria-label="Cambiar el dominio gmail.com">@gmail.com</button></div>
<button class="apuntar" type="submit">Apuntarme</button></div>
<div id="respuesta" role="status" aria-live="polite"></div></form>`,
 redes:()=>`<h2>Redes</h2><ul class="red">${REDES.map(([n,u,h,d])=>`<li><a href="${h}" ${out}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>${n}<span>${u}</span></a></li>`).join('')}</ul>`};

/* ═════════ ESCENAS, en el orden del videoclip ═════════
   p = momento de la historia: 0 sentado · 1 flotando · 2 esqueleto · 3 sin acolchado, pentagrama · 3,7 cadenas · 4 medusas y setas · 5 fuego
   Cada página mira a la pared que queda a la derecha de la anterior: rincón, z−, x+ (puerta), z+, x− (fuego) y otra vez el rincón.
   c = dónde está la cámara [x,altura,z] · m = a dónde mira · v = campo de visión. En metros; la celda mide 3,4 × 3,4 × 2,8 */
const SC={
 inicio:{p:1,c:[1.12,1.36,1.12],m:[-.42,1.06,-.42],v:69,logo:1},
 lavey:{nav:'LaVey LV',p:0,c:[.78,.98,.78],m:[-.50,.47,-.50],v:54},
 genesis:{nav:'Génesis 7:11',p:1,c:[.68,1.21,1.372],m:[-.36,1.045,-.32],v:66},
 videoclips:{nav:'Vídeos',p:2.96,c:[0,1.23,1.45],m:[0,1.099,-.52],v:66},
 redes:{nav:'Redes',p:3.68,c:[-1.10,1.085,.31],m:[1.63,1.26,-.12],v:64},
 merch:{nav:'Merch',p:4,c:[-.34,1.14,-1.22],m:[.20,1.09,1.52],v:71},
 tour:{nav:'Tour',p:5,c:[1.13,1.12,.35],m:[-1.68,1.125,.08],v:60}};
const ORDER=['lavey','genesis','videoclips','redes','merch','tour'],BPM=130,FASE=.42,VOLUMEN=.05; // VOLUMEN: de 0 a 1
const $=s=>document.querySelector(s), B=document.body, clamp=(x,a,b)=>Math.min(b,Math.max(a,x)), mix=(a,b,t)=>a+(b-a)*t, ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const still=matchMedia('(prefers-reduced-motion:reduce)').matches, tactil=matchMedia('(pointer:coarse)').matches;
$('#nav').innerHTML=ORDER.map(k=>`<button data-k="${k}" aria-pressed="false">${SC[k].nav}</button>`).join('');
new ResizeObserver(()=>document.documentElement.style.setProperty('--nav',$('#nav').offsetHeight+'px')).observe($('#nav'));
let seed=5;const R=()=>{seed=(seed*16807)%2147483647;return seed/2147483647},rr=(a,b)=>a+(b-a)*R();

/* ───────── motor ───────── */
let T=null,ren,scene,cam,G={},FISH,TUR,CAD,FUE,AIR,LUZ,PADS=[],HOM={},JEL=[],AGUA,HAZ,post,ready=false;const cv=$('#c');
const Q=1.7,H=2.8; // media celda y altura
const img=async u=>{const i=new Image();i.src=u;await i.decode();return i};
const tex=async(u,col,rep)=>{const t=new T.Texture(await img(u));t.colorSpace=col?T.SRGBColorSpace:T.NoColorSpace;t.anisotropy=8;if(rep)t.wrapS=t.wrapT=T.RepeatWrapping;t.needsUpdate=true;return t};
const texR=async(u,col,w)=>{const i=await img(u);if(i.width<=w)return tex(u,col);const[c,g]=cvs(w,Math.round(w*i.height/i.width));g.imageSmoothingQuality='high';g.drawImage(i,0,0,c.width,c.height);const t=new T.CanvasTexture(c);t.colorSpace=col?T.SRGBColorSpace:T.NoColorSpace;t.anisotropy=8;return t};
const cvs=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
/* Maldición • tileable material fields, built once, RGB = capillary staining, thread height, pores */
function surfaceFields(){
 const n=512, bytes=new Uint8Array(n*n*4);
 let state=112071;const rand=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
 const noise=Array.from({length:8},(_,j)=>{
  const m=2<<j,d=Float32Array.from({length:m*m},rand),mask=m-1;
  return(x,y)=>{
   const a=x*m/n,b=y*m/n,i=a|0,k=b|0,dx=a-i,dy=b-k,u=dx*dx*(3-2*dx),v=dy*dy*(3-2*dy);
   const l=(k&mask)*m,h=((k+1)&mask)*m,p=i&mask,q=(i+1)&mask;
   return mix(mix(d[l+p],d[l+q],u),mix(d[h+p],d[h+q],u),v);
  };
 });
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const f=noise[0](x,y),a=noise[1](x,y),b=noise[2](x,y),c=noise[3](x,y),d=noise[4](x,y),e=noise[5](x,y),g=noise[6](x,y),h=noise[7](x,y),r=rand();
  const k=(x+y*n)*4,s=.15*f+.23*a+.18*b+.16*c+.12*d+.08*e+.05*g+.03*r;
  const u=(x+.78*b+.38*e)*Math.PI/2,v=(y+.88*c+.32*g)*Math.PI/2;
  bytes[k]=clamp((s-.5)*430+128,0,255);
  bytes[k+1]=clamp(115+40*Math.cos(u)+29*Math.cos(v)+28*Math.cos(.5*(u+v))+45*(r-.5)+38*(g-.5),0,255);
  bytes[k+2]=clamp(173+44*(r-.5)+84*(h-.5)+65*(g-.5)-145*ss(.72,.93,e*.35+g*.65),0,255);
  bytes[k+3]=255;
 }
 const t=new T.DataTexture(bytes,n,n,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipMapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t;
}
const SURFACE=`
uniform sampler2D fields;
uniform float uBone;
vec3 tripField(vec3 p,vec3 n){
 vec3 w=n*n;w*=w;w/=max(dot(w,vec3(1.)),.001);
 return texture2D(fields,p.yz).rgb*w.x+texture2D(fields,p.zx).rgb*w.y+texture2D(fields,p.xy).rgb*w.z;
}
vec3 relief(vec3 N,vec3 eye,float h){
 vec3 dx=dFdx(eye),dy=dFdy(eye),r=cross(dy,N),s=cross(N,dx);
 float det=dot(dx,r);vec3 grad=r*dFdx(h)+s*dFdy(h);
 return normalize(N-sign(det)*grad/max(abs(det),1.e-10));
}
`;
const MARROW=`
 vec3 detail=tripField(op3*3.3,on3);
 vec3 patina=tripField(op3*1.63+.19,on3);
 float mineral=tripField(op3*10.41-.101,on3).r;
 float enamel=step(2.5,vT)*(1.-step(4.5,vT));
 float calc=.55*detail.r+.31*patina.r+.14*mineral;
 float pitting=1.-smoothstep(.37,.62,detail.b);
 float stain=clamp(.73*(1.-vC.a)+.36*smoothstep(.45,.76,calc)+.15*pitting,0.,1.);
 stain*=1.-.72*enamel;
 float fissure=0.,orbit=0.;
 if (vT>.5 && vT<1.5) {
   vec3 s=(op3-vec3(0.,1.766,.004))/vec3(.00104,.001008,.001016);
   vec2 uv=vec2(abs(s.x)-32.5,s.y-(abs(s.x)-32.5)*.09);
   orbit=(1.-smoothstep(.75,1.1,length(uv/vec2(21.8,18.7))))*(1.-smoothstep(57.,81.,s.z))*smoothstep(-5.,27.,s.z);
   float vein=(ns(s.xy*.32)-.5)*4.6+(ns(s.zy*.87)-.5)*1.6+(mineral-.5)*1.2;
   float seam=abs(s.z-26.+.25*s.y+vein);
   float rear=abs(s.y-66.-.43*s.z+vein);
   float par=abs(s.x+vein+.8*sin(s.z*.25));
   fissure=max((1.-smoothstep(.05,.85,seam))*smoothstep(12.,40.,s.y),
   max((1.-smoothstep(.1,.88,rear))*(1.-smoothstep(-47.,-22.,s.z)),(1.-smoothstep(0.,.84,par))*smoothstep(70.,92.,s.y)*(1.-smoothstep(-4.,4.,s.z))));
 }
 diffuseColor.rgb*=mix(vec3(1.17,1.18,1.21),vec3(.41,.32,.23),stain)*mix(.83,1.13,mineral)*(1.-.57*fissure);
 diffuseColor.rgb*=1.-.98*orbit;
`;
const CANVAS_WEAVE=`
 float hood=step(1.5,vT)*(1.-step(2.5,vT)),sock=step(2.5,vT)*(1.-step(3.5,vT)),pants=step(.5,vT)*(1.-step(1.5,vT));
 vec3 detail=tripField(op3*(3.1+hood*1.7+sock*1.4),on3);
 vec3 patina=tripField(op3*1.25+.17,on3);
 float grain=detail.g-.5;
 float tide=smoothstep(.5,.84,patina.r*.75+detail.r*.25);
 float stain=clamp(.45*tide+.37*smoothstep(.34,.81,patina.r+grain*.29)+.28*(1.-vC.a)+.06*pants,0.,1.);
 vec3 flax=op3*mix(660.,453.,hood)+vec3(grain*.29,detail.b*.18,patina.g*.35);
 vec3 wt=pow(abs(on3),vec3(4.));wt/=max(.001,dot(wt,vec3(1.)));
 vec3 fiber=cos(flax*6.283185);
 vec3 warp=fiber.yzx*fiber.zxy*.55+max(fiber.yzx,fiber.zxy);
 vec3 fw=fwidth(flax);
 float weave=dot(wt*(1.-smoothstep(vec3(.26),vec3(.84),max(fw.yzx,fw.zxy))),warp);
 float dirt=smoothstep(.57,.83,patina.r*.48+detail.b*.23+detail.r*.29);
 float wear=1.-dirt*.4+.05*smoothstep(.71,.88,detail.b);
 diffuseColor.rgb*=mix(vec3(.89,.847,.756),vec3(.38,.271,.184),stain)*(.87+grain*.59+(detail.r-.5)*.32+.05*pants+weave*(.22+.10*hood))*wear;
 vec3 mancha=vec3(0.);
 if(hood>.5){
  vec2 cu=vec2((op3.x+.125)/.26,(op3.y-1.56)/.34);
  mancha=texture2D(cara,cu+.0016*vec2(grain,detail.r-.5)).rgb*smoothstep(-.05,.30,on3.z)*smoothstep(.035,.06,op3.z);
  float hilo=.80+.40*detail.g;
  diffuseColor.rgb*=mix(vec3(1.),vec3(.40,.335,.27),clamp(mancha.g*hilo,0.,1.));
  diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.56,.185,.12),clamp(mancha.b*hilo*.80,0.,1.));
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.011,.0105,.011),clamp(mancha.r*(hilo+.1),0.,.965));
 }
`;

const NOISE=`float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float caus(vec2 p,float t){p=p*3.4-250.;vec2 i=p;float c=1.,q;for(int n=1;n<5;n++){q=t*.6*(1.-3.5/float(n));i=p+vec2(cos(q-i.x)+sin(q+i.y),sin(q-i.y)+cos(q+i.x));c+=1./length(vec2(p.x/(sin(i.x+q)/.005),p.y/(cos(i.y+q)/.005)));}
 c=1.17-pow(c/4.,1.4);return clamp(pow(abs(c),7.)*1.25,0.,1.);}
`;
/* Todo lo que hay en la celda pasa por aquí: agua (tinte, niebla, cáusticas), sombra de los rincones y disolución */
const PF=tactil?3:5; // pasos de niebla
const AGUA_GLSL=`uniform float uT,uL,uCa,uDen,uVis,uDis,uPen,uTur;uniform vec3 uFoco;uniform vec3 uTin,uFog;varying vec3 wp3;varying vec3 op3;
vec3 mojado(vec3 q,vec3 n){float nl=uL+(ns(wp3.xz*1.7+vec2(uT*.35,-uT*.22))+.5*ns(wp3.xz*4.1+wp3.y-uT*.5)-.75)*.62,a=smoothstep(.34,-.34,wp3.y-nl);
 vec3 e=wp3-uFoco;q*=mix(1.,.20+.92*exp(-dot(e,e)*vec3(.62,.62,.62).x),uPen);                         // la luz no tiene origen: solo envuelve lo que está cerca de él
 if(a>0.){vec2 pool=wp3.xz+wp3.y*vec2(.39,.34);
 float c=caus(pool*.95,uT*.78)*clamp(n.y*.5+.72,0.,1.);
 vec2 l=pool*4.2;float speed=uT*.46;
 l+=.46*sin(l.yx*1.46+speed)+.23*sin(l*2.07-speed*1.42);
 float web=sin(l.x*2.+sin(l.y*1.6+speed))+sin(l.y*2.+sin(l.x*1.9-speed));
 float lace=1.-smoothstep(.0,.31,abs(web));
 float curl=smoothstep(.41,.74,texture2D(fields,pool*.37+uT*.019).r);
 float ca=(c*.85+lace*curl*.70)*(.45+.63*smoothstep(.15,1.8,wp3.y));
 q+=a*q*ca*uCa;q*=mix(vec3(1.),uTin,a);}
 vec3 d=wp3-cameraPosition;float l=length(d),y0=cameraPosition.y,f=0.;for(int i=0;i<${PF};i++){float y=mix(y0,wp3.y,(float(i)+.5)/${PF}.);f+=smoothstep(.34,-.34,y-nl)/${PF}.;}
 float tb=1.+uTur*(1.4*ns(gl_FragCoord.xy*.0045+vec2(0.,-uT*.35))+.9*ns(gl_FragCoord.xy*.013+vec2(uT*.2,-uT*.5)));
 float shaft=.39+.65*smoothstep(.18,2.7,wp3.y)+.24*sin(dot(wp3.xz,vec2(5.,1.6))+wp3.y*.7+uT*.23);
 float mist=1.-exp(-max(0.,l*f-.36)*uDen*tb);
 vec2 shaftUV=vec2(dot(wp3.xz,vec2(.57,-.38))+.09*wp3.y+.011*uT,wp3.y*.039-uT*.008);
 shaft+=smoothstep(.32,.79,texture2D(fields,shaftUV).r)*.52*smoothstep(.24,2.7,wp3.y);
 return mix(q,uFog*(1.-uTur*.42)*shaft,mist);}
`;
const sea=(mat,vis,extra={})=>{mat.onBeforeCompile=s=>{Object.assign(s.uniforms,{fields:G.field,uBone:G.bone,uT:G.t,uL:G.nivel,uTin:G.tin,uFog:G.fog,uDen:G.den,uCa:G.ca,uPen:G.pen,uTur:G.tur,uFoco:G.foco,uVis:vis||G.uno,uDis:extra.dis||G.cero},extra.u||{});
 s.vertexShader='varying vec3 wp3;varying vec3 op3;varying vec3 on3;\n'+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
 {op3=position;on3=normal;vec4 w=vec4(transformed,1.);
 #ifdef USE_INSTANCING
 w=instanceMatrix*w;
 #endif
 wp3=(modelMatrix*w).xyz;}`);if(mat.userData.vs)s.vertexShader=mat.userData.vs(s);
 s.fragmentShader='varying vec3 on3;\n'+NOISE+SURFACE+AGUA_GLSL+(extra.fh||'')+s.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\n if(uVis<.999&&'+(extra.k==='figsienta'||extra.k==='plataSienta'?'1.-':'')+'h1(floor(gl_FragCoord.xy)*.37+3.)>uVis)discard;\n'+(extra.f0||''))
  .replace('#include <color_fragment>','#include <color_fragment>\n'+(extra.fc||'')).replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+(extra.fn||'')).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n'+(extra.fr||'')).replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n'+(extra.fe||''))
  .replace('#include <tonemapping_fragment>','gl_FragColor.rgb=mojado(gl_FragColor.rgb,inverseTransformDirection(normal,viewMatrix));')};mat.customProgramCacheKey=()=>(extra.k||'')+mat.type+(mat.userData.vs||'').toString().length;return mat};
// sombra en el suelo debajo de él: redonda si cuelga de pie; ancha como las piernas cruzadas, y más floja cuanto más alto, mientras sube sentado
const BAJO_EL=`uniform float uLot;float bajoel(vec2 w){vec2 f=w-uFoco.xz;float o=exp(-dot(f,f)*9.);if(uLot>.001){float h=clamp((uFoco.y-.75)/.57,0.,1.);vec2 c=vec2(dot(f,vec2(.7071,-.7071)),dot(f,vec2(.7071))-.15*smoothstep(0.,.2,h));
 o=mix(o,mix(1.,.97,smoothstep(.1,.75,h))*exp(-dot(c*c,mix(vec2(9.),vec2(4.4,9.5),smoothstep(0.,.28,h)))),uLot);}return o;}
`,RINCON=`float rin(vec3 p){vec3 d=vec3(1.7-abs(p.x),min(p.y,2.8-p.y),1.7-abs(p.z));return (1.-.42*exp(-d.x/.22))*(1.-.42*exp(-d.y/.22))*(1.-.42*exp(-d.z/.22));}
`;

/* ───────── la celda: cojines cosidos uno a uno sobre hormigón tallado ───────── */
async function celda(){const[j,cn,co,su,an,bn,ac,bc,sn,sc_,la,lv,mu,tc,tn]=await Promise.all([DATOS('x/cojin.json'),tex(ARCH['x/cojin_n.webp']),tex(ARCH['x/cojin_o.webp']),tex(ARCH['x/sucio.webp'],0,1),tex(ARCH['x/muro_a_n.webp']),tex(ARCH['x/muro_b_n.webp']),tex(ARCH['x/muro_a.webp'],1),tex(ARCH['x/muro_b.webp'],1),tex(ARCH['x/suelo_n.webp']),tex(ARCH['x/suelo.webp'],1),tex(ARCH['g/lavey.webp'],1),tex(ARCH['g/lv.webp'],1),tex(ARCH['g/muros.webp'],1),texR(ARCH['x/tour.webp'],1,tactil?1792:4096),texR(ARCH['x/tour_n.webp'],0,tactil?1536:4096)]);
 const g0=j.g,st=tactil||pr<1.2?2:1,g=(g0-1)/st+1,L=j.l;
 const sit=[];// pared: [origen, eje u, normal, giro]
 const P=[[[-Q,-Q],[0,1],[1,0]],[[-Q,-Q],[1,0],[0,1]],[[Q,-Q],[0,1],[-1,0]],[[-Q,Q],[1,0],[0,-1]]];
 P.forEach(([o,u,n],w)=>{for(let c=0;c<5;c++)for(let r=0;r<4;r++){const rej=w===2&&c===2&&r===3,a=(c+.5)*.68;sit.push({p:[o[0]+u[0]*a,rej?2.625:(r+.5)*.70,o[1]+u[1]*a],n:[n[0],0,n[1]],s:[2,(rej?.35:.70)/.34,rej?.75:1.15],w})}}); // encima de la rejilla solo cabe medio
 for(let x=0;x<5;x++)for(let z=0;z<5;z++)sit.push({p:[-Q+(x+.5)*.68,0,-Q+(z+.5)*.68],n:[0,1,0],s:[2,2,.55],w:4});
 for(let x=0;x<5;x++)for(let z=0;z<5;z++)sit.push({p:[-Q+(x+.5)*.68,H,-Q+(z+.5)*.68],n:[0,-1,0],s:[2,2,1.15],w:5});
 const suc={value:0},mo={value:0};G.moho=mo;
 const mat=sea(new T.MeshStandardMaterial({color:0xe4dfd3,roughness:.78,normalMap:cn,normalScale:new T.Vector2(1,1),envMapIntensity:.55}),null,{k:'cojin',u:{co:{value:co},su:{value:su},uMo:mo,la:{value:la},lv:{value:lv},mu:{value:mu},uLo:G.logo,uPie:G.pies,uPisa:G.pisa,uLot:G.lot},
  fh:BAJO_EL+RINCON+'uniform sampler2D co,su,la,lv,mu;uniform float uMo,uLo;uniform vec4 uPie[2];uniform vec2 uPisa;varying float vq;\n',
  fc:`float pint=0.;vec3 a=abs(vNo);vec2 w=a.x>.5?vec2(wp3.z+3.7,wp3.y):a.z>.5?vec2(wp3.x+9.1,wp3.y):wp3.xz*1.1+4.;vec3 s=texture2D(su,w*.36).rgb,s2=texture2D(su,w*.83+.37).rgb;
    float o=texture2D(co,vNormalMapUv).r;
 vec2 uv=fract(vNormalMapUv*2.);
 vec2 ds=min(uv,1.-uv);
 float edge=min(ds.x,ds.y);
 vec3 wear=texture2D(fields,w*.76).rgb, fines=texture2D(fields,w*3.12).rgb;
 float welt=1.-smoothstep(.005,.026,abs(edge-.042));
 float crease=1.-smoothstep(.0,.085,edge);
 float stitch=welt*(1.-smoothstep(.001,.005,abs(edge-.042)))*smoothstep(-.2,.25,sin((uv.x+uv.y)*172.79));
 float wet=uMo*(1.-smoothstep(uL-.04,uL+.08,wp3.y));
 float panelTint=h1(floor(vPo.xz*2.94)+floor(vPo.y*2.87)*21.);
 float edgeWall=smoothstep(1.05,1.65,max(abs(wp3.x),abs(wp3.z)));
 float low=1.-smoothstep(.10,.84,wp3.y);
 float corner=1.-rin(vPo);
 float seep=texture2D(fields,vec2(w.x*1.8,w.y*.20)).r;
 float growth=.26*s.r+.31*wear.r+.28*fines.r+.1*seep+.24*s.g+.16*s2.g+.15*corner+.083*low+.044*crease;
 growth-=.10*a.y*(1.-edgeWall);
 float damp=smoothstep(.49,.78,growth);
 float mould=smoothstep(.64,.79,growth+.08*(fines.b-.5));
 float crackle=1.-smoothstep(.51,.73,fines.b);
 float stain=smoothstep(.76,.88,seep)*smoothstep(.12,.5,s.r)*.6;
 float cavity=mix(.65,1.,o)*(1.-.089*welt-.14*stitch-.08*crease);
 diffuseColor.rgb*=cavity*mix(.38,1.,rin(vPo))*(.97+.058*panelTint+.13*(fines.g-.5)+.085*(wear.r-.5));
 diffuseColor.rgb*=mix(vec3(1.),vec3(.69,.56,.33),.09+.075*crease+wet*(.69*damp+stain));
 diffuseColor.rgb*=mix(vec3(1.),vec3(.115,.143,.122),wet*clamp(.29*damp+.78*mould+.22*crackle*damp,0.,1.));
 if(vNo.y>.9){
  vec2 foot=wp3.xz-uFoco.xz;
  float occ=bajoel(wp3.xz);
  float seated=1.-smoothstep(.756,.93,uFoco.y);
  vec2 cul=vec2(dot(foot,vec2(.7071,-.7071)),dot(foot,vec2(.7071)));
  float contact=seated*max(.95*exp(-dot(cul*vec2(4.6,6.4),cul*vec2(4.6,6.4))),.55*exp(-dot((cul-vec2(0.,.26))*vec2(3.1,6.),(cul-vec2(0.,.26))*vec2(3.1,6.))));
  for(int i=0;i<2;i++){vec2 q=wp3.xz-uPie[i].xy;float al=dot(q,uPie[i].zw),la=dot(q,vec2(-uPie[i].w,uPie[i].z));contact=max(contact,uPisa[i]*max(.97*exp(-al*al*62.-la*la*190.),.50*exp(-al*al*24.-la*la*52.)));}
  occ=1.-(1.-occ)*(1.-contact);
  diffuseColor.rgb*=1.-.94*occ;
 }
if(uLo>.01){vec4 q=vec4(0.);if(vNo.x>.5&&vPo.x<0.){vec2 l=vec2((1.29-wp3.z)/2.74,1.-(2.62-wp3.y)/2.06);if(l.x>0.&&l.x<1.&&l.y>0.&&l.y<1.)q=texture2D(la,l);}else if(vNo.z>.5&&vPo.z<0.){vec2 l=vec2((wp3.x+1.015)/.965,1.-(2.075-wp3.y)/1.298);if(l.x>0.&&l.x<1.&&l.y>0.&&l.y<1.)q=texture2D(lv,l);}
    // pared de la rejilla: el smiley de La Random · la de enfrente del rincón: Xatafi Studios
    else if(vNo.x<-.5&&vPo.x>0.){vec2 l=vec2((wp3.z+.54)/.87,1.-(1.96-wp3.y)/1.05);if(l.x>0.&&l.x<1.&&l.y>0.&&l.y<1.){q=texture2D(mu,vec2(.62276+l.x*.37724,l.y));q.r*=1.3;}}
    else if(vNo.z<-.5&&vPo.z>0.){vec2 l=vec2((.69-wp3.x)/1.38,1.-(1.92-wp3.y)/1.03);if(l.x>0.&&l.x<1.&&l.y>0.&&l.y<1.){q=texture2D(mu,vec2(l.x*.60976,l.y));pint=q.a*uLo;}}
    diffuseColor.rgb=mix(diffuseColor.rgb,q.rgb*(.88+.22*o+.12*wear.r),q.a*uLo*.94);}`,
  fr:`roughnessFactor=clamp(.77-.22*wet+.11*(wear.r-.5)+.11*crease,.32,.98);`,
  fn:`normal=relief(normal,-vViewPosition,.00086*(fines.g-.5)+.00075*(wear.b-.6)-.00068*welt-.00056*stitch-.00072*wet*mould);
 if(vNo.y<-.9){vec3 nw=inverseTransformDirection(normal,viewMatrix),ld=normalize(vec3(-.80,3.37,.51)-wp3);float nd=dot(nw,ld);if(nd>-.02)normal=normalize((viewMatrix*vec4(nw-ld*(nd+.02),0.)).xyz);} // la lámpara queda por encima: no puede encender las costuras del techo`,
  fe:`if(uLo>.01){totalEmissiveRadiance+=diffuseColor.rgb*step(.5,diffuseColor.g-diffuseColor.b)*uLo*.46+diffuseColor.rgb*pint*.95;}`});
 mat.userData.vs=s=>'varying vec3 vNo,vPo;attribute vec4 qp;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvNo=qp.w>4.5?vec3(0.,-1.,0.):qp.w>3.5?vec3(0.,1.,0.):(qp.w<.5?vec3(1.,0.,0.):qp.w<1.5?vec3(0.,0.,1.):qp.w<2.5?vec3(-1.,0.,0.):vec3(0.,0.,-1.));vPo=qp.xyz;');
 const ob=mat.onBeforeCompile;mat.onBeforeCompile=s=>{ob(s);s.fragmentShader='varying vec3 vNo,vPo;\n'+s.fragmentShader.replace('varying float vq;','')};
 for(let k=0;k<4;k++){const v=[],uv=[],ix=[],h=j.h[k],q=sit.filter((_,i)=>(i*7+(i/10|0)*3)%4===k);
  for(let r=0;r<g;r++)for(let c=0;c<g;c++){v.push((c/(g-1)-.5)*L,(.5-r/(g-1))*L,h[r*st*g0+c*st]);uv.push((k%2+clamp(c/(g-1),.004,.996))/2,1-((k>>1)+clamp(r/(g-1),.004,.996))/2);if(r<g-1&&c<g-1){const a=r*g+c;ix.push(a,a+g,a+1,a+1,a+g,a+g+1)}}
  const e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(v,3));e.setAttribute('uv',new T.Float32BufferAttribute(uv,2));e.setIndex(ix);e.computeVertexNormals();
  e.setAttribute('qp',new T.InstancedBufferAttribute(new Float32Array(q.flatMap(s=>[...s.p,s.w])),4));
  const o=new T.InstancedMesh(e,mat,q.length);o.receiveShadow=true;o.frustumCulled=false;
  q.forEach((s,i)=>{const z=new T.Vector3(...s.n),y=s.w>=4?new T.Vector3(0,0,-1):new T.Vector3(0,1,0),x=y.clone().cross(z);s.q=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z));s.S=new T.Vector3(...s.s);s.P=new T.Vector3(...s.p);
   const d=s.w===5?.55+Math.hypot(s.p[0],s.p[2]+1.7)*.3:s.w===4?1.5+R()*.4:s.w===1?Math.hypot(s.p[0],s.p[1]-1.5):1.1+Math.hypot(s.p[2]+1.7,s.p[1]-1.4)*.35;s.d=clamp(d*.33+R()*.12,0,.62);s.ej=new T.Vector3(rr(-1,1),rr(-1,1),rr(-1,1)).normalize();s.gi=rr(2,5)*(R()<.5?-1:1);s.vx=new T.Vector3(s.n[0]*rr(.5,1.3)+rr(-.3,.3),s.w===5?rr(-1.1,-.4):s.w===4?rr(.2,.7):rr(-.15,.3),s.n[2]*rr(.5,1.3)+rr(-.3,.3))});
  scene.add(o);PADS.push({o,q,last:-1})}
 // botones: uno en cada cruce, en las seis caras
 {const b=new T.SphereGeometry(.0125,tactil?7:14,tactil?5:8),m=new T.Matrix4(),L=[];P.forEach(([o,u,n])=>{for(let c=0;c<=5;c++)for(let r=1;r<4;r++)L.push(m.clone().makeTranslation(o[0]+u[0]*c*.68+n[0]*.012,r*.70,o[1]+u[1]*c*.68+n[1]*.012))});
  for(let x=1;x<5;x++)for(let z=1;z<5;z++)L.push(m.clone().makeScale(1,.5,1).setPosition(-Q+x*.68,.004,-Q+z*.68),m.clone().makeTranslation(-Q+x*.68,H-.012,-Q+z*.68));
  const o=new T.InstancedMesh(b,sea(new T.MeshStandardMaterial({color:0xcfc8b8,roughness:.6}),G.vb={value:1},{k:'boton',u:{uLot:G.lot},fh:BAJO_EL,fc:'if(wp3.y<.06)diffuseColor.rgb*=1.-.94*bajoel(wp3.xz);',fn:'if(wp3.y>2.7){vec3 nw=inverseTransformDirection(normal,viewMatrix),ld=normalize(vec3(-.80,3.37,.51)-wp3);float nd=dot(nw,ld);if(nd>-.02)normal=normalize((viewMatrix*vec4(nw-ld*(nd+.02),0.)).xyz);}'}),L.length);L.forEach((q,i)=>o.setMatrixAt(i,q));o.frustumCulled=false;scene.add(o);G.botones=o}
 // hormigón
 const muro=(map,nm,a,k)=>sea(new T.MeshStandardMaterial({map,normalMap:nm,normalScale:new T.Vector2(1.0,1.0),roughness:.93,envMapIntensity:.4}),null,{k:'muro'+k,u:{uPe:G.brasa},fh:RINCON+`uniform float uPe;
  float sg(vec2 p,vec2 a,vec2 b){vec2 q=p-a,e=b-a;return length(q-e*clamp(dot(q,e)/dot(e,e),0.,1.));}
  float estr(vec2 p){float d=abs(length(p)-.90);vec2 v[5];for(int i=0;i<5;i++){float a=-1.5708+float(i)*2.51327;v[i]=vec2(cos(a),sin(a))*.84;}for(int i=0;i<5;i++){vec2 b=i<4?v[i+1]:v[0];d=min(d,sg(p,v[i],b));}return d;}
`,fc:`vec2 coord=vMapUv*vec2(3.4,2.8);vec3 stone=texture2D(fields,coord*1.71).rgb, mineral=texture2D(fields,coord*.55).rgb;
 float scar=1.-smoothstep(.07,.36,dot(diffuseColor.rgb,vec3(.3,.5,.2)));
 float salt=smoothstep(.45,.83,mineral.r+.28*(stone.b-.5));
 diffuseColor.rgb*=rin(wp3)*(.58+.42*stone.r+.36*(stone.b-.5))*mix(vec3(.80,.91,1.),vec3(1.1,.83,.59),salt);
 diffuseColor.rgb*=.80+.43*smoothstep(0.,1.45,wp3.y);`,
 fr:`roughnessFactor=.45+.34*mineral.r+.12*stone.b;`,
 fn:`normal=relief(normal,-vViewPosition,stone.b*.0036+mineral.r*.006-scar*.003);`,fe:`if(uPe>.001){
 vec2 xy=vMapUv*vec2(3.4,${k==='floor'?'3.4':'2.8'});
 float d=5.,power=.091,w=.013;
 ${a?`if(xy.x>.542){
    d=estr(xy-vec2(1.7,1.52)); power=.50;w=.017;
   }else d=estr((xy-vec2(.333,1.401))/.224)*.224;`:
   k==='floor'?`d=estr((xy-vec2(1.70,1.955))/.64)*.64;power=.118;`:
   `if(xy.x<1.4){d=estr((xy-vec2(.85,1.019))/.236)*.236;}
   else{d=estr((xy-vec2(2.120,1.451))/.430)*.430;power=.129;}`}
 float wave=.69+.36*ns(xy*8.-vec2(0.,uT*1.8))+.17*ns(xy*26.-uT*.8);
 float width=w*(.53+.78*stone.r)+.001;
 float line=(1.-smoothstep(.002,width,d))*(.62+.38*scar);
 float glow=exp(-d*22.)*.20+exp(-d*9.)*.047;
 vec3 lit=power*wave*(vec3(1.33,.244,.028)*line+vec3(.79,.102,.011)*glow);
 float foot=max(0.,min(1.7-abs(wp3.x),1.7-abs(wp3.z)));
 float flicker=.58+.77*ns(vec2((wp3.x+wp3.z)*5.,uT*1.77-wp3.y*2.1));
 float floorLight=exp(-wp3.y*3.92-foot*4.25)*flicker*(.22+stone.r*.43);
 totalEmissiveRadiance+=uPe*(lit+vec3(.32,.064,.014)*floorLight);
}`});
 /* la pared de Tour: con el fuego salen a la luz las escrituras, el pentagrama y las manos de sangre */
 const paredTour=(map,nm,m2,n2)=>sea(new T.MeshStandardMaterial({map,normalMap:nm,normalScale:new T.Vector2(1.0,1.0),roughness:.93,envMapIntensity:.4}),null,{k:'muroTour',u:{uPe:G.brasa,uE:{value:m2},uR:{value:n2}},fh:RINCON+`uniform float uPe;uniform sampler2D uE,uR;
`,fc:`vec2 coord=vMapUv*vec2(3.4,2.8);vec3 stone=texture2D(fields,coord*1.71).rgb, mineral=texture2D(fields,coord*.55).rgb;
 float scar=1.-smoothstep(.07,.36,dot(diffuseColor.rgb,vec3(.3,.5,.2)));
 float salt=smoothstep(.45,.83,mineral.r+.28*(stone.b-.5));
 diffuseColor.rgb*=rin(wp3)*(.58+.42*stone.r+.36*(stone.b-.5))*mix(vec3(.80,.91,1.),vec3(1.1,.83,.59),salt);
 diffuseColor.rgb*=.80+.43*smoothstep(0.,1.45,wp3.y);
 float sale=smoothstep(0.,.42,uPe*1.62-.20-wp3.y*.22-.55*mineral.r),sang=0.,mojada=0.;
 if(sale>.001){vec3 e=texture2D(uE,vMapUv).rgb;sang=smoothstep(.02,.10,e.r-e.g*2.3-max(0.,e.g-e.b)*3.2);mojada=sang*smoothstep(.16,.045,e.r)*.7+sang*.3;e=mix(e,e*vec3(1.62,1.05,1.),sang);diffuseColor.rgb=mix(diffuseColor.rgb,e*(.90+.20*stone.g)*mix(rin(wp3),1.,.4),sale);scar*=1.-sale;}`,
 fr:`roughnessFactor=mix(.45+.34*mineral.r+.12*stone.b,mix(.86,.30,mojada),sale);`,
 fn:`normal=relief(normal,-vViewPosition,stone.b*.0036+mineral.r*.006-scar*.003);
 if(sale>.001)normal=normalize(mix(normal,normalize(tbn*(texture2D(uR,vNormalMapUv).xyz*2.-1.)),sale));`,fe:`if(uPe>.001){
 float y=wp3.y,z=wp3.z;
 float lla=.86+.42*(ns(vec2(z*1.6+uT*.7,uT*2.1))-.5)+.24*(ns(vec2(z*4.3-uT*1.1,uT*5.3))-.5);
 // el fuego ilumina desde el suelo, a ras: por eso se marca cada arañazo
 vec3 lf=normalize((viewMatrix*vec4(.42,.10-y*.80,.22*sin(z*2.+uT*.6),0.)).xyz);
 float ef=.46/(.21+(y-.12)*(y-.12)*.62);
 // y una luz fría, floja, que cae desde arriba y deja leer lo de más alto
 vec3 ls=normalize((viewMatrix*vec4(.58,.72,.62,0.)).xyz);
 vec2 c=vec2(z-.18,y-1.62);
 float es=exp(-dot(c*c,vec2(.11,.20)));
 vec3 luz=vec3(1.,.50,.19)*ef*lla*max(0.,dot(normal,lf))*LF+vec3(.93,.95,.98)*es*max(0.,dot(normal,ls))*LS;
 totalEmissiveRadiance+=uPe*sale*diffuseColor.rgb*luz;
 // brillo húmedo de la sangre
 vec3 hv=normalize(lf+normalize(vViewPosition));totalEmissiveRadiance+=uPe*sale*mojada*vec3(1.,.55,.30)*pow(max(0.,dot(normal,hv)),38.)*ef*lla*.10;
 float foot=max(0.,min(1.7-abs(wp3.x),1.7-abs(wp3.z)));
 float flicker=.58+.77*ns(vec2((wp3.x+wp3.z)*5.,uT*1.77-wp3.y*2.1));
 float floorLight=exp(-wp3.y*3.92-foot*4.25)*flicker*(.22+stone.r*.43);
 totalEmissiveRadiance+=uPe*vec3(.32,.064,.014)*floorLight;
}`.replace('LF','.27').replace('LS','.60')});
 const mk=(m,w,h,x,y,z,ry,rx=0)=>{const o=new T.Mesh(new T.PlaneGeometry(w,h),m);o.position.set(x,y,z);o.rotation.set(rx,ry,0);o.receiveShadow=true;scene.add(o);return o};
 mk(muro(ac,an,1,'a'),3.4,2.8,0,1.4,-Q,0);const mb=muro(bc,bn,0,'b');mk(paredTour(bc,bn,tc,tn),3.4,2.8,-Q,1.4,0,Math.PI/2);mk(mb,3.4,2.8,Q,1.4,0,-Math.PI/2);mk(mb,3.4,2.8,0,1.4,Q,Math.PI);mk(muro(sc_,sn,0,'floor'),3.4,3.4,0,.001,0,0,-Math.PI/2);
 // techo, lámpara enjaulada, rejilla
 const te=sea(new T.MeshStandardMaterial({color:0xcfcac0,roughness:.95,bumpMap:su,bumpScale:.6}),null,{k:'techo',u:{uMo:mo,su:{value:su}},fh:RINCON+'uniform float uMo;uniform sampler2D su;\n',fc:'{vec3 s=texture2D(su,wp3.xz*.3).rgb;diffuseColor.rgb*=rin(wp3)*mix(vec3(1.),vec3(.7,.6,.42),s.r*.35);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03),s.g*uMo*.9);}'});mk(te,3.4,3.4,0,H,0,0,Math.PI/2);
 const hi=sea(new T.MeshStandardMaterial({color:0x8d928f,metalness:.7,roughness:.42}),null,{k:'hierro'});G.hierro=hi;const ad=(g,m,p,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o};
 // puerta de la celda: chapa remachada, mirilla con barrotes y trampilla
 const d=new T.Group();d.position.set(Q-.012,0,0);d.rotation.y=-Math.PI/2;scene.add(d);G.puerta=d;d.visible=false;const re=new T.Group();re.position.set(Q,2.283,0);re.rotation.y=-Math.PI/2;scene.add(re);const ch=sea(new T.MeshStandardMaterial({color:0x6d7672,metalness:.55,roughness:.6,normalMap:sn,normalScale:new T.Vector2(.5,.5)}),null,{k:'chapa',u:{su:{value:su}},fh:RINCON+'uniform sampler2D su;\n',fc:'{vec3 s=texture2D(su,wp3.zy*.55).rgb;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.055,.02),clamp(s.g*.9+s.b*.35*s.r,0.,.85));diffuseColor.rgb*=.55+.45*smoothstep(0.,.25,wp3.y);}'});
 ad(new T.BoxGeometry(.64,2.02,.05),ch,d,0,1.02,.01);for(const s of[-1,1])ad(new T.BoxGeometry(.05,2.12,.09),hi,d,s*.345,1.06,.02);ad(new T.BoxGeometry(.74,.05,.09),hi,d,0,2.085,.02);
 for(const y of[.16,1.02,1.88])ad(new T.BoxGeometry(.60,.05,.014),hi,d,0,y,.040);const rm=new T.SphereGeometry(.0105,10,8);for(const y of[.16,1.02,1.88])for(let i=0;i<7;i++)ad(rm,hi,d,-.27+i*.09,y,.050);
 // rejilla: marco de hierro hundido entre los cojines, con barrotes y malla
 {const ne=new T.MeshBasicMaterial({color:0x010202});ad(new T.PlaneGeometry(.60,.27),ne,re,0,0,.004);for(const y of[-.155,.155])ad(new T.BoxGeometry(.68,.045,.07),hi,re,0,y,.034);for(const x of[-.318,.318])ad(new T.BoxGeometry(.045,.35,.07),hi,re,x,0,.034);
  for(let i=0;i<9;i++)ad(new T.CylinderGeometry(.0085,.0085,.28,12),hi,re,-.24+i*.06,0,.048);for(const y of[-.045,.045]){const b=ad(new T.CylinderGeometry(.0065,.0065,.60,10),hi,re,0,y,.040);b.rotation.z=Math.PI/2}for(const x of[-.318,.318])for(const y of[-.155,.155])ad(new T.SphereGeometry(.011,12,8),hi,re,x,y,.072)}
 ad(new T.BoxGeometry(.32,.12,.022),ch,d,0,.62,.044);ad(new T.BoxGeometry(.36,.014,.03),hi,d,0,.55,.05);ad(new T.BoxGeometry(.07,.15,.03),hi,d,.25,1.10,.045);const po=ad(new T.TorusGeometry(.045,.010,10,24),hi,d,.25,1.06,.075);
}
/* los cojines se arrancan y salen volando hacia ti */
const _m={};function arrancar(k,t){for(const g of PADS){if(k<=0&&g.last===0||k>=1&&g.last===1)continue;g.last=k<=0?0:k>=1?1:.5;const M=_m.M||=new T.Matrix4(),p=_m.p||=new T.Vector3(),q=_m.q||=new T.Quaternion(),q2=_m.q2||=new T.Quaternion(),s=_m.s||=new T.Vector3();
 g.q.forEach((c,i)=>{const e=clamp((k-c.d)/.38,0,1);p.copy(c.P);q.copy(c.q);s.copy(c.S);if(e>0){const f=1-Math.pow(1-e,2.2);p.addScaledVector(c.vx,f*1.25);p.y-=e*e*.9;q2.setFromAxisAngle(c.ej,c.gi*f);q.premultiply(q2);s.multiplyScalar(1-ss(.45,1,e));if(e>=1)s.setScalar(1e-5)}M.compose(p,q,s);g.o.setMatrixAt(i,M)});g.o.instanceMatrix.needsUpdate=true;g.o.visible=k<1}
 G.puerta.visible=k>0;G.vb.value=1-ss(0,.12,k);G.botones.visible=k<.12}

/* ───────── él y el esqueleto ───────── */
const dec64=(s,C)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new C(u.buffer)};
let LINK=null,OX=null,LIG=null; // LIG: figuras con menos triángulos para el móvil
async function oxido(){if(OX)return OX;const[m,n]=await Promise.all([tex(ARCH['x/oxido.webp'],1,1),tex(ARCH['x/oxido_n.webp'],0,1)]);const cu=[];for(let i=0;i<36;i++){const a=i/36*6.2832;cu.push(new T.Vector3(Math.cos(a)*.0112,Math.sin(a)*.0112+(Math.sin(a)>=0?.0052:-.0052),0))}
 LINK=(r,tb,rd)=>{if(tactil){tb=16;rd=6}const q=new T.TubeGeometry(new T.CatmullRomCurve3(cu,true),tb,r,rd,true),u=q.attributes.uv;for(let i=0;i<u.count;i++)u.setX(i,u.getX(i)*4);return q};return OX={m,n}}
/* Torn wet shroud. A single two-sided mesh with the inner edges bound to the bones. */
function suspension(buffer){
 for(let i=0;i<buffer.length;i+=3){
   const x=buffer[i],y=buffer[i+1],z=buffer[i+2];if(y>1.02)continue;
   const left=1-ss(-.07,.07,x),hip=ss(1.02,.52,y),foot=ss(.65,.12,y);
   const a=(.078+.225*left)*hip-(.17+.51*left)*foot,
     bendY=clamp(.995-y,0,.39),lowerY=clamp(.61-y,0,.61);
   const knee=.073+.21*left,shin=-.14-.29*left;
   buffer[i]=x+hip*(.018*left-.016*(1-left))+foot*.024;
   buffer[i+1]=y+(1-Math.cos(knee))*bendY+(1-Math.cos(shin))*lowerY+z*Math.sin(a);
   buffer[i+2]=z*Math.cos(a)+bendY*Math.sin(knee)+lowerY*Math.sin(shin);
 }
 return buffer
}
function shroud(h){
 const geom=new T.BufferGeometry(),verts=[],indices=[],st=[],bind=[];
 const sin=Math.sin,cos=Math.cos;
 function strip(c,w,length,seed){
  const curve=new T.CatmullRomCurve3(c.map(p=>new T.Vector3(...p))),nf=44,nw=10;
  const first=verts.length/3;
  let last;
  for(let i=0;i<=nf;i++){
   const t=i/nf,P=curve.getPoint(t),D=curve.getTangent(t);
   const B=new T.Vector3(0,0,1);
   if(last)B.copy(last);else if(Math.abs(D.z)>.85)B.set(1,0,0);
   B.addScaledVector(D,-B.dot(D)).normalize();
   last=B.clone();
   const T1=new T.Vector3().crossVectors(D,B);
   const angle=1.13+.62*sin(5*t+seed)+.27*cos(16*t+seed)+.79*ss(.6,1,t);
   const U=T1.clone().multiplyScalar(sin(angle)).addScaledVector(B,cos(angle));
   const N=new T.Vector3().crossVectors(D,U);
   for(let j=0;j<=nw;j++){
    const u=j/nw,v=u*2-1;
    const e=ss(.65,1,t),edge=ss(.16,0,t);
    const wick=(1-.79*e-.32*edge)*(.92+.13*sin(13*t+seed)+.047*sin(52*t+v*4));
    const bend=w*(.105*sin(2.41*v+4*t+seed)+.051*sin(7*v+9*t)+.028*sin(13*v+8*t+seed)+.11*v*v);
    const q=P.clone().addScaledVector(U,w*.5*v*wick).addScaledVector(N,bend);
    const drift=ss(.49,.92,t);
    verts.push(q.x,q.y,q.z);st.push(u,t,seed);bind.push(drift,length);
    const b=first+i*(nw+1)+j;
    if(i&&j)indices.push(b-nw-2,b-1,b,b-nw-2,b,b-nw-1)
   }
  }
 }
 // Damp linen remains caught on the upper arms, at the femurs and between tibia and fibula.
 strip([[-.197,1.47,.06],[-.222,1.461,.086],[-.211,1.432,.116],[-.177,1.401,.103],[-.179,1.376,.079],[-.208,1.35,.074],[-.24,1.314,.086]],.047,.44,.36);
 strip([[.199,1.49,.051],[.222,1.457,.075],[.211,1.424,.112],[.185,1.399,.096],[.183,1.37,.062],[.194,1.327,.049],[.161,1.267,.071]],.049,.52,1.25);
 strip([[-.163,1.285,.136],[-.117,1.256,.171],[-.052,1.264,.152],[.013,1.239,.147],[.085,1.253,.164],[.143,1.247,.18],[.188,1.197,.19]],.041,.43,4.115);
 strip([[.078,1.174,-.05],[.104,1.13,.042],[.044,1.085,.075],[-.031,1.079,.065],[-.101,1.04,.052],[-.127,.964,.066],[-.137,.895,.016]],.071,.67,3.121);
 strip([[-.108,1.103,-.043],[-.148,1.04,.022],[-.112,.986,.046],[-.061,.944,.021],[-.015,.902,-.035],[.031,.851,-.081],[.042,.761,-.073]],.082,.9,2.36);
 strip([[.103,1.054,-.052],[.169,1.010,-.04],[.17,.96,.006],[.127,.898,.049],[.106,.858,.017],[.149,.805,-.037],[.205,.756,-.071],[.231,.681,-.09]],.060,1.12,6.53);
 strip([[-.124,.935,.006],[-.164,.888,-.021],[-.171,.837,.018],[-.144,.806,.047],[-.113,.773,.039],[-.101,.702,.010],[-.071,.639,-.022],[-.044,.593,-.012]],.064,.86,4.42);
 strip([[-.143,.551,-.013],[-.175,.509,.026],[-.133,.477,.054],[-.104,.425,.025],[-.145,.388,-.044],[-.177,.327,-.047],[-.151,.283,.019],[-.109,.236,.029],[-.086,.203,.009]],.049,.57,2.9);
 strip([[.138,.638,.02],[.174,.59,.013],[.173,.519,.048],[.129,.464,.049],[.108,.405,.013],[.11,.348,-.047],[.081,.304,-.057],[.057,.232,-.028]],.049,.7,4.7);
 strip([[.137,.428,-.003],[.16,.355,-.021],[.168,.312,.008],[.14,.28,.019],[.106,.238,.005],[.104,.17,-.026]],.037,.63,3.7);
 geom.setAttribute('position',new T.Float32BufferAttribute(suspension(verts),3));geom.setAttribute('weft',new T.Float32BufferAttribute(st,3));
 geom.setAttribute('knot',new T.Float32BufferAttribute(bind,2));geom.setIndex(indices);geom.computeVertexNormals();
 const mat=sea(new T.MeshStandardMaterial({color:0xb6b4a4,roughness:.81,side:T.DoubleSide}),h.vis,{
 k:'shroud',dis:h.dis,u:{uShoulder:h.torso},fh:'varying vec3 vThread;\n',
 f0:`float shore=min(vThread.x,1.-vThread.x),rag=vThread.y;
 vec2 warp=vec2(vThread.x*1.9,rag*10.)+vThread.z;
 float holes=ns(warp*2.7)*.66+ns(warp*6.6)*.24+ns(warp*23.)*.10;
 float rip=(ns(warp*vec2(15.,.51))-.39)*.28+smoothstep(.61,1.,rag)*.17;
 if(shore<rip||holes<.105||rag>.968-.12*ns(warp*vec2(5.,.8))||ns(op3.xy*17.+op3.z*9.)*.6+ns(op3.xy*46.+op3.z*30.)*.4<uDis*1.12)discard;`,
 fc:`vec3 fibre=texture2D(fields,warp*.44).rgb;
 diffuseColor.rgb*=mix(vec3(.34,.33,.26),vec3(1.38,1.4,1.46),smoothstep(.09,.78,holes))*(.41+1.13*fibre.g);`,
 fn:`normal=relief(normal,-vViewPosition,.00039*fibre.g+.00064*holes);`});
 mat.userData.vs=s=>'attribute vec3 weft;attribute vec2 knot;varying vec3 vThread;uniform float uT,uShoulder;\n'+s.vertexShader.replace('#include <beginnormal_vertex>',`#include <beginnormal_vertex>
 float a=uShoulder*smoothstep(.84,1.15,position.y);mat3 torsion=mat3(cos(a),0.,-sin(a),0.,1.,0.,sin(a),0.,cos(a));
 objectNormal=torsion*objectNormal;`).replace('#include <begin_vertex>',`#include <begin_vertex>
 vThread=weft;
 float alpha=weft.z+uT*.91+weft.y*5.1;
 transformed+=knot.x*knot.y*vec3(.029*sin(alpha),.008*cos(alpha*1.28),.021*sin(alpha*1.24+.4*weft.x));
 transformed=torsion*transformed;`);
 const o=new T.Mesh(geom,mat);o.receiveShadow=true;o.frustumCulled=false;h.gr.add(o);return o
}

async function figura(k,mh){const[j,tl,,cara]=await Promise.all([DATOS(`m/${k}.json`),tex(ARCH['x/tela_n.webp'],0,1),oxido(),k==='flota'?tex(ARCH['x/cara.webp']):0]),li=tactil?(await(LIG||=DATOS('m/ligero.json')))[k]:j;const g=new T.BufferGeometry(),p=dec64(j.p,Uint16Array),v=new Float32Array(j.nv*3);for(let i=0;i<j.nv;i++)for(let c=0;c<3;c++)v[i*3+c]=j.lo[c]+p[i*4+c]/65535*(j.hi[c]-j.lo[c]);
 const gi=new Float32Array(j.nv);for(let i=0;i<j.nv;i++)gi[i]=p[i*4+3]/65535;g.setAttribute('giro',new T.BufferAttribute(gi,1));
 if(k==='hueso')suspension(v);g.setAttribute('position',new T.BufferAttribute(v,3));const n4=dec64(j.n,Int8Array);g.setAttribute('normal',new T.InterleavedBufferAttribute(new T.InterleavedBuffer(n4,4),3,0,true));const tp=new Float32Array(j.nv);for(let i=0;i<j.nv;i++)tp[i]=n4[i*4+3];g.setAttribute('tipo',new T.BufferAttribute(tp,1));g.setAttribute('col4',new T.BufferAttribute(dec64(j.c,Uint8Array),4,true));g.setIndex(new T.BufferAttribute(dec64(li.i,li.w===4?Uint32Array:Uint16Array),1));
 const hu=k==='hueso';
 const pq={value:Array.from({length:6},()=>new T.Vector4(0,0,0,1))},pj={value:[-1,1].flatMap(s=>[new T.Vector3(.129*s,.552,.013),new T.Vector3(.139*s,.16,-.033)])},pas={value:0},arco={value:0};
 // la espalda se dobla hacia atrás entre la cintura y los hombros
 const ARCO=`uniform float uArco;
 vec3 arco(vec3 p){float k=uArco/.385,t=clamp(p.y-1.085,0.,.385);if(p.y<1.085||k<1e-4)return p;float a=k*t,s=sin(a),c=cos(a),r=p.y-1.085-t,z=p.z-.03;return vec3(p.x,1.085+s/k+r*c+z*s,.03-(1.-c)/k-r*s+z*c);}
`,PIERNAS=`attribute float pierna;uniform vec4 uPQ[6];uniform vec3 uPJ[4];uniform float uPas;
 vec3 qr(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
 vec4 qs(vec4 a,vec4 b,float t){float d=dot(a,b);if(d<0.){b=-b;d=-d;}if(d>.9995)return normalize(mix(a,b,t));float h=acos(d);return (sin((1.-t)*h)*a+sin(t*h)*b)/sin(h);}
 vec4 giraP(vec3 p){int k=pierna<0.?0:3;
  if(p.y>.70)return qs(vec4(0.,0.,0.,1.),uPQ[k],(1.-smoothstep(.747,1.022,p.y))*mix(smoothstep(.005,.122,abs(p.x)),1.,1.-smoothstep(.75,.882,p.y)));
  if(p.y>.286)return qs(uPQ[k],uPQ[k+1],1.-smoothstep(.438,.667,p.y));
  return qs(uPQ[k+1],uPQ[k+2],tipo>2.5?1.-smoothstep(.135,.222,p.y):.34*(1.-smoothstep(.185,.27,p.y)));}
 vec3 lleva(vec3 p){vec4 q=giraP(p);float s=pierna<0.?-1.:1.;int k=pierna<0.?0:2;
  if(p.y>.70){vec3 H=vec3(.1*s,.953,.003),r=qr(q,p-H)+H;
   // sentado, la tela de la culera llega al suelo
   float a=uPas*(1.-smoothstep(-.065,.036,p.z))*(1.-smoothstep(.88,1.024,p.y))*smoothstep(.67,.835,p.y);r.y-=.054*a;r.z-=.046*a;
   float c=uPas*(1.-smoothstep(.004,.046,p.z))*smoothstep(-.165,-.10,p.z)*(1.-smoothstep(.018,.070,abs(p.x)))*(1.-smoothstep(.950,1.012,p.y))*smoothstep(.790,.850,p.y);r.y=mix(r.y,.771,c);return r;}
  if(p.y>.286)return qr(q,p-vec3(.129*s,.552,.013))+uPJ[k];
  return qr(q,p-vec3(.139*s,.16,-.033))+uPJ[k+1];}
`;
 const DEF=(hu?'':ARCO)+`uniform vec3 uNod;attribute float tipo,giro;uniform float uJaw,uShoulder,uAire;${hu?'':PIERNAS}
 mat3 dorsal(float y){
   float a=uShoulder*smoothstep(.84,1.15,y);
   float c=cos(a),s=sin(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);
 }
 mat3 pitchBone(float a){float c=cos(a),s=sin(a);return mat3(1.,0.,0.,0.,c,s,0.,-s,c);}
 mat3 bite(){return pitchBone(${hu?'((tipo>1.5&&tipo<2.5)||(tipo>3.5&&tipo<4.5))?uJaw:0.':'0.'});}
 mat3 cab(vec3 p){float kc=${hu?'(tipo>4.5?(.07+.145*(tipo-5.)):(tipo>.5?1.:0.))':`mix(smoothstep(${(j.cuello[1]-.130).toFixed(4)},${(j.cuello[1]-.030).toFixed(4)},p.y)*(1.-smoothstep(.085,.175,abs(p.x))),1.,giro)`},ca=cos(uNod.x*kc),sa=sin(uNod.x*kc),tw=${hu?'(tipo>4.5?sin(uNod.y)*kc:uNod.y*kc)':'uNod.y*giro'},cb=cos(tw),sb=sin(tw),cc=cos(uNod.z*kc),sc=sin(uNod.z*kc);return mat3(cb,0.,-sb,0.,1.,0.,sb,0.,cb)*mat3(1.,0.,0.,0.,ca,sa,0.,-sa,ca)*mat3(cc,sc,0.,-sc,cc,0.,0.,0.,1.);}
 float soplo(vec3 p){vec3 e=p-vec3(${(j.boca||[0,0,9]).map(x=>x.toFixed(4))});return tipo>4.5?exp(-dot(e,e)/.00130)*uAire:0.;}
 vec3 cuerpo(vec3 p){${hu?'':'if(pierna!=0.)return lleva(p);p.z+=soplo(p);'}vec3 pv=vec3(${j.cuello.map(x=>x.toFixed(4))});${hu?'if(tipo>4.5)pv=vec3(0.,1.604+.0177*(tipo-5.),-.011+.009*sin(.48*(tipo-5.)));':''}vec3 tmj=vec3(0.,1.753,.009);p=cab(p)*(bite()*(p-tmj)+tmj-pv)+pv;return ${hu?'dorsal(p.y)*p':'arco(dorsal(p.y)*p)'};}\n`;
 const torso={value:0},jaw={value:.001},aire={value:0},dis={value:0},no={value:new T.Vector3()},vis={value:1};
 const m=sea(new T.MeshStandardMaterial({color:0xffffff,roughness:hu?.62:.88,envMapIntensity:.8}),vis,{k:'fig'+k,dis,u:{tl:{value:tl},cara:{value:cara||null}},fh:'uniform mat3 normalMatrix;uniform sampler2D tl'+(hu?'':',cara')+';varying vec4 vC;varying float vT;\n',
  f0:`float dq=ns(op3.xy*17.+op3.z*9.)*.6+ns(op3.xy*46.+op3.z*30.)*.4,dk=${hu?'op3.y*.0+dq':'(1.85-op3.y)*.38+dq*.32'},db=dk-uDis*1.12;if(uDis>.0005&&db<0.)discard;`,
  fc:`vec4 cq=clamp(vC,0.,1.);
 diffuseColor.rgb*=pow(cq.rgb,vec3(2.2))*mix(vec3(.044),vec3(1.),pow(cq.a,1.44));`+(hu?MARROW:CANVAS_WEAVE),
 fr:hu?`roughnessFactor=.49+.27*stain+.08*detail.b-.20*enamel+.29*orbit;`:`roughnessFactor=.84-.10*hood-.09*detail.r+.10*pants-.10*mancha.g;`,
  fn:hu?`normal=relief(normal,-vViewPosition,(.00024*detail.b+.00086*patina.r+.00045*mineral-.00027*pitting)*(1.-.8*enamel)-.00092*fissure);`:`normal=relief(normal,-vViewPosition,.00019*weave+.00080*grain+.00084*(detail.r-.5));
 if(vT<3.5){vec3 b=abs(on3);b=b*b*b;b/=(b.x+b.y+b.z);float e=vT>1.5&&vT<2.5?1.35:1.;vec3 q=op3*3.1*e;vec2 x=texture2D(tl,q.zy).xy-.5,y=texture2D(tl,q.xz).xy-.5,z=texture2D(tl,q.xy).xy-.5;normal=normalize(normal+1e-5+normalMatrix*(b.x*vec3(0.,x.y,x.x)+b.y*vec3(y.x,0.,y.y)+b.z*vec3(z.x,z.y,0.))*1.28);}`,
  fe:'if(uDis>.0005)totalEmissiveRadiance+=vec3(.55,.95,1.)*smoothstep(.035,.0,db)*1.6;'});
 m.userData.vs=s=>{s.uniforms.uNod=no;s.uniforms.uJaw=jaw;s.uniforms.uShoulder=torso;s.uniforms.uAire=aire;if(!hu)Object.assign(s.uniforms,{uPQ:pq,uPJ:pj,uPas:pas,uArco:arco});return DEF+'attribute vec4 col4;varying vec4 vC;varying float vT;uniform float uT;\n'+s.vertexShader.replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\n'+(hu?'':'{float so=soplo(position);vec3 e=position-vec3('+(j.boca||[0,0,9]).map(x=>x.toFixed(4))+');objectNormal=normalize(objectNormal+vec3(e.xy*2.*so/.00130*objectNormal.z,0.));}')+(hu?'objectNormal=dorsal(position.y)*cab(position)*bite()*objectNormal;':'if(pierna!=0.)objectNormal=qr(giraP(position),objectNormal);else{objectNormal=dorsal(position.y)*cab(position)*bite()*objectNormal;float aa=uArco*clamp((position.y-1.085)/.385,0.,1.),ca=cos(aa),sa=sin(aa);objectNormal=vec3(objectNormal.x,objectNormal.y*ca+objectNormal.z*sa,objectNormal.z*ca-objectNormal.y*sa);}'))
  .replace('#include <begin_vertex>','#include <begin_vertex>\nvC=col4;vT='+(hu?'tipo':'(tipo>4.5?2.:tipo)')+';transformed=cuerpo(position);'+(hu?'':'if(tipo<1.5&&uT>0.)transformed+=objectNormal*sin(position.y*21.+position.x*13.+uT*1.7)*.0016;'))};
 const md=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking});md.onBeforeCompile=s=>{s.uniforms.uNod=no;s.uniforms.uJaw=jaw;s.uniforms.uShoulder=torso;s.uniforms.uAire=aire;s.uniforms.uDis=dis;if(!hu)Object.assign(s.uniforms,{uPQ:pq,uPJ:pj,uPas:pas,uArco:arco});s.vertexShader=DEF+'varying vec3 op3;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nop3=position;transformed=cuerpo(position);')};md.customProgramCacheKey=()=>'sombra'+k;
 const o=new T.Mesh(g,m);o.castShadow=o.receiveShadow=true;o.frustumCulled=false;o.customDepthMaterial=md;const gr=new T.Group();gr.add(o);
 // cadenas del cuerpo: una estrella por delante, equis por la espalda
 const cm=sea(new T.MeshStandardMaterial({color:0xc7cad0,metalness:.79,roughness:.34,normalMap:OX.n,normalScale:new T.Vector2(.58,.58),envMap:G.plata,envMapIntensity:1}),vis,{k:'plata',fc:`vec3 pat=texture2D(fields,vNormalMapUv*.7).rgb;
 float rust=smoothstep(.536,.663,pat.r*.8+.2*pat.b);diffuseColor.rgb*=mix(vec3(.88,.91,.92),vec3(.50,.145,.045),rust)*(.64+.59*pat.b);`,fr:`roughnessFactor=.26+.4*rust+.16*pat.r;`}),q=LINK(.0031,30,10),nE=j.cadu?j.cadu.m[0].length/10:0,c=new T.InstancedMesh(q,cm,j.cad.length+nE),M=new T.Matrix4(),X=new T.Vector3(),D=new T.Vector3(),N=new T.Vector3(),Es=new T.Vector3();G.cm=(G.cm||[]).concat(cm);
 j.cad.forEach((e,i)=>{D.set(e[3],e[4],e[5]);N.set(e[6],e[7],e[8]);X.copy(D).cross(N);const a=e[9]===1?N.clone():X.clone(),z=e[9]===1?X.clone().negate():N.clone();M.makeBasis(a,D,z);M.scale(Es.set(e[10],e[11],e[10]));M.setPosition(e[0],e[1],e[2]);c.setMatrixAt(i,M);});c.castShadow=true;c.frustumCulled=false;gr.add(c);
 if(!hu){const PV='vec4 mvPosition=vec4(transformed,1.);\n#ifdef USE_INSTANCING\n mvPosition=instanceMatrix*mvPosition;\n#endif\n mvPosition.xyz=arco(mvPosition.xyz);mvPosition=modelViewMatrix*mvPosition;gl_Position=projectionMatrix*mvPosition;\n';
  cm.userData.vs=s=>{s.uniforms.uArco=arco;return ARCO+s.vertexShader.replace('#include <project_vertex>',PV).replace('wp3=(modelMatrix*w).xyz','wp3=(modelMatrix*vec4(arco(w.xyz),1.)).xyz')};
  const mc=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking});mc.onBeforeCompile=s=>{s.uniforms.uArco=arco;s.vertexShader=ARCO+s.vertexShader.replace('#include <project_vertex>',PV)};mc.customProgramCacheKey=()=>'sombracadena';c.customDepthMaterial=mc}
 // La de la entrepierna sale tensada para cada postura y se queda pegada a la tela al sentarse y al levantarse;
 // las del cuello acompañan a la capucha cuando inclina la cabeza.
 const pone=(i,x,y,z,dx,dy,dz,nx,ny,nz,ex,ey)=>{D.set(dx,dy,dz).normalize();N.set(nx,ny,nz);N.addScaledVector(D,-N.dot(D)).normalize();X.copy(D).cross(N);M.makeBasis(X,D,N);M.scale(Es.set(ex,ey,ex));M.setPosition(x,y,z);c.setMatrixAt(i,M)};
 let uE=-1;const entre=u=>{if(!nE||u===uE)return;uE=u;const{us,m}=j.cadu;let i=0;while(i<us.length-2&&u>us[i+1])i++;const f=clamp((u-us[i])/(us[i+1]-us[i]),0,1),a=m[i],b=m[i+1],w=new Array(10);
  for(let e=0;e<nE;e++){for(let k=0;k<10;k++)w[k]=mix(a[e*10+k],b[e*10+k],f);pone(j.cad.length+e,w[0],w[1],w[2],w[3],w[4],w[5],w[6],w[7],w[8],1.04,w[9])}c.instanceMatrix.needsUpdate=true};
 const pv=new T.Vector3(...j.cuello),cuel=[];if(!hu)j.cad.forEach((e,i)=>{const k=ss(j.cuello[1]-.130,j.cuello[1]-.030,e[1])*(1-ss(.085,.175,Math.abs(e[0])));if(k>.002){const m=new T.Matrix4();c.getMatrixAt(i,m);cuel.push([i,k,m])}});
 const E1=new T.Euler(0,0,0,'XYZ'),mR=new T.Matrix4(),mT=new T.Matrix4(),collar=()=>{for(const[i,k,m]of cuel){E1.set(no.value.x*k,0,no.value.z*k);mR.makeRotationFromEuler(E1);mT.makeTranslation(-pv.x,-pv.y,-pv.z);mR.multiply(mT);mT.makeTranslation(pv.x,pv.y,pv.z).multiply(mR).multiply(m);c.setMatrixAt(i,mT)}if(cuel.length)c.instanceMatrix.needsUpdate=true};
 gr.visible=false;gr.scale.set(.94,1,.98);scene.add(gr);HOM[k]={gr,o,c,dis,no,jaw,torso,aire,vis,j,entre,collar,pq,pj,pas,arco};if(hu)HOM[k].linen=shroud(HOM[k]);return HOM[k]}

/* ───────── levitación ─────────
   Sin gesto ninguno: sube despacio y seguido tal como estaba, sentado y con las piernas cruzadas, y te sigue mirando.
   Casi arriba, las piernas se van soltando hasta quedar colgando. Los pies no se apoyan nunca. */
function curva(us,ps){ // Hermite monótona: pasa por cada clave sin rebasarla
 const n=us.length,D=ps[0].length,m=ps.map(()=>new Float64Array(D));
 for(let c=0;c<D;c++){const s=[];for(let i=0;i<n-1;i++)s.push((ps[i+1][c]-ps[i][c])/(us[i+1]-us[i]));
  for(let i=1;i<n-1;i++){if(s[i-1]*s[i]<=0)continue;const a=us[i]-us[i-1],b=us[i+1]-us[i],w1=2*b+a,w2=b+2*a;m[i][c]=(w1+w2)/(w1/s[i-1]+w2/s[i])}}
 return u=>{let i=0;while(i<n-2&&u>us[i+1])i++;const h=us[i+1]-us[i],t=clamp((u-us[i])/h,0,1),t2=t*t,t3=t2*t,o=[];
  for(let c=0;c<D;c++)o.push((2*t3-3*t2+1)*ps[i][c]+(t3-2*t2+t)*h*m[i][c]+(3*t2-2*t3)*ps[i+1][c]+(t3-t2)*h*m[i+1][c]);return o}
}
// arranca y se para sin tirón: ni la velocidad ni la aceleración saltan
const suave=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*t*(t*(6*t-15)+10)};
// de las piernas cruzadas a las piernas colgando, en ejes de la celda (x a su izquierda, y arriba, z hacia delante): hacia dónde cae el muslo · hacia dónde cae la tibia · punta del pie caída (°) · tobillo suelto (0–1)
const PIERNAS=[
 {q:[[.69713,.41553,-.22024,-.54115],[-.08675,.07538,.61947,.77656],[-.1615,.30474,.38528,.85593]],rot:108.28,antes:0, // la que cruza por detrás
  k:[[-.42,-.12,.90,.925,-.36,-.12,8,.35],[-.42,-.31,.85,.88,-.455,-.17,14,.7],[-.42,-.50,.757,.833,-.537,-.144,16,1],[-.40,-.62,.67,.74,-.66,-.20,20,1],[-.30,-.83,.46,.42,-.85,-.34,24,1],[-.17,-.93,.32,.05,-.95,-.29,24,1],[-.09,-.995,-.02,-.02,-.985,-.17,18,1]]},
 {q:[[.6989,-.43005,.2051,-.53342],[-.20293,.02069,-.58831,.78249],[-.14239,-.28733,-.35022,.88006]],rot:92.93,antes:.03, // la que cruza por delante, que se suelta un poco antes
  k:[[.455,-.11,.885,-.905,-.37,.24,8,.35],[.46,-.30,.835,-.87,-.445,.245,14,.7],[.46,-.48,.747,-.85,-.495,.17,16,1],[.42,-.60,.68,-.72,-.66,.24,18,1],[.31,-.80,.52,-.30,-.92,.24,22,1],[.17,-.95,.28,.0,-.98,-.14,24,1],[.08,-.99,.10,.03,-.965,-.26,18,1]]}];
function levitacion(h){
 const V=T.Vector3,Q4=T.Quaternion,geo=h.o.geometry,at=geo.attributes,RD=Math.PI/180,orig=at.position.array,tp=at.tipo.array;
 const v3=(x,y,z)=>new V(x,y,z),X=v3(1,0,0),giraE=(e,a)=>new Q4().setFromAxisAngle(e,a),I=new Q4();
 // de qué pierna es cada punto: por la malla, no por el signo de x (la tela suelta cruza el centro)
 {const n=tp.length,pa=new Int32Array(n),raiz=i=>{while(pa[i]!==i)i=pa[i]=pa[pa[i]];return i},pie=i=>tp[i]===1||tp[i]===3,baja=i=>pie(i)&&orig[3*i+1]<.862,ix=geo.index.array,sx=new Float64Array(n),la=new Float32Array(n);
  for(let i=0;i<n;i++)pa[i]=i;for(let k=0;k<ix.length;k+=3){const a=ix[k],b=ix[k+1],c=ix[k+2];if(baja(a)&&baja(b)&&baja(c)){pa[raiz(a)]=raiz(b);pa[raiz(b)]=raiz(c)}}
  for(let i=0;i<n;i++)if(baja(i))sx[raiz(i)]+=orig[3*i];for(let i=0;i<n;i++)if(pie(i))la[i]=(baja(i)?sx[raiz(i)]:orig[3*i])<0?-1:1;geo.setAttribute('pierna',new T.BufferAttribute(la,1))}
 const marco=(dir,eje)=>{const y=dir.clone().normalize().negate(),z=eje.clone().cross(y).normalize(),x=y.clone().cross(z);return new Q4().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z))};
 const W0=giraE(X,3*RD);
 const pata=(s,d)=>{
  const R=(x,y,z)=>v3(x*s,y,z),H=R(.100,.953,.003),K=R(.129,.552,.013),A=R(.139,.16,-.033),u0=K.clone().sub(H),l0=A.clone().sub(K),x0=u0.clone().cross(l0).normalize(),r1=marco(u0,x0).invert(),f0=u0.angleTo(l0);
  const [s1,s2,s3]=d.q.map(q=>new Q4(...q).normalize()),pie0=s2.clone().invert().multiply(s3);if(pie0.w<0)pie0.set(-pie0.x,-pie0.y,-pie0.z,-pie0.w);
  // posturas → muslo (giro), rodilla (ángulo) y pie; se recorren a velocidad pareja, midiendo lo que gira la pierna de una a otra
  let ant=W0.clone().multiply(s1);const L=[[...ant.toArray(),d.rot*RD,0,0]],va=[0];
  const mete=(q,ro,pu,so)=>{if(q.dot(ant)<0)q.set(-q.x,-q.y,-q.z,-q.w);va.push(va.at(-1)+2*Math.acos(Math.min(1,q.dot(ant)))+.6*Math.abs(ro-L.at(-1)[4]));ant=q;L.push([...q.toArray(),ro,pu,so])};
  for(const k of d.k){const a=v3(k[0],k[1],k[2]).normalize(),b=v3(k[3],k[4],k[5]).normalize();mete(marco(a,a.clone().cross(b).normalize()).multiply(r1),a.angleTo(b)-f0,k[6]*RD,k[7])}
  mete(I.clone(),0,0,1);const tot=va.at(-1),f=curva(va.map(x=>x/tot),L),cae=va[2]/tot;
  // media de un tramo del recorrido, para que no se note el paso por cada postura (en los extremos el tramo se cierra y la postura es exacta)
  const lisa=x=>{const r=Math.min(.16,x,1-x),o=[0,0,0,0,0,0,0];for(let i=-3;i<=3;i++){const c=f(x+r*i/3),p=(4-Math.abs(i))/16;for(let j=0;j<7;j++)o[j]+=c[j]*p}return o};
  const q1=new Q4(),q2=new Q4(),q3=new Q4(),rod=v3(0,0,0),tob=v3(0,0,0),t1=new Q4();
  return{H,q1,q2,q3,rod,tob, // coloca la pierna en el momento u (ejes de la celda); br y bp, el balanceo del agua
   pon(u,br=0,bp=0){const c=lisa(clamp(cae*suave(.16,.56,u)+(1-cae)*suave(.42-d.antes,.99-d.antes,u),0,1));q1.set(c[0],c[1],c[2],c[3]).normalize();q2.copy(q1).multiply(t1.setFromAxisAngle(x0,c[4]+br));
    q3.copy(q2).multiply(t1.slerpQuaternions(pie0,I,c[6])).multiply(t1.setFromAxisAngle(X,c[5]+bp));rod.copy(u0).applyQuaternion(q1).add(H);tob.copy(l0).applyQuaternion(q2).add(rod)}}
 };
 const Pz=[pata(-1,PIERNAS[0]),pata(1,PIERNAS[1])],p=v3(0,0,0),W=new Q4(),Wi=new Q4(),E=new T.Euler(0,0,0,'YXZ');
 // y: altura de la cadera · av: lo que avanza hacia el centro de la celda · inc: torso · vuelta: giro sobre sí mismo · arco: espalda · cab: cabeza · mira: cuánto te sigue
 const est={u:0,y:0,av:0,inc:0,vuelta:0,arco:0,cab:0,mira:1,piernas:Pz};
 return(u,br=0,bp=0)=>{
  u=clamp(u,0,1);const c=suave(.06,.42,u)*(1-suave(.52,.97,u));
  est.u=u;est.y=.216+.937*suave(.02,.72,u);est.av=.25456*suave(.02,.90,u);est.inc=(3*(1-suave(.02,.34,u))-4*c)*RD;est.vuelta=4*c*RD;est.arco=5*c*RD;est.cab=-7*c*RD;est.mira=1-.3*c;
  // de los ejes de la celda a los de la malla, que va inclinada
  Wi.copy(W.setFromEuler(E.set(est.inc,0,0))).invert();const A=h.pq.value,J=h.pj.value;
  Pz.forEach((z,k)=>{z.pon(u,k?br:-br*.8,k?bp:bp*.7);for(const[j,q]of[z.q1,z.q2,z.q3].entries()){W.copy(Wi).multiply(q);A[k*3+j].set(W.x,W.y,W.z,W.w)}
   p.copy(z.rod).sub(z.H).applyQuaternion(Wi).add(z.H);J[k*2].copy(p);p.copy(z.tob).sub(z.rod).applyQuaternion(Wi);J[k*2+1].copy(J[k*2]).add(p)});
  h.pas.value=1-ss(.16,.46,u);h.arco.value=est.arco;return est}
}

/* ───────── cadenas que cruzan la celda ───────── */
const FUEGO_ABAJO=`if(uPe>.001){vec3 nW=inverseTransformDirection(normal,viewMatrix);float ab=clamp(.40-.60*nW.y,0.,1.);
 float lla=.80+.55*(ns(vec2((wp3.x+wp3.z)*1.9+uT*.8,uT*2.4))-.5)+.3*(ns(vec2((wp3.x-wp3.z)*5.,uT*6.))-.5);
 totalEmissiveRadiance+=uPe*(diffuseColor.rgb+.10)*vec3(1.,.31,.055)*(ab*ab*.92+.02)*lla*exp(-max(0.,wp3.y-.35)*.95);}`;
async function cadenas(){await oxido();const vis={value:1},m=sea(new T.MeshStandardMaterial({map:OX.m,normalMap:OX.n,normalScale:new T.Vector2(.92,.92),metalness:.57,roughness:.34,color:0xffffff,envMapIntensity:1.64,envMap:G.plata}),vis,{k:'cadg',u:{uPe:G.brasa},fh:'uniform float uPe;\n',fe:FUEGO_ABAJO,fc:`vec3 baseOx=diffuseColor.rgb;float ferrous=smoothstep(.07,.19,baseOx.r-baseOx.b*1.22);
 float value=dot(baseOx,vec3(.27,.63,.1));diffuseColor.rgb=mix(vec3(1.06,.94,.91)*(.31+value*2.02),vec3(.49,.145,.052)*(.33+value*1.96),ferrous);`,fr:`roughnessFactor=.255+.43*ferrous+.11*(1.-value);` });
 const L=[[[-.15,.1,1.72],[-1.45,2.85,-1.05],.05,3.3,0],[[-.35,.78,1.72],[-.55,1.62,-1.72],.16,3.5,.22],[[-1.25,.35,-1.72],[-1.35,2.35,1.72],.1,2.6,.34],[[.5,2.5,-1.72],[1.35,.55,1.72],.2,3,.42],[[1.3,2.85,1.2],[.75,.2,-1.72],.12,2.7,.5],[[-.7,2.85,1.45],[-1.05,-.05,1.72],0,2.4,.3]];
 // en Tour se recogen y vuelven a cruzar de izquierda a derecha, por delante del fuego y sin tapar lo escrito en la pared; una baja del techo al suelo por la derecha
 const LT=[[[.36,1.139,1.72],[.62,.886,-1.72],.12,3.5,.06],[[.30,2.73,1.72],[.56,.61,-1.72],.05,3.3,0],[[1.72,.35,-1.25],[-1.72,2.35,-1.35],.10,2.6,.30],[[-1,2.85,-.288],[0,-.05,-1.579],.05,3.0,.20],[[-1.25,.44,1.72],[-1.35,.98,-1.72],.08,2.4,.36],[[-1.42,2.85,-1.50],[-1.55,-.05,-1.56],.0,2.4,.42]];
 const lista=(L,ref)=>{const Ls=[];L.forEach(([a,b,sag,e,re],k)=>{const A=new T.Vector3(...a),Bv=new T.Vector3(...b),n=Math.floor(A.distanceTo(Bv)/(.0265*e));for(let i=0;i<=n;i++)Ls.push({A,Bv,sag,e,re,s:i/n,i,k})});Ls.ref=ref;return Ls},Ls=lista(L,[1,0,0]),Lt=lista(LT,[0,0,1]),nm=Math.max(Ls.length,Lt.length);
 const o=new T.InstancedMesh(LINK(.0039,34,12),m,nm);o.castShadow=o.receiveShadow=true;o.frustumCulled=false;scene.add(o);argolla();CAD={o,Ls,Lt,vis,m:new T.Matrix4(),d:new T.Vector3(),p:new T.Vector3(),q:new T.Vector3(),X:new T.Vector3(),Z:new T.Vector3()}}
/* la argolla oxidada de la pared, con su trozo de cadena */
function argolla(){const m=sea(new T.MeshStandardMaterial({map:OX.m,normalMap:OX.n,metalness:.42,roughness:.62,color:0xa98a78,envMapIntensity:.80,envMap:G.plata}),null,{k:'argolla',u:{uPe:G.brasa},fh:'uniform float uPe;\n',fe:FUEGO_ABAJO,fc:`vec3 bo=diffuseColor.rgb,ro=texture2D(fields,op3.xy*9.+op3.z*5.).rgb;float ox=smoothstep(.30,.62,ro.r*.6+ro.b*.4);diffuseColor.rgb=mix(bo*vec3(.60,.57,.55),vec3(.30,.105,.040)*(.45+1.1*ro.g),ox*.86);`,fr:'roughnessFactor=mix(.46,.92,ox);'});
 const g=new T.Group(),ad=(q,p,x=0,y=0,z=0)=>{const o=new T.Mesh(q,m);o.position.set(x,y,z);o.castShadow=true;p.add(o);return o};g.position.set(-Q+.004,2.8-1.520,1.7-.985);g.rotation.y=Math.PI/2;
 const pl=ad(new T.BoxGeometry(.072,.050,.011,6,5,2),g,0,0,.004),v=pl.geometry.attributes.position;for(let i=0;i<v.count;i++){const x=v.getX(i),y=v.getY(i);v.setZ(i,v.getZ(i)+.0016*Math.sin(x*90+1)*Math.cos(y*110)-(Math.abs(x)>.03&&Math.abs(y)>.02?.0035:0))}pl.geometry.computeVertexNormals();
 for(const[x,y]of[[-.027,.016],[.027,.015],[-.026,-.017],[.027,-.016]]){const o=ad(new T.SphereGeometry(.0062,12,8),g,x,y,.010);o.scale.z=.62}
 const h=ad(new T.TorusGeometry(.0175,.0062,10,22,Math.PI),g,0,-.004,.010);h.rotation.set(0,Math.PI/2,-Math.PI/2);h.rotation.set(Math.PI/2,0,0);h.rotation.order='YXZ';h.rotation.set(Math.PI/2,Math.PI/2,0);
 const aro=new T.Group();aro.position.set(0,-.004,.0245);g.add(aro);const an=ad(new T.TorusGeometry(.0500,.0074,14,56),aro,0,-.0500+.0062,0);an.rotation.z=.6;
 const col=new T.Group();col.position.set(0,-.0938,0);aro.add(col);const e=2.15,L=LINK(.0041,30,10),es=[];for(let i=0;i<5;i++){const o=ad(L,col,0,-.0112*e-.0052*e+.010-i*.0265*e,0);o.scale.setScalar(e);o.rotation.y=i%2?0:Math.PI/2;es.push(o)}
 g.visible=false;scene.add(g);G.argolla={g,aro,col,es}}
function colgar(t,k,tour){const{o,m,d,p,q,X,Z}=CAD,Ls=tour?CAD.Lt:CAD.Ls;o.count=Ls.length;Ls.forEach((l,j)=>{const e=clamp((k-l.re)/.42,0,1),f=ez3(e),P=(s,v)=>{v.copy(l.A).lerp(l.Bv,s);const b=4*s*(1-s);v.y-=l.sag*b;v.x+=Math.sin(t*.26+l.k*2+s*2)*.007*b;v.z+=Math.cos(t*.21+l.k+s*1.6)*.008*b;v.y+=Math.sin(t*.32+l.k*1.7)*.009*b;return v};
 const s=l.s*f;P(s,p);P(Math.min(1,s+.012),q);d.copy(q).sub(p);if(d.lengthSq()<1e-9)d.copy(l.Bv).sub(l.A);d.normalize();X.set(...Ls.ref).cross(d);if(X.lengthSq()<.01)X.set(Ls.ref[2],0,Ls.ref[0]);X.normalize();Z.copy(X).cross(d);if(l.i%2){const a=X.clone();X.copy(Z);Z.copy(a).negate()}m.makeBasis(X,d,Z);m.scale(q.setScalar(e<=0?1e-5:l.e*Math.min(1,e/.07)));m.setPosition(p);o.setMatrixAt(j,m)});o.instanceMatrix.needsUpdate=true}

/* ───────── medusas: campana con grosor, canales, gónadas, brazos con volantes y tentáculos ───────── */
function medusa(r,x,y,z,ph,g2){const g=new T.Group(),u={t:G.t,ph:{value:ph},op:{value:0},co:G.jc,uL:G.nivel};
 const PU=`float pu(float r){float s=mod(t*.42+ph,1.);float c=smoothstep(0.,.22,s)*(1.-smoothstep(.22,.95,s));return c-r*0.;}
 vec3 camp(vec2 a,float e){float th=a.y,k=sin(th),c=pu(0.);float w=smoothstep(.55,1.6,th);float R=k*(1.-c*.24*w)*(1.-.10*w*w);vec3 p=vec3(cos(a.x)*R,cos(th)*(.80+c*.10)-w*c*.05,sin(a.x)*R);p.y+=.035*sin(a.x*16.)*smoothstep(1.35,1.62,th);p*=1.-e*(.10-.07*smoothstep(.4,1.6,th));return p;}
`,V='varying vec3 nn,ev;varying vec2 v;varying float k,wy;\n';
 const mat=(vs,fs)=>new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,vertexShader:`uniform float t,ph;attribute float id,lado;${V}${PU}${vs}`,fragmentShader:`uniform float t,op,uL;uniform vec3 co;${V}${NOISE}void sal(vec3 c,float a){if(wy>uL||!(c.r>=0.)||!(a>=0.))discard;gl_FragColor=vec4(c*op,a*op);}\n${fs}`});
 const sg=new T.PlaneGeometry(1,1,tactil?56:96,tactil?20:34),add=(q,m,o)=>{const a=new T.Mesh(q,m);a.frustumCulled=false;a.renderOrder=o;g.add(a)};
 for(const[e,o]of[[1,6],[0,9]])add(sg,mat(`void main(){v=uv;vec2 a=vec2(uv.x*6.28318,(1.-uv.y)*1.64);k=a.y/1.64;vec3 p=camp(a,${e}.),q=camp(a+vec2(.01,0.),${e}.)-p,s=camp(a+vec2(0.,.01),${e}.)-p;vec3 n=normalize(cross(s,q)+vec3(0.,1e-5,0.));vec4 m=modelViewMatrix*vec4(p,1.);nn=normalize(normalMatrix*n);ev=normalize(-m.xyz);wy=(modelMatrix*vec4(p,1.)).y;gl_Position=projectionMatrix*m;}`,
 `void main(){float f=max(0.,1.-abs(dot(normalize(nn+1e-5),normalize(ev+1e-5))));float a=v.x*6.28318;float can=pow(abs(cos(a*8.)),26.)*smoothstep(.12,.45,k)*(.55+.45*k);float red=smoothstep(.55,.62,ns(vec2(a*14.,k*22.)))*smoothstep(.55,.9,k)*.35;float bo=smoothstep(.93,.985,k);float pt=smoothstep(.62,.70,ns(vec2(a*20.,k*34.)))*(1.-k)*.5;
  float al=${e?'.05+.10*k':'.07'}+.55*pow(f,2.6)+can*.13+red*.12+bo*.42+pt*.10;vec3 c=mix(co*.55,co*1.35+.12,pow(f,1.6)+can*.35+bo*.6+pt*.4);c+=co*.5*pow(max(0.,normalize(nn).y),2.)*.35;sal(c*al*1.25,al*.62);}`),o);
 // gónadas: cuatro herraduras
 for(let i=0;i<4;i++){const c=[];for(let s=0;s<=16;s++){const a=-2.3+s/16*4.6;c.push(new T.Vector3(.30+Math.cos(a+Math.PI)*.15,.44+Math.sin(s/16*Math.PI)*.03,Math.sin(a)*.165))}const q=new T.TubeGeometry(new T.CatmullRomCurve3(c),40,.030,10);q.rotateY(i*Math.PI/2+.5);add(q,mat('void main(){v=uv;k=0.;vec3 p=position;float c=pu(0.);p.xz*=1.-c*.10;p.y+=c*.05;vec4 m=modelViewMatrix*vec4(p,1.);nn=normalize(normalMatrix*normal);ev=normalize(-m.xyz);wy=(modelMatrix*vec4(p,1.)).y;gl_Position=projectionMatrix*m;}','void main(){float f=max(0.,1.-abs(dot(normalize(nn+1e-5),normalize(ev+1e-5))));float al=.30+.45*f;sal(mix(co*1.1,vec3(1.,.80,.92),.45)*al*(.8+.4*ns(v*vec2(40.,6.))),al*.8);}'),7)}
 const tira=(n,sy,sx,vs,fs,o)=>{const p=[],id=[],la=[],uv=[],ix=[];for(let i=0;i<n;i++)for(let j=0;j<=sy;j++)for(let q=0;q<=sx;q++){p.push(0,0,0);id.push(i/n);la.push(q/sx*2-1);uv.push(q/sx,j/sy);if(j<sy&&q<sx){const a=i*(sy+1)*(sx+1)+j*(sx+1)+q,b=a+sx+1;ix.push(a,b,a+1,a+1,b,b+1)}}
  const e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(p,3));e.setAttribute('id',new T.Float32BufferAttribute(id,1));e.setAttribute('lado',new T.Float32BufferAttribute(la,1));e.setAttribute('uv',new T.Float32BufferAttribute(uv,2));e.setIndex(ix);add(e,mat(vs,fs),o)};
 const ONDA=`vec3 deriva(float s,float i){return vec3(sin(s*2.1-t*.8+ph)*.30+sin(s*5.-t*1.5+i*20.)*.07,0.,cos(s*1.8-t*.7+ph*1.7)*.26+cos(s*4.6-t*1.3+i*31.)*.07)*s;}\n`;
 tira(4,70,8,ONDA+`vec3 P(float s,float w){float a=id*6.28318+.5+sin(s*2.6+ph)*.7*s,l=2.5+.5*fract(id*3.7);vec3 c=vec3(cos(a)*.11,.30-s*l,sin(a)*.11)*vec3(1.-s*.3,1.,1.-s*.3)+deriva(s,id);float an=(.20+.05*sin(s*11.))*(1.-s*.72)*smoothstep(0.,.06,s);float fr=abs(w)*abs(w);vec3 d=vec3(cos(a),0.,sin(a)),e=vec3(-sin(a),0.,cos(a));return c+e*w*an+d*(sin(s*62.+w*3.-t*1.6+id*40.)*.085*fr+sin(s*23.+id*9.)*.05*w)*(1.-s*.55)+vec3(0.,cos(s*62.+w*2.)*.03*fr,0.);}
  void main(){v=uv;k=uv.y;vec3 p=P(k,lado),q=P(k+.004,lado)-p,s=P(k,lado+.05)-p;vec4 m=modelViewMatrix*vec4(p,1.);nn=normalize(normalMatrix*cross(q,s));ev=normalize(-m.xyz);wy=(modelMatrix*vec4(p,1.)).y;gl_Position=projectionMatrix*m;}`,
  'void main(){float f=max(0.,1.-abs(dot(normalize(nn+1e-5),normalize(ev+1e-5))));float e=abs(v.x-.5)*2.;float al=(.16+.34*pow(f,1.5)+.38*pow(e,5.)+.08*ns(vec2(v.x*8.,k*60.)))*(1.-pow(k,3.)*.85);sal(mix(co*.8,co*1.2+.2,e*f+pow(e,5.))*al*1.2,al*.62);}',8);
 tira(46,60,1,ONDA+`vec3 P(float s){float a=id*6.28318+sin(id*91.)*.05,l=2.6*(.55+.75*fract(id*7.31));vec3 b=camp(vec2(a,1.62),0.);return b*vec3(1.-s*.25,1.,1.-s*.25)+vec3(0.,-s*l,0.)+deriva(s,id)*1.15;}
  void main(){v=uv;k=uv.y;vec4 a=modelViewMatrix*vec4(P(k),1.),b=modelViewMatrix*vec4(P(k+.02),1.);vec2 d=normalize(b.xy/b.z-a.xy/a.z+1e-6);wy=(modelMatrix*vec4(P(k),1.)).y;a.xy+=vec2(-d.y,d.x)*lado*(.0085*(1.-k*.6)+.004*step(.8,sin(k*150.)))*length(modelMatrix[0].xyz);nn=vec3(0.);ev=vec3(0.);gl_Position=projectionMatrix*a;}`,
  'void main(){float e=1.-abs(v.x-.5)*2.;float al=(.25+.55*e)*(1.-k*.9);sal((co*1.1+.1)*al,al*.55);}',5);scene.add(g);g.scale.setScalar(r);g.userData={x,y,z,ph,g2,u,r};JEL.push(g)}
/* ───────── peces ───────── */
async function peces(){const[j,map,nm]=await Promise.all([DATOS('g/pez.json'),tex(ARCH['g/pez.webp'],1),tex(ARCH['g/pez_n.webp'])]);const g=new T.BufferGeometry(),n=12;
 g.setAttribute('position',new T.BufferAttribute(dec64(j.p,Float32Array),3));g.setAttribute('normal',new T.BufferAttribute(dec64(j.n,Int8Array),3,true));g.setAttribute('uv',new T.BufferAttribute(dec64(j.uv,Float32Array),2));g.setIndex(new T.BufferAttribute(dec64(j.i,Uint16Array),1));g.translate(0,-.14,0);
 const vis={value:0},m=new T.MeshPhongMaterial({color:new T.Color(2.2,2.3,2.2),map,normalMap:nm,shininess:30,specular:0x3c4a4a,side:T.DoubleSide,emissive:0x8a9a9c,emissiveMap:map});
 m.userData.vs=s=>'attribute vec2 fa;\nuniform float uT;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>\n{float q=smoothstep(-.22,.33,position.z);transformed.x+=sin(uT*fa.y-position.z*7.+fa.x)*.085*q*q+sin(uT*fa.y+fa.x)*.008;}`);
 sea(m,vis);const o=new T.InstancedMesh(g,m,n);o.frustumCulled=false;g.setAttribute('fa',new T.InstancedBufferAttribute(new Float32Array(n*2).map((_,i)=>i%2?rr(6,10):rr(0,6.3)),2));
 const f=Array.from({length:n},(_,i)=>{const s=i<7?0:i<11?1:2;return{s,dt:s===0?rr(0,2.0):s===1?rr(0,9):rr(0,40),o:[rr(-.16,.16),rr(-.16,.16),rr(-.16,.16)],e:s===2?rr(.42,.48):rr(.17,.30),p:rr(0,6.3)}});
 scene.add(o);FISH={o,f,vis,m:new T.Matrix4(),X:new T.Vector3(),Y:new T.Vector3(),Z:new T.Vector3()}}
const RUTA=[t=>[Math.cos(t*.34)*1.02,1.02+Math.sin(t*.41)*.29,Math.sin(t*.34)*1.02],
 t=>[-.38+Math.sin(-t*.36)*.66,1.05+Math.sin(t*.5)*.45,-.38+Math.cos(-t*.36)*.66],
 t=>[Math.cos(-t*.15+1)*1.12,.72+Math.sin(t*.21)*.22,Math.sin(-t*.15+1)*1.12]];
function nadar(t){const{o,f,m,X,Y,Z}=FISH;for(let i=0;i<f.length;i++){const q=f[i],F=RUTA[q.s],w=t+q.dt+100,a=F(w),b=F(w+.12),k=q.s===2?.3:1;
 const P=(p,u)=>[p[0]+q.o[0]*k+Math.sin(u*.9+q.p)*.035,p[1]+q.o[1]*k+Math.sin(u*.7+q.p*2)*.03,p[2]+q.o[2]*k];const p=P(a,w),r=P(b,w+.12);
 Z.set(p[0]-r[0],(p[1]-r[1])*.7,p[2]-r[2]).normalize();X.set(0,1,0).cross(Z).normalize();Y.copy(Z).cross(X);m.makeBasis(X,Y,Z);m.scale(new T.Vector3(q.e,q.e,q.e));m.setPosition(p[0],p[1],p[2]);o.setMatrixAt(i,m)}o.instanceMatrix.needsUpdate=true}

/* ───────── tortuga ───────── */
// dibujo de celdas: a cada punto le tocan los dos centros más cercanos, que se buscan casilla a casilla (uno por uno tardaba segundos en un móvil)
function voron(w,pts,paint){const[c,g]=cvs(w,w),d=g.createImageData(w,w),D=d.data,n=Math.max(1,Math.round(Math.sqrt(pts.length))),en=v=>Math.min(n-1,Math.max(0,v*n|0)),ce=Array.from({length:n*n},()=>[]);pts.forEach((p,i)=>ce[en(p[1])*n+en(p[0])].push(i));
 for(let y=0;y<w;y++)for(let x=0;x<w;x++){const px=x/w,py=y/w,cx=en(px),cy=en(py),fx=px*n-cx,fy=py*n-cy,bo=Math.min(fx,1-fx,fy,1-fy);let a=81,b=81,k=0;
  for(let r=0;r<n;r++){if(r){const q=(r-1+bo)/n;if(q*q>=b)break}
   for(let j=Math.max(0,cy-r);j<=Math.min(n-1,cy+r);j++)for(let i=cx-r,s=j===cy-r||j===cy+r?1:2*r;i<=cx+r;i+=s||1)if(i>=0&&i<n)for(const q of ce[j*n+i]){const u=px-pts[q][0],v=py-pts[q][1],e=u*u+v*v;if(e<a||e===a&&q<k){b=a;a=e;k=q}else if(e<b)b=e}}
  a=Math.sqrt(a);const o=paint(Math.sqrt(b)-a,a,Math.atan2(py-pts[k][1],px-pts[k][0]),k,px,py),i=(y*w+x)*4;D[i]=o[0];D[i+1]=o[1];D[i+2]=o[2];D[i+3]=255}
 g.putImageData(d,0,0);const t=new T.CanvasTexture(c);t.anisotropy=8;t.colorSpace=T.SRGBColorSpace;return t}
function tortuga(){const vis={value:0},pts=[];for(let i=0;i<6;i++)pts.push([.5,.10+i*.16]);for(let i=0;i<5;i++){pts.push([.245,.17+i*.165],[.755,.17+i*.165])}for(let i=0;i<26;i++){const a=i/26*6.283;pts.push([.5+Math.cos(a)*.46,.5+Math.sin(a)*.47])}
 const N2=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5;return s-Math.floor(s)};
 const cap=voron(tactil?256:512,pts,(e,a,an,k)=>{const r=.5+.5*Math.sin(an*(17+k%5)+k*3)*Math.min(1,a*14),l=Math.min(1,e/.022),v=(.55+.45*r)*(.75+.25*N2(k,3))*(.93+.07*N2(a*900|0,an*90|0));return l<.8?[34+l*30,27+l*20,14+l*8]:[118*v+52*r,78*v+36*r,34*v+8*r]});
 const sp=[];for(let y=0;y<17;y++)for(let x=0;x<17;x++)sp.push([(x+.5+rr(-.42,.42))/17,(y+.5+rr(-.42,.42))/17]);
 const piel=voron(tactil?192:384,sp,(e,a,an,k)=>{const l=ss(.004,.017,e),v=.8+.35*N2(k,7);return[mix(196,66*v,l),mix(184,62*v,l),mix(138,40*v,l)]});piel.wrapS=piel.wrapT=T.RepeatWrapping;
 const mc=sea(new T.MeshPhongMaterial({map:cap,bumpMap:cap,bumpScale:2.2,shininess:34,specular:0x55604f}),vis),mp=sea(new T.MeshPhongMaterial({map:piel,bumpMap:piel,bumpScale:.8,shininess:20,specular:0x333a30}),vis),mv=sea(new T.MeshPhongMaterial({color:0xc9bd8c,shininess:8}),vis),mo=sea(new T.MeshPhongMaterial({color:0x050505,shininess:140,specular:0xffffff}),vis);
 const nada=0,g=new T.Group(),add=(q,m,p=g,x=0,y=0,z=0)=>{const o=new T.Mesh(q,m);o.position.set(x,y,z);p.add(o);return o};
 const caparazon=(top)=>{const q=new T.SphereGeometry(1,tactil?36:60,tactil?24:40),p=q.attributes.position,u=q.attributes.uv;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const taper=1-.20*Math.max(0,-z)-.05*Math.max(0,z),rim=Math.pow(Math.max(0,1-Math.abs(y)),6)*.05;u.setXY(i,.5+x*.485,.5-z*.485);x*=(.39+rim)*taper;const rid=Math.exp(-Math.pow(x/.05,2))*.012;y=y>0?Math.pow(y,.86)*.185+rid*y:y*.075;p.setXYZ(i,x,y-.02*z*z*(top?1:0),z*(.50+rim))}q.computeVertexNormals();return q};
 add(caparazon(1),mc);const pl=add(new T.SphereGeometry(1,32,20),mv,g,0,-.035,0);pl.scale.set(.33,.075,.43);
 const cab=new T.Group();cab.position.set(0,.0,.47);g.add(cab);const cu=add(new T.SphereGeometry(1,24,18),mp,cab,0,-.01,.02);cu.scale.set(.088,.078,.17);
 const cq=new T.SphereGeometry(1,36,28),cp=cq.attributes.position;for(let i=0;i<cp.count;i++){let x=cp.getX(i),y=cp.getY(i),z=cp.getZ(i);if(z>0){x*=1-.38*z*z;y=y*(1-.30*z*z)-.10*z*z}cp.setXYZ(i,x*.098,y*.092,z*.142)}cq.computeVertexNormals();cq.attributes.uv.array.forEach((v,i,a)=>a[i]=v*.7);add(cq,mp,cab,0,.03,.21);
 const pico=add(new T.SphereGeometry(1,18,14),mv,cab,0,.008,.318);pico.scale.set(.040,.034,.040);for(const s of[-1,1]){const e=add(new T.SphereGeometry(.0205,18,14),mo,cab,s*.072,.052,.268);e.scale.set(.75,1,1)}
 const aleta=(L,W,sw)=>{const nu=26,nv=14,p=[],u=[],ix=[];for(let i=0;i<=nu;i++){const s=i/nu,w=W*Math.pow(Math.sin(Math.PI*Math.min(1,.10+s*.90)),.62)*(1-.35*s),cx=s*L,cz=-sw*s*s*L;for(let j=0;j<=nv;j++){const a=j/nv*6.2832,e=Math.cos(a);p.push(cx,Math.sin(a)*(.034*(1-s*.82)+.003)*(.6+.4*e),cz+e*w*.5);u.push(s*1.1,j/nv*.7)}}for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*(nv+1)+j,b=a+nv+1;ix.push(a,a+1,b,a+1,b+1,b)}const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(p,3));q.setAttribute('uv',new T.Float32BufferAttribute(u,2));q.setIndex(ix);q.computeVertexNormals();return q};
 mp.side=T.DoubleSide;const F=[];for(const s of[1,-1]){for(const del of[1,0]){const h=new T.Group();h.position.set(s*(del?.27:.23),-.03,del?.29:-.36);h.scale.x=s;const o=add(del?aleta(.60,.21,.62):aleta(.30,.17,.5),mp,h);g.add(h);F.push({h,s,del})}}
 const co=add(new T.ConeGeometry(.035,.14,12),mp,g,0,-.02,-.53);co.rotation.x=-Math.PI/2;
 const som=new T.Mesh(new T.PlaneGeometry(.62,.62).rotateX(-Math.PI/2),new T.ShaderMaterial({uniforms:{op:vis},transparent:true,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float op;varying vec2 v;void main(){gl_FragColor=vec4(0.,.05,.07,op*.6*smoothstep(.5,.08,length(v*vec2(1.25,1.))));}'}));scene.add(som);
 g.scale.setScalar(.36);g.traverse(o=>{if(o.isMesh)o.castShadow=true});scene.add(g);TUR={g,F,cab,vis,som}}
function gatear(t){const{g,F,cab,som}=TUR,w=t*.10+2.2,pos=a=>{const r=1+.10*Math.sin(a*3);return[-.05+Math.sin(a)*.98*r,.02+Math.cos(a)*.98*r]},p=pos(w),q=pos(w+.02),st=t*1.5,adel=Math.max(0,Math.sin(st));
 g.position.set(p[0],.088+adel*.012,p[1]);g.rotation.set(-adel*.035,Math.atan2(q[0]-p[0],q[1]-p[1])+Math.sin(st)*.035,Math.sin(st*.5)*.02);som.position.set(p[0],.042,p[1]);som.rotation.y=g.rotation.y;
 for(const{h,s,del}of F){const c=Math.sin(st),l=Math.max(0,-Math.cos(st));if(del)h.rotation.set(0,s*(c*.42-.05),s*(-.10+l*.30));else h.rotation.set(0,s*(-c*.25+.55),s*(-.12+Math.max(0,Math.cos(st))*.12))}
 cab.rotation.set(-.10+Math.sin(t*.6)*.12,Math.sin(t*.37)*.38,0)}

/* ───────── agua, luz, burbujas, fuego ───────── */
/* Dos columnas de burbujas se desprenden del traje y suben hasta la superficie. */
function plumas(){
 let sd=830;const rand=()=>((sd=Math.imul(sd,16807)>>>0)/4294967296);
 const n=tactil?680:1240, pts=new Float32Array(3*n),a=new Float32Array(n*2);
 for(let j=0;j<n;j++){pts.set([rand()-.5,rand(),rand()-.5],3*j);a.set([rand(),j%2?1:-1],2*j)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pts,3));g.setAttribute('stream',new T.BufferAttribute(a,2));
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,
 uniforms:{time:G.t,level:G.nivel,widthPx:AIR.u.h,power:{value:0}},
 vertexShader:`uniform float time,level,widthPx;attribute vec2 stream;varying float strength;
 void main(){float r=stream.x,h=fract(position.y+time*(.057+.089*r));
 float side=stream.y;vec3 p=vec3(side*(.295+.046*sin(14.*h+time*.57+side)+.065*h),2.64*h+.07,-.06+.07*sin(11.*h+time*.65));
 p.xz+=position.xz*(.11+h*.22)+.036*sin(23.*position.zx+time+12.*h);
 vec4 w=modelMatrix*vec4(p,1.);vec4 view=viewMatrix*w;
 strength=smoothstep(.13,.57,-view.z)*smoothstep(.02,.19,h)*(1.-smoothstep(.89,1.,h))*(1.-smoothstep(level-.07,level,w.y));
 gl_PointSize=clamp(widthPx*(.002+.007*pow(r,8.))/max(.35,-view.z),1.,9.);gl_Position=projectionMatrix*view;}`,
 fragmentShader:`varying float strength;uniform float power;void main(){
 vec2 uv=gl_PointCoord*2.-1.;float d=length(uv);
 float hi=1.-smoothstep(.08,.58,length(uv+vec2(.27,.42)));
 float mid=smoothstep(.28,.76,d)*(1.-smoothstep(.7,1.,d));
 gl_FragColor=vec4(vec3(.44,.75,.92)*(.245*mid+.85*hi),strength*power);}`});
 const o=new T.Points(g,m);o.frustumCulled=false;o.renderOrder=9;scene.add(o);G.plume=o
}

function ambiente(){const S=T.ShaderMaterial;
 {const n=690,p=new Float32Array(n*3),a=new Float32Array(n*2);for(let i=0;i<n;i++){p.set([rr(-1.6,1.6),rr(0,2.6),rr(-1.6,1.6)],i*3);a.set([R(),i<160?1:0],i*2)}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('a',new T.BufferAttribute(a,2));const u={t:G.t,op:{value:0},fi:{value:0},uL:G.nivel,h:{value:800}};
  const o=new T.Points(g,new S({uniforms:u,transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:`uniform float t,h,fi,uL;attribute vec2 a;varying vec2 q;varying float z;void main(){q=a;vec3 p=position;float v=mix(mix(.021,.215,a.y),.5,fi)*(.6+a.x*.8);p.y=mod(p.y+t*v,2.62);p.x+=sin(t*(.6+a.x)+a.x*40.)*mix(.03,.10,fi);p.z+=cos(t*.5+a.x*60.)*.04;vec4 e=modelViewMatrix*vec4(p,1.);z=smoothstep(.12,.45,-e.z)*(p.y<uL||fi>.5?1.:0.);gl_PointSize=max(1.3,h*mix(mix(.0028,.0025+.007*a.x*a.x,a.y),.0055,fi)/-e.z);gl_Position=projectionMatrix*e;}`,
  fragmentShader:`uniform float op,fi,t;varying vec2 q;varying float z;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;float b=q.y>.5?smoothstep(1.,.85,r)*(.05+.55*pow(r,5.))+.6*smoothstep(.2,0.,length(gl_PointCoord-vec2(.34,.32))):.32*(1.-r);gl_FragColor=vec4(mix(vec3(.55,.85,.90)*b,vec3(1.35,.34,.052)*(1.-r)*(.5+.5*sin(t*8.+q.x*90.)),fi)*op*z,1.);}`}));o.frustumCulled=false;o.renderOrder=10;scene.add(o);AIR={o,u}}
 {const n=520,a=new Float32Array(n*3);for(let i=0;i<n*3;i++)a[i]=R();const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(a,3));const u={e:{value:0},op:{value:0},h:AIR.u.h,uL:G.nivel};const o=new T.Points(g,new S({uniforms:u,transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:`uniform float e,h,uL;varying float z,r;void main(){vec3 q=position;r=q.z;float a=q.x*6.28318,k=fract(q.y*7.3);float s=clamp(e*1.5-q.z*.5,0.,1.);vec3 p=vec3(cos(a)*(.14+.20*k),q.y*1.75,sin(a)*(.10+.16*k));p.xz*=1.+s*.9;p.y+=s*(.5+q.z*1.3);p.x+=sin(s*9.+q.x*40.)*.05*s;vec4 w=modelMatrix*vec4(p,1.);vec4 m=viewMatrix*w;z=(s>0.&&w.y<uL)?sin(3.14159*s):0.;gl_PointSize=h*(.005+.024*k*k*k)/-m.z;gl_Position=projectionMatrix*m;}`,
  fragmentShader:'uniform float op;varying float z,r;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.||z<=0.)discard;float b=smoothstep(1.,.86,d)*(.08+.7*pow(d,4.))+.8*smoothstep(.22,0.,length(gl_PointCoord-vec2(.34,.32)));gl_FragColor=vec4(vec3(.7,.95,1.)*b*z*op,1.);}'}));o.frustumCulled=false;o.renderOrder=11;scene.add(o);AIR.b={o,u}}
 // Cuatro frentes de combustión sobre el perímetro. Dos capas con turbulencia y
 // velocidades distintas, ancladas al suelo para evitar que giren con la cámara.
 {const g=new T.Group(),u={t:G.t,op:{value:0}};
 for(let i=0;i<8;i++){
 const m=new S({uniforms:{...u,s:{value:(i+1)*19.73},layer:{value:i>>2}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
 vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`uniform float t,op,s,layer; varying vec2 v;
 ${NOISE}
 float plume(vec2 p){return ns(p)*.55+ns(p*2.04+4.)*.26+ns(p*4.17)*.13+ns(p*8.47)*.06;}
 void main(){
  float x=v.x*3.4, y=v.y/max(op,.01);
  float fuel=.24+.62*ns(vec2(x*2.15+s,t*.43))+.25*ns(vec2(x*4.5+s,-t*.75));
  float a=t*(1.37+.39*layer);
  vec2 p=vec2(x*4.5+s,y*3.25-a*1.78);
  float roll=plume(vec2(x*2.92+s,y*3.5-a));
  p.x+=y*(roll-.5)*3.7+.14*sin(x*3.5-y*2.+t*1.35);
  p.y+=.31*roll;
  float n=plume(p),m=plume(p*vec2(2.41,1.59)+vec2(5.*roll,-a*.67));
  float h=y/(.20+fuel*.77);
  float scatter=ns(vec2(x*3.8+s,t*.51))*.58+ns(vec2(x*7.5+s,t*.81))*.42;
  float density=.372+.93*(n-.5)+.69*(m-.49)-h*.99+.37*(scatter-.44);
  float edge=1.-smoothstep(.72,.995,abs(v.x-.5)*2.);
  float hot=smoothstep(.02,.48,density)*(1.-smoothstep(.09,.45,h));
  float wisp=smoothstep(-.08,.155,density);
  vec3 rgb=vec3(.38,.040,.005)*wisp+vec3(.24,.07,.009)*smoothstep(.11,.25,density)+vec3(.74,.44,.115)*hot;
  rgb+=vec3(.18,.031,.003)*exp(-h*5.3)*fuel;
  float coal=.24+.76*smoothstep(.34,.78,scatter+.45*(m-.53));
  rgb*=coal*edge*(1.-smoothstep(.8,1.,y))*smoothstep(.0,.056+.023*roll,y)*mix(.72,.37,layer)*op;
  gl_FragColor=vec4(rgb,1.);
 }`});
 const a=i*Math.PI/2,r=i<4?1.601:1.458,h=i<4?1.13:.75;
 const o=new T.Mesh(new T.PlaneGeometry(3.4,h),m);
 o.rotation.y=a;o.position.set(-r*Math.sin(a),h*.5+.004,-r*Math.cos(a));o.renderOrder=8;g.add(o)
 }scene.add(g);FUE={g,u}}

}

/* ───────── revelado: resplandor, exposición de cine, grano, temblor del agua ───────── */
function revelado(){const S=(fs,u)=>new T.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 v;'+fs});
 const o={type:T.HalfFloatType,samples:tactil?0:2},rt=new T.WebGLRenderTarget(4,4,o),s={type:T.HalfFloatType,depthBuffer:false},b=[0,1,2,3].map(()=>new T.WebGLRenderTarget(4,4,s)),ca=new T.OrthographicCamera(-1,1,1,-1,0,1),q=new T.Mesh(new T.PlaneGeometry(2,2)),sc=new T.Scene();q.frustumCulled=false;sc.add(q);
 const br=S('uniform sampler2D a;void main(){vec3 c=min(texture2D(a,v).rgb,vec3(7.));if(!(c.r+c.g+c.b>=0.))c=vec3(0.);float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(1.25,2.6,l),1.);}',{a:{value:null}}),
 bl=S('uniform sampler2D a;uniform vec2 d;void main(){vec3 c=texture2D(a,v).rgb*.227;c+=(texture2D(a,v+d*1.385).rgb+texture2D(a,v-d*1.385).rgb)*.316;c+=(texture2D(a,v+d*3.231).rgb+texture2D(a,v-d*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}',{a:{value:null},d:{value:new T.Vector2()}}),
 fi=S(`uniform sampler2D a,b1,b2;uniform float t,ag,as,cl,ex,sa;${NOISE}
 vec3 aces(vec3 x){mat3 m1=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),m2=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=m1*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);return clamp(m2*x,0.,1.);}
 void main(){vec2 u=v;u+=vec2(sin(v.y*19.+t*1.1)+.5*sin(v.y*41.-t*1.7),cos(v.x*17.-t*.9))*.0011*ag;vec2 p=u-.5;float r=dot(p,p);vec2 d=p*r*.005;vec3 c=vec3(texture2D(a,u+d).r,texture2D(a,u).g,texture2D(a,u-d).b);c+=texture2D(b1,u).rgb*.42+texture2D(b2,u).rgb*.40;
 c=aces(c*ex);c=pow(max(c,0.),vec3(1./2.2));float lu=dot(c,vec3(.25,.65,.10));c=max(mix(vec3(lu),c,1.+.06*sa),0.);c=mix(c,c*c*(3.-2.*c),.30*sa);vec2 q=p*vec2(min(as,1.5),1.);c*=1.-dot(q,q)*mix(.74,.52,cl);c+=(h1(gl_FragCoord.xy*.013+fract(t*7.1))-.5)*.022;gl_FragColor=vec4(c,1.);}`,{a:{value:rt.texture},b1:{value:b[1].texture},b2:{value:b[3].texture},t:G.t,ag:{value:0},as:{value:1},cl:{value:0},ex:{value:1.55},sa:{value:0}});
 const pasa=(m,d)=>{q.material=m;ren.setRenderTarget(d);ren.render(sc,ca)};
 post={rt,b,u:fi.uniforms,size(w,h){rt.setSize(w,h);const f=[4,4,12,12];b.forEach((r,i)=>r.setSize(Math.max(2,w/f[i]|0),Math.max(2,h/f[i]|0)))},go(){ren.setRenderTarget(rt);ren.clear();ren.render(scene,cam);br.uniforms.a.value=rt.texture;pasa(br,b[0]);
  const bk=(x,y,k)=>{bl.uniforms.a.value=x.texture;bl.uniforms.d.value.set(1/y.width*k,0);pasa(bl,y);bl.uniforms.a.value=y.texture;bl.uniforms.d.value.set(0,1/y.height*k);pasa(bl,x)};bk(b[0],b[1],1);bk(b[0],b[1],1.6);bl.uniforms.a.value=b[0].texture;bl.uniforms.d.value.set(0,0);pasa(bl,b[1]);pasa(bl,b[2]);bk(b[2],b[3],1);bk(b[2],b[3],1.8);bl.uniforms.a.value=b[2].texture;bl.uniforms.d.value.set(0,0);pasa(bl,b[3]);pasa(fi,null)}}}

async function montar(){T=window.THREE_;_ce=new T.Euler();_cv=new T.Vector3();_cq=new T.Quaternion();G.pies={value:[new T.Vector4(0,0,1,0),new T.Vector4(0,0,1,0)]};G.pisa={value:new T.Vector2()};
 ren=new T.WebGLRenderer({canvas:cv,antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:!!window.__cap});if(!ren.extensions.has('EXT_color_buffer_float')&&!ren.extensions.has('EXT_color_buffer_half_float'))throw Error('HDR');
 ren.outputColorSpace=T.LinearSRGBColorSpace;ren.toneMapping=T.NoToneMapping;ren.autoClear=false;ren.debug.checkShaderErrors=!!window.__cap;ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFShadowMap;
 scene=new T.Scene();scene.background=new T.Color(0);cam=new T.PerspectiveCamera(60,1,.05,12);for(const k of['t','nivel','ca','den','brasa','logo','pen','tur','lot'])G[k]={value:0};G.uno={value:1};G.foco={value:new T.Vector3(0,1,0)};G.cero={value:0};G.tin={value:new T.Vector3(1,1,1)};G.fog={value:new T.Vector3()};G.jc={value:new T.Vector3(.5,.8,1)};
 {const s=new T.Scene();const bx=(w,h,d,x,y,z,c,i)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);s.add(m)};bx(6,5,6,0,0,0,0xd8dcd8,.30);bx(1.1,.1,1.1,0,2.3,0,0xffffff,16);bx(.5,1.6,.1,2.2,.4,2.6,0xffffff,2.2);bx(6,.1,6,0,-2.4,0,0x9aa4a4,.2);scene.environment=new T.PMREMGenerator(ren).fromScene(s,.03).texture;
  const p=new T.Scene(),b2=(w,h,x,y,z,i,c=0xffffff)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);p.add(m)};p.background=new T.Color(.045,.052,.058);b2(5,2.2,0,4,1.5,5.5);b2(1.1,5,4,.6,2.6,4.2);b2(.7,5,-4,.4,2.2,3.2);b2(3,.8,.6,-.6,5,1.4);b2(2.4,1.1,0,-4,1,.7);b2(1,4,2,1,-4,1.6);G.plata=new T.PMREMGenerator(ren).fromScene(p,.012).texture}
 LUZ={h:new T.HemisphereLight(0xffffff,0x9a9a90,1),s:new T.SpotLight(0xffffff,9,0,1.15,1,1.7),f:new T.PointLight(0xff5a14,0,5,1.6),r:new T.PointLight(0xffffff,0,4,1.6)};LUZ.s.position.set(-.80,3.37,.51);LUZ.s.target.position.set(-.27,.51,-.63);LUZ.s.castShadow=true;LUZ.s.shadow.mapSize.setScalar(tactil?768:1024);LUZ.s.shadow.camera.near=.3;LUZ.s.shadow.camera.far=5;LUZ.s.shadow.bias=-.0012;LUZ.s.shadow.normalBias=.012;LUZ.s.shadow.radius=2.8;LUZ.f.position.set(0,.5,-.8);LUZ.r.position.set(.35,1.6,.75);scene.add(LUZ.h,LUZ.s,LUZ.s.target,LUZ.f,LUZ.r);
 G.field={value:surfaceFields()};G.bone={value:0};revelado();await Promise.all([celda(),figura('flota')]);ambiente();plumas();medusa(.115,.55,1.75,-.95,0,0);medusa(.075,-1.15,1.95,.35,.4,0);medusa(.095,.95,1.9,.9,.7,0);size();mk('montar compila');{const pc=ren.compileAsync(scene,cam);mk('montar sinc');await pc;mk('montar compilado')}}
// Small remains revealed under the removed padding. All bone fragments share one draw call.
function osario(){
 const group=G.restos=new T.Group();scene.add(group);group.visible=false;
 const verts=[],col=[],faces=[],floor=[],shade=[],tri=[],V=(x,y,z)=>new T.Vector3(x,y,z);
 const cos=Math.cos,sin=Math.sin,pi=Math.PI,twopi=2*pi,up=V(0,1,0);
 let state=711;const rand=()=>((state=state*16807%2147483647)/2147483647);
 let x0=0,z0=0,c=1,s=0,l=1;
 function frame(x,z,rot=0,scale=1){x0=x;z0=z;c=cos(rot);s=sin(rot);l=scale}
 function point(x,y,z){return V(x0+l*(x*c-z*s),y*l+.002,z0+l*(x*s+z*c))}
 function grid(rows,cols,p,shade){
  const off=verts.length/3;
  for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){
   const q=p(i,j),k=shade*(.74+.28*rand())*(.5+.5*ss(.001,.018,q.y));
   verts.push(q.x,q.y,q.z);col.push(k,k*.91,k*.73);
   if(i>0){const a=off+(i-1)*cols+j,b=a+(j===cols-1?1-cols:1);faces.push(a,b,a+cols,b,b+cols,a+cols)}
  }
 }
 function rod(path,r1,r2=r1,light=1,sides=6){
  const pts=path.map(p=>point(...p)),ab=[],tt=[],normal=pts[pts.length-1].clone().sub(pts[0]).normalize();
  let e=Math.abs(normal.y)>.92?V(1,0,0):up.clone();
  pts.forEach((p,i)=>{
   const d=pts[Math.min(i+1,pts.length-1)].clone().sub(pts[Math.max(i-1,0)]).normalize();
   const b=d.clone().cross(e).normalize();e=b.clone().cross(d).normalize();
   ab.push(b);tt.push(e);
  });
  grid(pts.length,sides,(i,j)=>{
   const a=j*twopi/sides,r=l*mix(r1,r2,i/(pts.length-1));
   return pts[i].clone().addScaledVector(ab[i],r*cos(a)).addScaledVector(tt[i],r*sin(a))
  },light);
 }
 function lump(x,y,z,rx,ry,rz,brightness=1){
  grid(7,9,(i,j)=>{const t=pi*i/6,a=j*twopi/9;return point(x+rx*sin(t)*cos(a),y+ry*cos(t),z+rz*sin(t)*sin(a))},brightness)
 }
 function shadow(x,z,rx,rz,opacity){
  const a=floor.length/3;
  for(let j=-1;j<18;j++){
   let q=point(x+(j<0?0:rx*cos(j*twopi/18)),0,z+(j<0?0:rz*sin(j*twopi/18)));
   floor.push(q.x,.0023,q.z);shade.push(0,0,0,j<0?opacity:0);
   if(j>=0)tri.push(a,a+j+1,a+(j+1)%18+1)
  }
 }
 function skull(x,y,z,w){
  lump(x,y,z,.035*w,.024*w,.031*w,.91);
  for(const h of [-1,1]){
   lump(x+.009*w,y+.012*w,z+.019*w*h,.012*w,.009*w,.010*w,.024);
   const rim=[];for(let q=0;q<=11;q++){
    const t=q*twopi/11;rim.push([x+w*(.009+.012*cos(t)),y+w*(.014+.007*sin(t)),z+h*w*(.021-.007*sin(t))])
   }
   rod(rim,.0024*w,.0022*w,.8);
   for(let i=0;i<4;i++){
    let p=(.016+i*.005)*w;rod([[x+p,y+.003*w,z+h*.008*w],[x+p-.002*w,y-.009*w,z+h*.007*w]],.0019*w,.0002*w,.92,4)
   }
   rod([[x-.023*w,y,z+.021*w*h],[x+.009*w,y-.015*w,z+.021*w*h],[x+.041*w,y-.017*w,z+.005*w*h]],.006*w,.002*w);
  }
  rod([[x+.009*w,y+.01*w,z],[x+.044*w,y-.003*w,z]],.019*w,.006*w,.80,9);
 }
 function fish(x,z,a,scale){
  frame(x,z,a,scale);shadow(.005,0,.293,.10,.85);
  skull(.143,.029,0,1.24);
  for(let i=0;i<=22;i++){
   const u=i/22,b=.110-.244*u,k=.013*Math.sin(u*4.6),y=.014+.006*cos(u*pi),w=.058*Math.pow(sin(pi*(u+.06)*.90),.61)*(1.32-u*.59);
   lump(b,y,k,.0067,.0095-u*.004,.008-u*.003);
   if(i%14===5)continue;
   for(const side of [-1,1])rod([[b,y,k],[b-.008,y+.006,k+side*w*.37],[b-.023,.011,k+side*w*.80],[b-.037,.005,k+side*w]],.0039-u*.001,.0008,.94,5)
  }
  for(let i=-6;i<=6;i++){let a=i/6;rod([[-.135,.01,-.013],[-.167,.009,-.014+a*.019],[-.19-Math.abs(a)*.028,.006,a*.045-.014]],.0025,.0008,.87,5)}
  for(const side of [-1,1])rod([[.144,.029,0],[.134,.026,.032*side],[.109,.014,.041*side],[.076,.004,.021*side]],.006,.002,1.1);
 }
 fish(-.315,.139,-.36,.94);fish(.122,-.947,2.60,.72);
 // A broken, vaulted carapace: central vertebrae, marginal plates, scapulae and flippers.
 frame(-.678,-.588,1.04,1.1);shadow(0,0,.245,.198,.91);
 for(let i=0;i<38;i++){
  const b=twopi*i/38,d=b+.16;
  if(i===12||i===13||i===32)continue;
  rod([[.152*cos(b),.024,.126*sin(b)],[.152*cos(d),.024,.126*sin(d)]],.009,.008,.79,7);
 }
 for(let i=-7;i<=7;i++){
  const a=i/8,x=.151*a,h=Math.sqrt(1-a*a),y=.025+.078*h;
  lump(x,y,0,.014,.012,.018,.97);
  for(let sign of [-1,1]){
   if((sign===-1&&i===3)||(sign===1&&i===-5))continue;
   const pts=[];
   for(let j=0;j<=8;j++){
    const t=j*pi/16;pts.push([x+.012*a*sin(2*t),.023+h*.078*cos(t),sign*h*.125*sin(t)]);
   }
   if(sign===1&&i===-4)pts.length=5;
   rod(pts,.0075,.0036,.78+.26*rand(),7);
   if(i>-7&&i<7&&i%4!==0&&!(sign===1&&i>1)){
    const end=3+Math.floor(rand()*4),start=1;
    const profile=Array.from({length:end},(_,k)=>pts[k+start]);
    grid(end,6,(j,k)=>{
      let [xp,yp,zp]=profile[j];const a=k*twopi/6;
      return point(xp+cos(a)*(.010+.002*sin(3*j)),yp+.003+.0025*sin(a),zp)
    },.57+.23*rand())
   }
  }
 }
 for(let i=0;i<6;i++)lump(.116+i*.013,.067-i*.006,.001*i,.010,.011,.013);
 skull(.209,.035,.008,1.06);
 for(let a of [-1,1])for(let b of [-1,1]){
  const x=.105*a,z=.086*b;
  rod([[x,.026,z],[x+.041*a,.018,z+.028*b],[x+.056*a,.012,z+.057*b]],.009,.006);
  for(let h=-2;h<=2;h++){
   const dx=(.038+h*.009)*a,dz=(.037-h*.013)*b;
   rod([[x+.056*a,.012,z+.057*b],[x+.056*a+dx*.76,.009,z+.057*b+dz*.69],[x+.056*a+dx,.004,z+.057*b+dz]],.004,.001)
  }
 }
 // The ribs trail along the local tangent of the winding spine, narrowing at the tail.
 const spine=t=>[.706+.222*sin(15.1*t-1.6)+.06*Math.sin(6*t),-1.31+1.52*t],samples=[spine(0)];
 for(let i=1;i<=900;i++){const p=spine(i/900),q=samples[samples.length-1];if(Math.hypot(p[0]-q[0],p[1]-q[1])>.0205)samples.push(p)}
 samples.forEach(([x,z],i)=>{
  const u=i/(samples.length-1),prev=samples[Math.max(0,i-1)],next=samples[Math.min(samples.length-1,i+1)];
  frame(x,z,Math.atan2(next[1]-prev[1],next[0]-prev[0]));
  const w=(.42+.58*ss(0,.19,u))*(1-.32*ss(.87,1,u)),h=.021*w;
  shadow(0,0,.041,.087*w,.53);
  lump(0,h,0,.012,.011*w,.013*w,.94);rod([[-.011,h,0],[.013,h*1.4,0]],.006*w,.003*w);
  if(i>samples.length-3||i===15||i%33===1)return;
  for(let sign of [-1,1]){
   const a=sign*w*(.95+.1*rand());
   rod([[0,h,0],[0,h+.007,.018*a],[-.007,h+.002,.035*a],[-.013,h*.61,.051*a],[-.018,.004,.058*a]],.0045*w,.001,.91,5)
  }
 });
 skull(.027,.024,0,1.04);
 function mesh(v,c,i,mat,count){
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setAttribute('color',new T.Float32BufferAttribute(c,count));geo.setIndex(i);geo.computeVertexNormals();
  const o=new T.Mesh(geo,mat);group.add(o);return o
 }
 const mat=sea(new T.MeshStandardMaterial({color:0xeee0c8,side:T.DoubleSide,roughness:.83,vertexColors:true}),null,{k:'restos',fc:`vec3 fossil=texture2D(fields,op3.xz*4.+op3.y*2.).rgb;diffuseColor.rgb*=mix(vec3(.31,.24,.16),vec3(1.22,1.17,1.12),smoothstep(.23,.78,fossil.r+.35*(fossil.g-.5)));`});
 const bones=mesh(verts,col,faces,mat,3);bones.receiveShadow=bones.castShadow=true;
 mesh(floor,shade,tri,new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide}),4)
}

// Racimos bioluminiscentes de la sala sumergida. Un único lote de geometría
// para todos los pies, láminas y sombreros y otro para la luz dispersa.
/* ───────── setas: brotan en los rincones, las aristas y el techo, y laten juntas como un corazón muy lento ───────── */
const LATIDO=`float latido(float x){float p=fract(x/3.2)*3.2;
 float a=smoothstep(0.,.24,p)*exp(-max(0.,p-.24)*3.8),b=.74*smoothstep(.54,.80,p)*exp(-max(0.,p-.80)*1.9);return clamp(max(a,b),0.,1.);}
`;
function setas(){
 const g=G.setas=new T.Group();scene.add(g);g.visible=false;g.rotation.y=-Math.PI/2; // plantadas para la pared x+ y giradas a la z+
 const u=g.userData={t:G.t,op:{value:0},qu:{value:still?1:0}};
 let sd=711;const az=()=>{sd=sd*16807%2147483647;return sd/2147483647},en=(a,b)=>a+(b-a)*az(),NA=tactil?20:30;
 // ── formas: cada una con su borde ondulado, sus muescas y sus láminas ──
 const PERFIL=[
  [[0,.97],[.10,.96],[.24,.91],[.40,.80],[.56,.63],[.71,.43],[.84,.23],[.94,.07],[1,-.02],[.985,-.055],[.93,-.03],[.80,.09],[.62,.23],[.42,.35],[.22,.42],[.09,.43]],          // campanilla
  [[0,.54],[.13,.535],[.29,.50],[.46,.435],[.62,.345],[.76,.235],[.88,.115],[.965,.01],[1,-.055],[.985,-.092],[.93,-.075],[.78,-.02],[.58,.035],[.38,.065],[.22,.06],[.11,.02]],   // convexa
  [[0,.07],[.10,.075],[.24,.115],[.42,.175],[.60,.205],[.76,.20],[.89,.155],[.97,.09],[1,.045],[.985,.012],[.92,.015],[.76,.02],[.56,0],[.38,-.05],[.24,-.12],[.13,-.21]]];     // vieja, hundida
 function forma(tipo){
  const P=[],Zo=[],I=[],N=NA,f=[en(0,6.3),en(0,6.3),en(0,6.3),en(0,6.3)],k=tipo===3?2:tipo,pr=PERFIL[tipo===3?2:tipo],amp=[.035,.055,.13,.10][tipo],mu=[0,1,2].map(()=>[en(0,6.28),en(.05,.10),en(.03,[.06,.10,.17,.10][tipo])]);
  const abre=tipo===3?1.62:Math.PI,filas=pr.length;
  for(let j=0;j<filas;j++)for(let i=0;i<=N;i++){
   const a=(i/N*2-1)*abre,[r0,y0]=pr[j],e=r0*r0;let r=r0*(1+e*(.07*Math.cos(2*a+f[0])+.05*Math.cos(3*a+f[1])+.022*Math.cos(7*a+f[2])));
   for(const[m,w,h]of mu){let d=Math.abs(a-m+Math.PI);d=Math.min(d,Math.abs(d-6.2832));r-=h*Math.pow(r0,7)*Math.exp(-d*d/(w*w))}
   let y=y0+Math.pow(r0,3)*amp*(.55*Math.sin(2*a+f[1])+.42*Math.sin(4*a+f[3])+.30*Math.sin(9*a+f[0]));
   if(tipo===3){ // repisa: media seta pegada a la pared, más ancha que honda
    const s=Math.sin(a),c=Math.cos(a);y=(j<9?.30*Math.pow(Math.max(0,1-r0*r0),.62)+.02:-.10*(1-r0)-.045)+e*r0*amp*(.6*Math.sin(3*a+f[1])+.4*Math.sin(7*a+f[2]));P.push(r*s*1.12,y,r*(c*.92+.06)-.02)
   }else P.push(r*Math.cos(a),y,r*Math.sin(a));
   Zo.push(j<9?1:2,r0,a);
   if(i<N&&j){const l=j*(N+1)+i;I.push(l-N-1,l-N,l,l,l-N,l+1)}
  }
  if(tipo===3)for(let k=0;k<I.length;k+=3){const q=I[k+1];I[k+1]=I[k+2];I[k+2]=q}
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(P,3));geo.setIndex(I);geo.computeVertexNormals();
  const n=geo.attributes.normal;let arriba=0;for(let i=0;i<=N;i++)arriba+=n.getY(3*(N+1)+i);if(arriba<0){for(let k=0;k<I.length;k+=3){const q=I[k+1];I[k+1]=I[k+2];I[k+2]=q}geo.setIndex(I);geo.computeVertexNormals()}
  const Nn=[...geo.attributes.normal.array];if(tipo!==3)for(let j=0;j<filas;j++){const a=j*(N+1)*3,b=a+N*3;for(let c=0;c<3;c++)Nn[a+c]=Nn[b+c]=(Nn[a+c]+Nn[b+c])/2}
  if(tipo!==3){const M=tactil?7:10,S=8;for(let j=0;j<=S;j++)for(let i=0;i<=M;i++){const a=i/M*6.28318,s=j/S,r=1+.75*Math.exp(-s*8)+.18*Math.sin(s*7+f[0])*(1-s)+.25*ss(.86,1,s);P.push(Math.cos(a)*r,s,Math.sin(a)*r);Nn.push(Math.cos(a),0,Math.sin(a));Zo.push(0,s,a);const b=filas*(N+1)+j*(M+1)+i;if(i<M&&j)I.push(b-M-1,b,b-M,b-M,b,b+1)}}
  const q=new T.InstancedBufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(P,3));q.setAttribute('normal',new T.Float32BufferAttribute(Nn,3));q.setAttribute('zo',new T.Float32BufferAttribute(Zo,3));q.setIndex(I);return{q,tipo,D:[]}
 }
 const F=[0,0,0,1,1,1,2,2,3,3,3].map(forma),por=t=>{const l=F.filter(f=>f.tipo===t);return l[az()*l.length|0]};
 // ── dónde crecen ──
 const C={vino:[[.34,.085,.135],[.60,.40,.40]],rosa:[[.46,.17,.225],[.66,.50,.47]],malva:[[.22,.105,.25],[.48,.38,.50]],verdin:[[.075,.23,.195],[.36,.47,.41]],musgo:[[.17,.22,.115],[.47,.48,.34]],hueso:[[.40,.31,.205],[.62,.55,.43]],ocre:[[.38,.185,.07],[.60,.45,.27]]};
 const manchas=[],V=T.Vector3,Y=new V(0,1,0);
 const tinte=c=>{const[a,b]=C[c],l=en(.74,1.18),q=en(-.03,.03);return[a.map((v,i)=>v*l*(1+(i-1)*q*3)),b.map(v=>v*en(.86,1.06))]};
 function brota(f,p,d0,d1,ref,L,R_,w,col,ret){f.D.push([p.x,p.y,p.z, d0.x,d0.y,d0.z,L, d1.x,d1.y,d1.z,R_, ref.x,ref.y,ref.z,w, ...col[0],az(), ...col[1],ret, en(0,.55)])}
 /* mata(punto, normal de la superficie, tamaño, color, cuántas, qué clase, segunda normal si está en un rincón) */
 function mata(x,y,z,n,h,c,num,clase,n2){
  h*=1.66;num=Math.round(num*1.2);
  const N=new V(...n),N2=n2?new V(...n2):null,B=new V(x,y,z),ret=Math.hypot(x-.2,y-1.2,z)*.085,E1=new V().crossVectors(N,Math.abs(N.y)>.9?new V(1,0,0):Y).normalize(),E2=new V().crossVectors(N,E1),suelo=N.y>.9,techo=N.y<-.9;
  if(tactil)num=Math.ceil(num*.62);
  const col0=tinte(c);
  for(let i=0;i<num;i++){
   const k=i/Math.max(1,num-1),a=i*2.399+en(-.5,.5),r=h*(i?.22+.95*Math.sqrt(k):0)*en(.8,1.2),e=h*(i?mix(.80,.26,Math.pow(k,.7))*en(.72,1.2):1),p=B.clone().addScaledVector(E1,Math.cos(a)*r).addScaledVector(E2,Math.sin(a)*r);
   if(N2){const d=p.clone().sub(B).dot(N2);if(d<.012)p.addScaledVector(N2,-d+.012+Math.abs(d)*.55)}
   p.x=clamp(p.x,-1.694,1.694);p.z=clamp(p.z,-1.694,1.694);p.y=clamp(p.y,.001,2.797);
   const fuera=p.clone().sub(B);fuera.addScaledVector(N,-fuera.dot(N));const fl=fuera.length();if(fl>1e-4)fuera.divideScalar(fl);
   const col=az()<.80?col0.map(q=>q.map(v=>v*en(.88,1.12))):tinte(c),lib=N2?N2.clone().multiplyScalar(.55):new V();
   if(clase==='repisa'){ // escalones que trepan por la pared
    const f=por(3),up=Y.clone().addScaledVector(N,en(-.10,.28)).addScaledVector(E1,en(-.22,.22)).normalize();brota(f,p,N,up,N.clone().addScaledVector(E1,en(-.5,.5)).normalize(),.004,e*en(.62,1.0),.004,col,ret);continue}
   const t=clase==='campana'?(az()<.86?0:1):clase==='vieja'?(az()<.6?2:1):(az()<.68?1:az()<.5?2:0),f=por(t),alto=[2.35,1.45,1.25][t]*en(.8,1.25),R_=e*[.30,.46,.56][t]*en(.86,1.16),L=e*alto*.62;
   let d0,d1;
   if(suelo){d0=N.clone().addScaledVector(fuera,en(.25,.75)).addScaledVector(lib,en(.4,1));d1=N.clone().addScaledVector(fuera,en(.0,.34)*(k+.2)).addScaledVector(lib,en(.1,.45))}
   else if(techo){d0=N.clone().addScaledVector(fuera,en(.2,.7)).addScaledVector(lib,.7);d1=N.clone().multiplyScalar(en(.35,1.)).addScaledVector(fuera,en(.45,1.0)).addScaledVector(lib,en(.3,.9))}      // cuelgan y se tuercen hacia fuera
   else{d0=N.clone().multiplyScalar(1.1).addScaledVector(fuera,en(0,.4)).addScaledVector(lib,.4);d1=Y.clone().addScaledVector(N,en(.30,.85)).addScaledVector(E1,en(-.3,.3)).addScaledVector(lib,.3)}      // salen de la pared y suben
   d0.normalize();d1.normalize();const ref=new V(az()-.5,az()-.5,az()-.5).normalize();brota(f,p,d0,d1,ref,L,R_,e*[.030,.062,.066][t]*en(.8,1.2),col,ret)
  }
  const M=(q,n)=>manchas.push([q.x+n.x*.004,q.y+n.y*.004,q.z+n.z*.004,...n,h*en(2.3,3.1),az(),...col0[0].map((v,i)=>mix(v,col0[1][i],.35)),ret]);M(B,N);if(N2){const q=B.clone();for(const a of'xyz')if(Math.abs(N2[a])>.5)q[a]=-N2[a]*(a==='y'?1.4:1.7)+(a==='y'?1.4:0);M(q,N2)}
 }
 const S=[0,1,0],TE=[0,-1,0],PX=[-1,0,0],PZ=[0,0,1],NX=[1,0,0],NZ=[0,0,-1],q=1.66,b=1.698;
 // x, y, z, superficie, tamaño, color, cuántas, clase, segunda superficie
 // rincón izquierdo: del suelo al techo
 [[1.60,0,-1.59,S,.185,'vino',9,'',PX],[1.30,0,-1.63,S,.105,'hueso',7,'campana',PZ],[1.64,0,-1.16,S,.100,'verdin',7,'campana',PX],[b,.50,-1.62,PX,.135,'hueso',6,'repisa',PZ],[1.58,.86,-b,PZ,.10,'vino',5,'repisa',PX],[b,1.33,-1.64,PX,.085,'malva',6,'campana',PZ],[1.62,1.86,-b,PZ,.095,'verdin',5,'repisa',PX],[b,2.30,-1.60,PX,.10,'ocre',5,'repisa',PZ],
 [1.57,2.8,-1.57,TE,.165,'vino',10,'',PX],[1.10,2.8,-1.64,TE,.10,'malva',7,'campana',PZ],
 // arista del techo
 [1.65,2.8,-.92,TE,.105,'verdin',7,'campana',PX],[1.66,2.8,-.18,TE,.075,'hueso',6,'campana',PX],[1.63,2.8,.55,TE,.125,'rosa',8,'',PX],[1.05,2.8,-.35,TE,.075,'vino',6,'campana'],
 // rincón derecho
 [1.57,2.8,1.57,TE,.155,'malva',9,'',PX],[b,2.12,1.62,PX,.11,'vino',5,'repisa',NZ],[1.63,1.52,b,NZ,.085,'hueso',5,'repisa',PX],[b,.98,1.63,PX,.080,'verdin',6,'campana',NZ],[b,.42,1.60,PX,.115,'ocre',5,'repisa',NZ],[1.58,0,1.58,S,.165,'verdin',9,'',PX],
 // arista del suelo y grietas de la pared
 [1.65,0,-.50,S,.070,'rosa',6,'campana',PX],[1.63,0,.10,S,.110,'malva',7,'',PX],[1.65,0,.80,S,.080,'vino',7,'campana',PX],[1.22,0,-.62,S,.055,'hueso',5,'campana'],[1.18,0,.62,S,.065,'rosa',5,'campana'],[b,1.02,-.78,PX,.050,'rosa',4,'campana'],[b,1.93,.33,PX,.055,'verdin',4,'campana'],[b,.66,.42,PX,.052,'hueso',4,'repisa'],[b,2.36,-.62,PX,.050,'rosa',4,'campana'],[b,1.44,1.02,PX,.046,'malva',4,'campana'],[b,.30,-.20,PX,.050,'verdin',4,'repisa'],[1.36,0,-1.12,S,.050,'rosa',4,'campana'],[1.40,2.8,.12,TE,.055,'verdin',4,'campana'],
 // pared de la puerta
 [.98,0,1.63,S,.085,'vino',6,'campana',NZ],[.52,0,1.64,S,.070,'hueso',6,'campana',NZ],[.86,2.8,1.63,TE,.10,'verdin',7,'campana',NZ],[.20,2.8,1.64,TE,.075,'rosa',6,'campana',NZ],[.92,1.22,b,NZ,.060,'malva',4,'repisa'],[-.62,0,1.63,S,.090,'verdin',6,'',NZ],[-.80,2.8,1.62,TE,.105,'vino',7,'',NZ],
 // y a su espalda, por si se da la vuelta
 [-1.58,0,1.58,S,.145,'vino',8,'',NX],[-1.58,2.8,1.58,TE,.14,'verdin',8,'',NX],[-b,1.25,1.62,NX,.09,'hueso',5,'repisa',NZ],[-1.60,0,-1.58,S,.155,'malva',8,'',NX],[-1.58,2.8,-1.58,TE,.15,'rosa',8,'',NX],[-b,.80,-1.62,NX,.10,'vino',5,'repisa',PZ],[-1.64,0,.35,S,.080,'hueso',6,'campana',NX],[-1.64,2.8,-.30,TE,.085,'vino',6,'campana',NX],
 [-.35,0,-1.63,S,.085,'verdin',6,'campana',PZ],[.55,0,-1.64,S,.075,'rosa',6,'campana',PZ],[.35,2.8,-1.63,TE,.095,'hueso',7,'campana',PZ],[-.70,2.8,-1.64,TE,.080,'vino',6,'campana',PZ],[-.95,1.70,-b,PZ,.055,'verdin',4,'campana']].forEach(m=>mata(...m));
 // ── materia: carne translúcida, cutícula húmeda, láminas ──
 const fh=`varying vec4 vZ;varying vec3 vA,vB;varying vec2 vF;
`,mat=()=>{const m=sea(new T.MeshStandardMaterial({color:0xffffff,roughness:.5,envMapIntensity:.9}),null,{k:'seta',u,fh,
 fc:`float zo=vZ.x,rr=vZ.y,an=vZ.z,la=vF.x,alt=0.;
 vec3 fi=texture2D(fields,vec2(an*.31+vZ.w*7.,rr*.55+vZ.w*3.1)).rgb,fg=texture2D(fields,op3.xz*.43+vZ.w*5.).rgb,ca;
 float lej=1.-smoothstep(.0012,.0052,length(fwidth(wp3)));
 if(zo>1.5){float l1=pow(abs(cos(an*21.)),.55),l2=pow(abs(cos(an*42.)),.55),l=mix(l1,l2,smoothstep(.50,.60,rr));l=mix(.72,l,lej);
  ca=vB*mix(.22,1.02,l)*(.62+.46*smoothstep(.1,.9,rr))*(.80+.38*fi.r);alt=l*.0011;}
 else if(zo>.5){float es=pow(.5+.5*cos(an*34.),2.)*smoothstep(.50,.96,rr)*lej;
  ca=mix(vA*.46,vA,smoothstep(.02,.52,rr));ca=mix(ca,mix(vA,vB,.62),smoothstep(.70,1.,rr)*.72);ca*=.60+.74*fi.r;ca*=1.-.30*es;
  ca=mix(ca,vB*.92,smoothstep(.58,.78,fg.g)*smoothstep(.95,.35,rr)*.30);ca*=1.-.42*smoothstep(.52,.80,1.-fg.b);alt=fi.g*.0007-es*.0006+fg.r*.0009;}
 else{float hb=cos(an*9.+fi.r*4.);ca=mix(vB,vA,.22)*(.50+.42*fi.g+.10*hb*lej);ca=mix(ca*vec3(.42,.36,.32),ca,smoothstep(.0,.30,rr));ca*=1.-.40*smoothstep(.80,1.,rr);alt=hb*.0003+fi.g*.0005;}
 // entre latido y latido se apagan; con cada latido les sube el color
 float lu=dot(ca,vec3(.30,.55,.15));ca=mix(vec3(lu)*vec3(.90,.95,.98)*.62,ca*1.16,.26+.74*la);diffuseColor.rgb=ca;`,
 fr:'roughnessFactor=zo>1.5?.82:zo>.5?mix(.30,.56,fi.g):.74;',
 fn:'normal=relief(normal,-vViewPosition,alt);',
 fe:`{float fino=zo>1.5?.95:zo>.5?mix(.22,.80,smoothstep(.15,1.,rr)):.34;float bo=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.2);
 
 vec3 nW=inverseTransformDirection(normal,viewMatrix),lz=normalize(vec3(.35,1.75,-.25)-wp3);float df=max(0.,dot(nW,lz))*.75+.25*max(0.,dot(normal,normalize(vViewPosition)));
 totalEmissiveRadiance+=ca*vF.y*((E0+E1*la)*(fino+.55*bo)+vec3(.80,.95,1.)*df*.80);}`.replace('E0','.34').replace('E1','1.38')});
 m.userData.vs=s=>`attribute vec3 zo,aP;attribute vec4 a0,a1,aR,aA,aB;attribute float aG;varying vec4 vZ;varying vec3 vA,vB;varying vec2 vF;uniform float op,qu;\n${LATIDO}
 mat3 marco(vec3 t,vec3 r){vec3 x=normalize(cross(t,r)+vec3(1e-5,0.,0.));return mat3(x,t,cross(x,t));}\n`+s.vertexShader.replace('#include <beginnormal_vertex>',`
 vec3 d0=a0.xyz,d1=a1.xyz;float crece=smoothstep(aG,aG+.45,op),cl=qu>.5?.55:latido(uTs-aB.w-(zo.x<.5?0.:.06+zo.y*.16)),so=qu>.5?0.:latido(uTs-aB.w-.05);
 float L=a0.w*crece*(1.+.018*so),RR=a1.w*crece*(1.+(zo.x>.5?.075:.0)*so),WW=aR.w*crece*(1.+.10*so);
 vec3 objectNormal,pos;
 if(zo.x<.5){float s=position.y;vec3 tt=normalize(mix(d0,d1,s));mat3 M=marco(tt,aR.xyz);pos=aP+L*(d0*(s-s*s*.5)+d1*(s*s*.5))+M*vec3(position.x*WW,0.,position.z*WW);objectNormal=M*vec3(normal.x,0.,normal.z);}
 else{mat3 M=marco(d1,aR.xyz);pos=aP+L*(d0*.5+d1*.5)+M*(position*RR*vec3(1.,1.-.10*so,1.));objectNormal=normalize(M*(normal/vec3(1.,1.-.10*so,1.)));}
 vZ=vec4(zo,aA.w);vA=aA.xyz;vB=aB.xyz;vF=vec2(cl,crece);`).replace('#include <begin_vertex>','vec3 transformed=pos;').replace('void main() {','uniform float uTs;void main() {');return m};
 u.uTs=G.t;const m=mat();
 for(const f of F){const n=f.D.length;if(!n)continue;const col=(k,a,w)=>f.q.setAttribute(k,new T.InstancedBufferAttribute(new Float32Array(f.D.flatMap(d=>d.slice(a,a+w))),w));
  col('aP',0,3);col('a0',3,4);col('a1',7,4);col('aR',11,4);col('aA',15,4);col('aB',19,4);col('aG',23,1);f.q.instanceCount=n;const o=new T.Mesh(f.q,m);o.frustumCulled=false;o.receiveShadow=true;g.add(o)}
 // ── micelio y sombra donde agarran ──
 {const p=[],uv=[],c=[],e=[],ix=[];manchas.forEach(([x,y,z,nx,ny,nz,r,s,cr,cg,cb,ret],i)=>{const n=new V(nx,ny,nz),a=new V().crossVectors(n,Math.abs(ny)>.9?new V(1,0,0):Y).normalize(),b=new V().crossVectors(n,a);for(const[k,l]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const w=new V(x,y,z).addScaledVector(a,k*r).addScaledVector(b,l*r);p.push(w.x,w.y,w.z);uv.push(k,l);c.push(cr,cg,cb,ret);e.push(s,r)}const o=i*4;ix.push(o,o+1,o+2,o,o+2,o+3)});
  const b=new T.BufferGeometry();b.setAttribute('position',new T.Float32BufferAttribute(p,3));b.setAttribute('uv',new T.Float32BufferAttribute(uv,2));b.setAttribute('co',new T.Float32BufferAttribute(c,4));b.setAttribute('se',new T.Float32BufferAttribute(e,2));b.setIndex(ix);
  const o=new T.Mesh(b,new T.ShaderMaterial({uniforms:u,side:T.DoubleSide,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,
   vertexShader:'attribute vec4 co;attribute vec2 se;varying vec4 k;varying vec2 v,s;varying vec3 w;void main(){v=uv;k=co;s=se;w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`uniform float t,op,qu;varying vec4 k;varying vec2 v,s;varying vec3 w;${NOISE}${LATIDO}
   void main(){if(abs(w.x)>1.705||abs(w.z)>1.705||w.y<-.001||w.y>2.803)discard;vec2 p=v*s.y*30.+s.x*50.;float r=length(v)*(1.+.55*(ns(p*.35)-.5));if(r>1.)discard;
    vec2 q=p+2.2*vec2(ns(p*.55+7.),ns(p*.55+31.));float a=1.-abs(2.*ns(q*.62)-1.),b=1.-abs(2.*ns(q*1.55+9.)-1.),h=pow(a,9.)*.85+pow(b,11.)*.5;
    float la=qu>.5?.55:latido(t-k.w-.10-r*.55),fa=smoothstep(1.,.12,r);
    vec3 c=mix(vec3(dot(k.rgb,vec3(.33))),k.rgb,.35+.65*la)*(h*fa*(.11+.24*la)+exp(-r*r*5.)*(.018+.080*la));
    gl_FragColor=vec4(c*op,op*(.62*exp(-r*r*7.)+.22*h*fa));}`}));o.renderOrder=1;o.frustumCulled=false;g.add(o)}
}

const MM=window.__M=[],mk=k=>MM.push([k,Math.round(performance.now())]);async function resto(){mk('resto');await Promise.all([figura('hueso').then(()=>mk('hueso')),cadenas().then(()=>mk('cadenas')),peces().then(()=>mk('peces'))]);mk('t0');tortuga();mk('tortuga');osario();mk('osario');setas();mk('setas');medusa(.151,.29,1.452,.527,.2,1);medusa(.09,-.558,1.803,1.15,.6,1);medusa(.078,1.015,1.207,.85,.85,1)}
let W=1,Hh=1,pr=Math.min(devicePixelRatio||1,tactil?1.2:1.5);const prMin=tactil?.7:.82;
const size=()=>{W=innerWidth;Hh=innerHeight;if(!ren)return;ren.setPixelRatio(pr);ren.setSize(W,Hh,false);post.size(Math.round(W*pr),Math.round(Hh*pr));post.u.as.value=W/Hh;if(AIR)AIR.u.h.value=Hh*pr};
const isMob=()=>W/Hh<=1||(W<=760&&Hh>510);
/* La primera vez que algo se ve, la tarjeta gráfica tiene que prepararlo, y eso paraba la imagen en mitad del primer viaje a cada página.
   Aquí se dibuja todo lo que aún no ha salido, a escondidas y a ratos cortos, mientras no hay ningún viaje. */
let preparando=false;
// lo que se carga después de la primera imagen espera en otra capa hasta que la tarjeta ha compilado lo suyo por detrás
async function llegar(){
 const ya=new Set(),mete=scene.add,nuevo=o=>{if(!ya.has(o)&&!o.isLight)o.layers.set(6)};scene.traverse(o=>ya.add(o));
 scene.add=function(...o){for(const q of o)q.traverse(nuevo);return mete.apply(this,o)};
 try{await resto()}finally{scene.add=mete;scene.traverse(nuevo);mk('compila');const pc=ren.compileAsync(scene,cam).catch(()=>0);mk('compila sinc');await pc;mk('compilado');scene.traverse(o=>{if(!ya.has(o)&&!o.isLight)o.layers.set(0)})}
}
async function preparar(){
 const c=cam.clone(),L=[],oculto=o=>{while(o&&o.visible)o=o.parent;return!!o},campo=new T.Frustum().setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));c.layers.set(5);
 scene.traverse(o=>{if(o.isLight)o.layers.enable(5);else if((o.isMesh||o.isPoints||o.isLine)&&(oculto(o)||o.frustumCulled&&!campo.intersectsObject(o)))L.push(o)});
 preparando=true;mk('prepara '+L.length);
 for(let i=0;i<L.length;){
  await new Promise(requestAnimationFrame);if(trip||document.hidden)continue;
  const fin=performance.now()+6,rt=post.rt,vp=rt.viewport.clone();rt.viewport.set(0,0,2,2);
  do{const o=L[i++],fc=o.frustumCulled,ap=[];for(let q=o;q;q=q.parent)if(!q.visible){ap.push(q);q.visible=true}
   o.layers.enable(5);o.frustumCulled=false;ren.shadowMap.needsUpdate=true;ren.setRenderTarget(rt);ren.clear();ren.render(scene,c);
   o.layers.disable(5);o.frustumCulled=fc;for(const q of ap)q.visible=false}while(i<L.length&&performance.now()<fin);
  rt.viewport.copy(vp);ren.shadowMap.needsUpdate=true
 }
 preparando=false;mk('preparado')
}

/* ───────── viajes por la historia ───────── */
let clean=false;let cur='inicio',pos=1,trip=null,lo=1,dentro=false,entra=0,destino=null;
const view={x:1.38,y:1.45,z:1.38,yaw:.785,pitch:-.03,v:70,sx:0,sy:0};let uy=0,up=0,wx=0,wz=0,mx=0,my=0,lx=0,ly=0,drag=null,keys={},filt=null,playing=false,rueda=0,enc=false;
const base=k=>{const s=SC[k],[x,y,z]=s.c,mb=isMob(),o={x,y,z,yaw:Math.atan2(x-s.m[0],z-s.m[2]),pitch:Math.atan2(s.m[1]-y,Math.hypot(s.m[0]-x,z-s.m[2])),v:s.v,sx:0,sy:0};
 if(clean){o.v=mb?73:s.v;return o}
 if(mb){o.v=k==='inicio'?77:Math.min(103,s.v+36);if(k==='videoclips'||k==='genesis')o.v=107;if(k!=='inicio')o.sy=k==='lavey'?.49:.435;else o.sy=-.035}else{if(k!=='inicio')o.sx=-.46;if(W/Hh<1.5)o.v+=6}return o};
const sel=k=>document.querySelectorAll('#nav button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));
function go(k){if(!Object.prototype.hasOwnProperty.call(SC,k)||k===cur&&!trip)return;if(!dentro){destino=k;return}if(clean)cinema(false)
 const startLift=orbit.offset;rueda=0;resetTrack();const sen=turno(k)-turno(cur),de=trip&&trip.de?[...trip.de,cur]:[cur];cur=k;close();sel(k);$('#pista').classList.remove('on');const h=k==='inicio'?'':'#'+(k==='videoclips'?'videos':k);if(location.hash!==h)try{history.replaceState(null,'',h||location.pathname)}catch{}
 B.classList.toggle('in',k!=='inicio');if(!ready){B.classList.toggle('claro',k==='lavey');show();return}
 const n=Math.abs(SC[k].p-pos);uy=((uy+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;trip={k,sen,de,a:pos,b:SC[k].p,t:0,D:still?.6:Math.max(1+.38*Math.abs(giro(view.yaw,base(k).yaw,sen)),n<.05?1:clamp(1+n*.25,1.25,2)+(Math.min(pos,SC[k].p)<.5?(n<1.05?2.25:.7):0)+(n>.2&&pos>2.8&&SC[k].p>2.8?.54:0)),v0:{...view,y:view.y+startLift},uy,up,wx,wz,lo};
 if(filt&&playing&&n>.3){const q=filt.frequency,n0=filt.context.currentTime;q.cancelScheduledValues(n0);q.setValueAtTime(Math.min(q.value,18000),n0);q.exponentialRampToValueAtTime(700,n0+.4);q.setValueAtTime(700,n0+trip.D*.6);q.exponentialRampToValueAtTime(18000,n0+trip.D+.5)}}
const cls=()=>ORDER.forEach(k=>B.classList.toggle(k,k===cur));
function espera(form){
 const input=form.elements.email,domain=form.querySelector('.dominio'),button=form.querySelector('.apuntar'),message=form.querySelector('#respuesta');
 function update(){
  domain.hidden=input.value.includes('@');
  message.replaceChildren();input.removeAttribute('aria-invalid');
 }
 input.addEventListener('input',update);
 domain.onclick=()=>{input.value=input.value.trim()+'@';update();input.focus()};
 form.onsubmit=async e=>{
  e.preventDefault();if(button.disabled)return;
  const raw=input.value.trim(),email=raw.includes('@')?raw:raw+'@gmail.com';
  if(email.length>254||email.split('@')[0].length>64||!/^([a-z0-9_%+'-]+\.)*[a-z0-9_%+'-]+@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i.test(email)){
    message.textContent='Revisa tu email e inténtalo de nuevo.';input.setAttribute('aria-invalid','true');input.focus();return
  }
  const porCorreo=()=>{
    const link=document.createElement('a');
    link.href='mailto:'+MAIL+'?subject='+encodeURIComponent('Lista de espera · LaVey LV')+'&body='+encodeURIComponent('Quiero apuntarme a la lista de espera del merch de LaVey LV con el correo '+email+'.');
    link.textContent='Abrir correo';message.replaceChildren('Para completar el alta, envía la solicitud a '+MAIL+'. ',link);
  };
  if(!/^https?:$/.test(location.protocol))return porCorreo();
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),8500);
  input.readOnly=true;button.disabled=domain.disabled=true;button.textContent='Enviando…';message.replaceChildren();
  try{
   const r=await fetch('/api/espera',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email}),signal:controller.signal,redirect:'error'});
   if(r.status===429){message.textContent='Espera un minuto y vuelve a intentarlo.';return}
   if(r.status===400){message.textContent='Revisa tu email e inténtalo de nuevo.';return}
   if(!r.ok||!(await r.json()).ok)throw Error('Sin alta');
   form.querySelector('.alta').hidden=true;form.querySelector('label').textContent='Ya estás en la lista';
   message.textContent='Te avisaremos en '+email+' cuando salga la primera prenda.';
  }catch{porCorreo()}finally{clearTimeout(timer);input.readOnly=false;button.disabled=domain.disabled=false;button.textContent='Apuntarme'}
 };
 update();
}
function show(){cls();if(cur==='inicio'||clean)return;const p=$('#p');p.innerHTML='<div>'+PANEL[cur]()+'</div>';p.setAttribute('aria-label',SC[cur].nav);if(cur==='merch'&&!MERCH.length)espera(p.querySelector('#espera'));p.scrollTop=0;p.inert=false;p.offsetWidth;B.classList.add('open');p.focus({preventScroll:true});if(p.querySelector('[data-v]'))probe()}
function close(){$('#p').inert=true;B.classList.remove('open');B.classList.remove(...ORDER)}
const ez=s=>s<.5?2*s*s:1-Math.pow(-2*s+2,2)/2,ez3=s=>s<.5?4*s*s*s:1-Math.pow(-2*s+2,3)/2;
let claro=false,girado=0,LEV=null;
let _ce=null,_cv=null,_cq=null;
/* Torso fixed at the pelvis. A slight thoracic twist only at end range. */
const RAD=Math.PI/180,ang=a=>Math.atan2(Math.sin(a),Math.cos(a));
const SIG={y:0,x:0,b:0,z:0,side:0,lunge:0,px:0,py:0};
const orbit={on:false,a:0,r:1,dy:0,turn:0,rise:0,aid:0,offset:0};
const hasFigure=()=>cur==='inicio'||cur==='lavey'||cur==='genesis'||cur==='videoclips';
function resetTrack(){orbit.on=false;orbit.turn=orbit.rise=orbit.dy=orbit.aid=orbit.offset=0;SIG.px=SIG.py=0}
function sigue(dt,t,dx,dy,dz,hr){
 const drive=rate=>1-Math.exp(-Math.min(.12,dt)*rate);
 const watch=dentro&&pos<3.62,skull=ss(1.38,1.86,pos);
 const focus=watch&&!trip&&!tactil&&enc&&!drag;
 SIG.px+=((focus?mx:0)-SIG.px)*drive(8);
 SIG.py+=((focus?my:0)-SIG.py)*drive(8);
 // Integrate only the short arc, including when atan2 changes sign at the back.
 const aim=watch?Math.atan2(dx,dz)-hr+SIG.px*.21:0;
 SIG.y+=ang(aim-SIG.y)*drive(15);
 SIG.b=0;SIG.lunge=0;
 const pitch=watch?clamp(Math.atan2(-dy,Math.max(.3,Math.hypot(dx,dz)))+SIG.py*.16,-.52,.57):0;
 SIG.x+=(pitch-SIG.x)*drive(9);
 const roll=still?0:-.073-.079*skull+.036*Math.sin(t*.64)-.051*(1-Math.cos(aim));
 SIG.z+=(roll-SIG.z)*drive(10);
}
/* La habitación es una vuelta de 360°: avanzar una página es girar a la derecha (el ángulo baja) y retroceder, a la izquierda.
   Si por ese lado hubiera que dar casi la vuelta entera, se ataja por el otro. */
const turno=k=>Math.max(0,ORDER.indexOf(k)),pagina=h=>h==='videos'?'videoclips':h;
function giro(de,a,sen){const d=ang(a-de),q=sen>0&&d>0?d-2*Math.PI:sen<0&&d<0?d+2*Math.PI:d;return Math.abs(q)<3.8?q:d}
// la cámara no cruza la celda en línea recta: rodea el centro, con el mismo giro que la mirada
function rodea(o,A,Bb,dy,e){
 const f=ss(.55,1.05,Math.abs(dy));if(f<=0)return;
 const a=Math.atan2(A.x,A.z);let d=ang(Math.atan2(Bb.x,Bb.z)-a);d+=Math.round((dy-d)/(2*Math.PI))*2*Math.PI;
 const r=mix(Math.hypot(A.x,A.z),Math.hypot(Bb.x,Bb.z),e);o.x=mix(o.x,Math.sin(a+d*e)*r,f);o.z=mix(o.z,Math.cos(a+d*e)*r,f)
}
function tick(dt,t){G.t.value=still?3:t;const V=['x','y','z','yaw','pitch','v','sx','sy'];
 if(trip){const P=trip;P.t+=dt;const s=clamp(P.t/P.D,0,1),g=base(P.k),e=ez3(s);const dy=giro(P.v0.yaw,g.yaw,P.sen);for(const q of V)view[q]=q==='yaw'?P.v0.yaw+dy*e:mix(P.v0[q],g[q],e);
  rodea(view,P.v0,g,dy,e);const lejos=Math.sin(Math.PI*e)*(Math.abs(P.b-P.a)>.3?1:0);view.v+=lejos*7;view.sx*=1-lejos*.55;const e1=1-ez(clamp(s*2.2,0,1));uy=P.uy*e1;up=P.up*e1;wx=P.wx*e1;wz=P.wz*e1;pos=mix(P.a,P.b,ez(clamp((s-.04)/.92,0,1)));lo=mix(P.lo,P.k==='inicio'?1:0,P.k==='inicio'?ss(.6,1,s):ss(0,.25,s));
  if(!P.o&&s>.6&&(P.k!=='lavey'||pos<.5||s>.8)){P.o=1;show()} // la página clara espera a que la sala se quede blanca
  if(s>=1){pos=P.b;trip=null}}
 else{const g=base(cur);if(!dentro){g.x=1.40;g.z=1.40;g.y=1.45;g.v+=4}const k=1-Math.exp(-dt*(entra>0?1.5:6));entra-=dt;for(const q of V)view[q]+=(q==='yaw'?ang(g.yaw-view.yaw):g[q]-view[q])*k;
  const actor=hasFigure(),libre=dentro&&(cur==='inicio'||clean),am=tactil||orbit.on?0:actor?(libre?.103:.047):dentro?(libre?.8:.26):.10,ap=tactil||orbit.on?0:actor?(libre?.065:.034):libre?.55:.14,kk=1-Math.exp(-dt*5);if(!drag){lx+=(mx*am-lx)*kk;ly+=(my*ap-ly)*kk;if(!actor&&libre&&!still&&enc){const e=Math.max(0,Math.abs(mx)-.6)/.4;uy-=Math.sign(mx)*e*e*1.7*dt}}
  const f=(keys.w||keys.arrowup?1:0)-(keys.s||keys.arrowdown?1:0)+rueda,
    s=(keys.d?1:0)-(keys.a?1:0),gi=(keys.arrowleft?1:0)-(keys.arrowright?1:0);
  rueda*=Math.exp(-dt*7);if(Math.abs(rueda)<.002)rueda=0;
  if(dentro&&hasFigure()){
   orbit.turn+=(gi*1.65+s*1.24)*dt;
   if(f||Math.abs(orbit.turn)+Math.abs(orbit.rise)>1e-7)orbit.on=true;
   orbit.aid-=f*.95*dt;
  }else{
   uy+=gi*1.5*dt;
   if(dentro&&(f||s)){const y=view.yaw+uy-lx,q=.95*dt;wx+=(-Math.sin(y)*f+Math.cos(y)*s)*q;wz+=(-Math.cos(y)*f-Math.sin(y)*s)*q}
  }
  if(!dentro)uy=still?0:Math.sin(t*.25)*.04}
 // ── dónde está él ──
 const fr=ss(2.15,2.95,pos),uu=pos>=1?1:pos<=0?0:pos<.5?Math.sqrt(pos/2):1-Math.sqrt((1-pos)/2), // de 0 a 1, a ritmo constante mientras dura el viaje
   calma=ss(.72,1,uu),fl=ss(0,.9,uu);
 // ya flotando, el agua le mece un poco las piernas
 if(pos<1.83||!LEV||LEV.u<1)LEV=(HOM.flota.levita||=levitacion(HOM.flota))(uu,still?0:calma*.050*Math.sin(t*.83+.6),still?0:calma*.060*Math.sin(t*.83-.5));
 const hx=mix(-.6+LEV.av*Math.SQRT1_2,0,fr),hz=mix(-.6+LEV.av*Math.SQRT1_2,-.52,fr),hy=mix(.045,.20,fl),hr=mix(Math.PI/4,0,fr);
 if(trip?.back){
  const q=ez(clamp(trip.t/trip.D,0,1)),r=mix(trip.rad,Math.hypot(view.x-hx,view.z-hz),q);
  uy=ang(trip.off-hr)*(1-q);up=trip.up*(1-q);
  const sn=Math.sin(hr+uy),cs=Math.cos(hr+uy);
  const d=Math.min(r,(1.465-Math.sign(sn)*hx)/Math.max(.001,Math.abs(sn)),(1.465-Math.sign(cs)*hz)/Math.max(.001,Math.abs(cs)));
  wx=hx+d*sn-view.x;wz=hz+d*cs-view.z;
 }
 const eyeY=LEV.y+.749+.064*ss(1.3,1.9,pos);
 // Orbit inside the cell. The wall can restrict radius without losing the requested zoom.
 if(orbit.on&&!trip&&hasFigure()){
   if(!orbit.seeded){
    orbit.a=Math.atan2(view.x+wx-hx,view.z+wz-hz);
    orbit.r=Math.hypot(view.x+wx-hx,view.z+wz-hz);
    orbit.seeded=true;orbit.reveal=0;
   }
   const speed=still?1:1-Math.exp(-dt*22);
   orbit.reveal+= (1-orbit.reveal)*speed;
   orbit.a=ang(orbit.a+orbit.turn*speed);orbit.turn*=1-speed;
   orbit.dy=clamp(orbit.dy+orbit.rise*speed,-.69,cur==='videoclips'?2.92:1.12);orbit.rise*=1-speed;
   const sn=Math.sin(orbit.a),cs=Math.cos(orbit.a);
   const wall=(center,d)=>(1.465-Math.sign(d)*center)/Math.max(1e-5,Math.abs(d));
   const maxr=Math.min(wall(hx,sn),wall(hz,cs));
   const dmin=pos<.5?.60:.43;
   if(orbit.aid<0)orbit.r=Math.min(orbit.r,maxr);
   if(orbit.aid>0)orbit.r=Math.min(orbit.r,maxr+.001);
   orbit.r=clamp(orbit.r+orbit.aid,dmin,2.65);orbit.aid=0;
   const r=Math.min(maxr,orbit.r);
   wx=hx+r*sn-view.x;wz=hz+r*cs-view.z;
   const tight=1-ss(dmin,1.74,r),free=clean||cur==='inicio';
   const raise=(free?.998:.96)*tight;
   const target=SC[cur].m[1]+(eyeY-SC[cur].m[1]-.046)*raise;
   const elevate=clamp(view.y+orbit.dy+raise*(eyeY-view.y)*.82,.34,2.5);
   orbit.offset=(elevate-view.y)*orbit.reveal;
   const top=eyeY+(pos<.5?.203:.212);
   const room=Math.max(.28,1-view.sy-(free?.18:.14));
   const safe=Math.atan2(top-view.y-orbit.offset,Math.max(.28,r-.04))-Math.atan(room*Math.tan(view.v*RAD*.5));
   const lookDown=cur==='videoclips'?ss(.96,2.76,orbit.dy):0;
   const tilt=mix(Math.max(safe,Math.atan2(target-view.y-orbit.offset,r)),Math.atan2(.02-view.y-orbit.offset,r),lookDown);
   uy=ang(orbit.a-view.yaw);up=mix(0,tilt-view.pitch,orbit.reveal);
 }else{orbit.seeded=false;orbit.offset=0}
 let X=view.x+wx,Z=view.z+wz;if(!trip||trip?.back){if(pos<3.4){const dx=X-hx,dz=Z-hz,r=Math.hypot(dx,dz)||1,m=pos<.5?.60:.43;if(r<m){X=hx+dx/r*m;Z=hz+dz/r*m}}X=clamp(X,-1.46,1.46);Z=clamp(Z,-1.46,1.46);wx=X-view.x;wz=Z-view.z}
 // mientras lo suben, la cámara levanta la vista lo justo para no cortarle la cabeza
 let alza=0;if(trip&&!trip.back&&hasFigure()&&uu>0&&uu<1){const n=Math.atan2(eyeY+.195-view.y,Math.max(.3,Math.hypot(X-hx,Z-hz)))-Math.atan(Math.max(.28,.92-view.sy)*Math.tan(view.v*RAD*.5))-view.pitch;alza=.5*(n+Math.sqrt(n*n+.002))*ss(.04,.22,uu)*(1-ss(.84,1,uu))}
 sigue(dt,t,X-hx,view.y+orbit.offset-eyeY,Z-hz,hr);
 const bo=still||pos<.5?0:Math.sin(t*.8)*.012;cam.position.set(X,view.y+bo+orbit.offset,Z);cam.rotation.order='YXZ';cam.rotation.set(clamp(view.pitch+up+alza-ly,-1.4,1.4),view.yaw+uy-lx,still||pos<.5?0:Math.sin(t*.5)*.007);cam.fov=view.v;cam.aspect=W/Hh;cam.updateProjectionMatrix();cam.projectionMatrix.elements[8]=-view.sx;cam.projectionMatrix.elements[9]=-view.sy;cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();cam.updateMatrixWorld();
 // ── ambiente ──
 const niv=pos<=1.5?mix(-.75,3.75,ss(.15,.80,pos)):mix(3.75,-.75,ss(4.10,4.66,pos)),ag=clamp((niv+.2)/3.2,0,1),dk=ss(2.15,2.95,pos),fu=ss(4.45,4.95,pos),bajo=cam.position.y<niv?1:0;G.nivel.value=niv;G.bone.value=ss(1.35,1.96,pos);G.logo.value=W/Hh<1.33||W<761?0:lo;G.moho.value=mix(.02,1,ss(.30,.96,pos));
 const v3=(o,a,b,k)=>o.set(mix(a[0],b[0],k),mix(a[1],b[1],k),mix(a[2],b[2],k));v3(G.tin.value,[.65,.90,1.0],[.55,.84,.95],dk);v3(G.fog.value,[.038,.124,.159],[.014,.039,.055],dk);G.den.value=mix(.155,.155,dk);G.ca.value=still?.5:mix(1.58,1.15,dk);v3(G.jc.value,[.42,.80,.92],[.22,.62,1.15],dk);
 const tr=pos<1.02?Math.sin(Math.PI*clamp((pos-.26)/.72,0,1)):0;G.den.value+=tr*.17;G.tur.value=still?0:tr;G.pen.value=mix(mix(.07,.58,ag),.64,dk)*(1-fu*.8);G.foco.value.set(hx,mix(.75,1.32,clamp((LEV.y-.216)/.937,0,1)),hz);G.lot.value=1-ss(.50,.86,uu);
 const resp=still?1:.95+.05*Math.sin(t*.37)*Math.sin(t*.23+1);LUZ.s.intensity=mix(mix(mix(16,11,ag),12,dk),.5,fu)*resp;LUZ.s.color.setRGB(mix(1,mix(.94,.74,dk),ag),mix(.965,mix(.97,.80,dk),ag),mix(.91,1,ag));
 const am=mix(mix(mix(1.96,.71,ag),.37,dk),.05,fu)*resp;LUZ.h.intensity=am+dk*.20;LUZ.h.groundColor.setRGB(.67,.69,.70);LUZ.r.position.set(hx-.48,2.45,hz-.36);LUZ.r.intensity=ag*(1.2+dk*.18)*(1-fu);LUZ.r.color.setRGB(.59,.81,1);scene.environmentIntensity=mix(mix(mix(.43,.22,ag),.22,dk),.12,fu);for(const m of G.cm)m.envMapIntensity=mix(mix(.69,.84,ag),.78,dk);
 const lla=.8+.25*Math.sin(t*11)*Math.sin(t*7.3)+.12*Math.sin(t*23);LUZ.f.position.set(mix(hx+.75,-1.05,fu),mix(.92,.33,fu),mix(hz+.78,.14,fu));
 LUZ.f.color.setRGB(mix(.55,1,fu),mix(.80,.14,fu),mix(.91,.008,fu));
 LUZ.f.intensity=fu*1.82*lla+ag*(.55+.30*dk);G.brasa.value=fu;post.u.ag.value=still?0:bajo*ag;post.u.cl.value=.35*(1-ss(.1,.6,pos));post.u.sa.value=ss(.2,.8,pos);post.u.ex.value=mix(mix(1.86,1.58,ag),1.65,dk*(1-fu));const cl=pos<.50;if(cl!==claro)B.classList.toggle('claro',claro=cl);
 G.plume.position.set(hx,0,hz);G.plume.rotation.y=hr;
 G.plume.material.uniforms.power.value=ag*ss(.28,.93,pos)*(1-ss(3.,3.4,pos))*.68;G.plume.visible=G.plume.material.uniforms.power.value>.01;
 AIR.u.op.value=Math.max(ag*(1-fu),fu);AIR.u.fi.value=fu>.5?1:0;
 // ── la historia ──
 const k=ss(2.12,2.95,pos);if(k!==girado||PADS[0].last<0){arrancar(k,t);girado=k}
 if(G.restos){const f=ss(2.68,2.95,pos)*(1-ss(3.12,3.59,pos));G.restos.visible=f>.001;G.restos.position.y=(f-1)*.18}
 const be=(playing?(au.currentTime-FASE):t*.62)*BPM/60,pul=Math.pow(.5+.5*Math.cos(be*2*Math.PI),1.5),bobY=still?0:Math.sin(t*.8)*.028*calma,rz=still?0:Math.sin(t*.55)*.028*calma,rx=still?0:Math.sin(t*.43)*.022*calma;
 const pon=(h,on,dis)=>{if(!h)return;h.gr.visible=on;if(!on)return;h.gr.position.set(hx,hy+bobY,hz);h.gr.rotation.set(rx*.58,hr,rz*.50,'YXZ');h.dis.value=dis;
   h.torso.value=SIG.b;h.c.rotation.y=SIG.b;
   if(h.aire){const f=(t/3.6)%1,a=f<.26?1-2*ss(0,.26,f):f<.40?-1+.10*Math.sin((f-.26)*90):-1+2*ss(.40,1,f);h.aire.value=still?0:a*mix(.0062,.0040,fl)}
   const breath=still?0:.013*Math.sin(t*1.3)+.006*Math.sin(t*3.65);
   if(h===HOM.hueso){
     h.no.value.set(SIG.x+breath-.022,SIG.y,SIG.z);
     h.jaw.value=still?0:.004+.003*Math.sin(t*.9)+.031*SIG.lunge;
   }else{ // mientras sube levanta un poco la cabeza
     const g=LEV.mira;h.no.value.set((SIG.x+mix(-.06,.015,fl)-LEV.inc*.8)*g+LEV.cab+breath,SIG.y*g,(SIG.z+.06*fl)*g);
   }};
 const a2=ss(1.22,1.82,pos),a3=ss(3.06,3.62,pos); 
 pon(HOM.flota,pos<1.83,a2);
 if(pos<1.83&&HOM.flota){
   const h=HOM.flota,lev=ss(.80,1,uu);
   // cuelga de la cadera calculada
   if(lev<1){
     const e=_ce.set(LEV.inc+rx*.58*lev,hr+LEV.vuelta,rz*.50*lev,'YXZ'),c=_cv.set(0,.953,.003*h.gr.scale.z).applyEuler(e),X0=-.6+LEV.av*Math.SQRT1_2;
     h.gr.rotation.copy(e);
     h.gr.position.set(mix(X0-c.x,hx,lev),mix(LEV.y-c.y,hy+bobY,lev),mix(X0-c.z,hz,lev));
   }
   h.entre(uu);h.collar();
   // sombra de contacto de cada pie, solo donde de verdad pisa
   if(uu<.4||G.pisa.value.x>0){h.gr.updateMatrixWorld();for(const i of[0,1]){const q=_cq.copy(h.pq.value[3*i+2]),v=G.pies.value[i],y=_cv.set(0,-.112,.090).applyQuaternion(q).add(h.pj.value[2*i+1]).applyMatrix4(h.gr.matrixWorld).y;v.x=_cv.x;v.y=_cv.z;_cv.set(0,-.51,.86).applyQuaternion(q).transformDirection(h.gr.matrixWorld);const l=Math.hypot(_cv.x,_cv.z)||1;v.z=_cv.x/l;v.w=_cv.z/l;G.pisa.value.setComponent(i,uu>=.4?0:Math.exp(-Math.max(0,y-.075)/.045))}}
   h.vis.value=1;h.c.visible=a2<.55
 }
 pon(HOM.hueso,pos>1.2&&pos<3.63,a3);if(HOM.hueso){HOM.hueso.c.visible=a2>=.55&&a3<.5;HOM.hueso.linen.visible=a2>.36&&a3<.98}
 {const u=AIR.b,e=pos<1?(pos-.32)/.66:pos<2?(pos-1.16)/.78:(pos-3.02)/.72,on=e>0&&e<1;u.o.visible=on;u.o.position.set(hx,hy,hz);u.u.e.value=e;u.u.op.value=on?1:0}
 const ve=k=>cur===k||!!trip?.de?.includes(k); // en un salto largo solo aparece lo de donde sales y lo de donde llegas
 if(G.setas){const f=!ve('merch')?0:ss(3.74,3.985,pos)*(1-ss(4.06,4.42,pos));G.setas.visible=f>.002;G.setas.userData.op.value=f}
 for(const g of JEL){const d=g.userData,w=d.g2?!ve('merch')?0:ss(3.74,4,pos)*(1-ss(4.1,4.4,pos)):ss(.72,1,pos)*(1-ss(1.5,2.04,pos));d.u.op.value=w;g.visible=w>.01;if(!g.visible)continue;const m=(t*.42+d.ph)%1,em=.05*(ss(0,.3,m)-m);g.position.set(d.x+Math.sin(t*.17+d.ph*9)*.20,d.y+Math.sin(t*.27+d.ph*7)*.09+em,d.z+Math.cos(t*.14+d.ph*5)*.17);g.rotation.set(Math.sin(t*.23+d.ph*6)*.30,t*.06,Math.cos(t*.19+d.ph*8)*.32)}
 if(FISH){const w=ss(.72,1,pos)*(1-ss(1.28,1.84,pos));FISH.vis.value=w;FISH.o.visible=w>.01;if(w>.01&&!(still&&FISH.ok)){nadar(t);FISH.ok=1}}
 if(TUR){const w=ss(.72,1,pos)*(1-ss(1.28,1.84,pos));TUR.vis.value=w;TUR.g.visible=TUR.som.visible=w>.01;if(w>.01)gatear(still?3:t)}
 if(CAD){CAD.o.material.envMapIntensity=mix(1.64,.64,fu);const alla=pos>4.6,w=alla?ss(4.60,4.99,pos):!ve('redes')?0:ss(3.20,3.67,pos)*(1-ss(3.70,3.95,pos));CAD.o.visible=w>.001;if(CAD.o.visible)colgar(still?1:t,w,alla)}
 FUE.u.op.value=fu;FUE.g.visible=fu>.01;if(G.argolla){const{g,aro,col}=G.argolla;g.visible=pos>4.62;if(g.visible){const q=still?1:t;aro.rotation.set(.10+.012*Math.sin(q*.7),0,.022*Math.sin(q*.53+1));col.rotation.set(-.09+.020*Math.sin(q*.9+.4),0,.035*Math.sin(q*.61))}}}

/* ───────── sonido ───────── */
const au=$('#au');async function sonar(on){const b=$('#son');if(!on){au.pause();playing=false}else{try{if(!filt){const c=new(window.AudioContext||window.webkitAudioContext)(),g=c.createGain();filt=c.createBiquadFilter();filt.type='lowpass';filt.frequency.value=500;g.gain.setValueAtTime(.0001,c.currentTime);g.gain.exponentialRampToValueAtTime(VOLUMEN,c.currentTime+1.6);c.createMediaElementSource(au).connect(filt).connect(g).connect(c.destination);filt.frequency.setValueAtTime(500,c.currentTime+.6);filt.frequency.exponentialRampToValueAtTime(18000,c.currentTime+3)}filt.context.resume().catch(()=>0);await au.play();playing=true}catch{playing=false}}
 b.setAttribute('aria-pressed',playing);b.textContent=playing?'Sonido: sí':'Sonido: no'}
$('#son').onclick=()=>{mudo=playing;sonar(!playing)};
function entrar(){if(dentro)return;dentro=true;entra=2.6;sonar(true);const p=$('#pista');p.textContent=tactil?'Arrastra para rodearlo · Pellizca para acercarte':'Arrastra para rodearlo · Usa la rueda para acercarte';
 if(destino&&destino!=='inicio'){const d=destino;setTimeout(()=>go(d),400)}else setTimeout(()=>ready&&!clean&&cur==='inicio'&&p.classList.add('on'),1100);setTimeout(()=>p.classList.remove('on'),6000)}
// los navegadores no dejan sonar nada hasta el primer clic, toque o tecla: se intenta al entrar y, si no, suena con ese primer gesto
let mudo=false;const EV=['pointerdown','pointerup','touchend','keydown'],arranca=e=>{if(e.target.closest?.('#son,[data-v],#v,#espera,.album a,.temavideo')||e.key==='Escape')return;if(playing||mudo)return quita();sonar(true).then(()=>playing&&quita())},quita=()=>EV.forEach(k=>removeEventListener(k,arranca,true));EV.forEach(k=>addEventListener(k,arranca,true));

/* ───────── reproductor ───────── */
let yt=null,from=null;const probe=()=>{if(yt!==null)return;yt=false;let no=false;const f=document.createElement('iframe'),bad=e=>{if(/youtube/.test(e.blockedURI))no=true};document.addEventListener('securitypolicyviolation',bad);
 f.hidden=true;f.src='https://www.youtube-nocookie.com/robots.txt';f.onload=()=>setTimeout(()=>{yt=!no&&/^https?:$/.test(location.protocol);f.remove();document.removeEventListener('securitypolicyviolation',bad)},150);B.append(f)};
const stop=()=>{const v=$('#v');if(v.hidden)return false;v.hidden=true;v.replaceChildren();from?.focus();return true};
$('#p').onclick=e=>{if(e.target.closest('.temavideo,.album a')&&playing)sonar(false);const l=e.target.closest('[data-v]');if(!l)return;if(playing)sonar(false);if(!yt||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();from=l;const[,n,id]=CLIPS[l.dataset.v];
 $('#v').innerHTML=`<div><iframe title="${n}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1"></iframe></div><p><button>Volver</button><a href="https://www.youtube.com/watch?v=${id}" ${out}>Ver en YouTube</a></p>`;$('#v').hidden=false;$('#v button').onclick=stop;$('#v button').focus()};
$('#v').onclick=e=>{if(e.target===$('#v'))stop()};

/* ───────── controles ───────── */
const lens=$('#lens');
function cinema(on){
 if(!ready||!$('#v').hidden)return;
 clean=on;B.classList.toggle('cinema',on);
 lens.setAttribute('aria-pressed',String(on));lens.title=on?'Volver al contenido':'Ver la escena sin texto';lens.querySelector('span').textContent=on?'Volver':'Ver escena';
 $('#p').inert=on||cur==='inicio';$('#nav').inert=on;$('#home').inert=on;
 $('#pista').classList.remove('on');
 if(!on){
   const drift=hasFigure()&&orbit.on&&dentro&&!trip;
   if(drift)trip={back:true,off:orbit.a,rad:Math.hypot(cam.position.x-(cur==="lavey"?-.60:cur==="videoclips"?0:-.42),cam.position.z-(cur==="lavey"?-.60:cur==="videoclips"?-.52:-.42)),k:cur,a:pos,b:pos,t:0,D:still?.24:.83,v0:{...view,y:view.y+orbit.offset},uy:ang(uy),up,wx,wz,lo,o:1};
   resetTrack();uy=up=wx=wz=lx=ly=rueda=mx=my=0;enc=false
 }
 lens.focus({preventScroll:true})
}
lens.onclick=()=>{if(!trip)cinema(!clean)};
$('#nav').onclick=e=>{const k=e.target.dataset.k;if(k)go(k)};$('#home').onclick=$('#cerrar').onclick=()=>go('inicio');
const dedos=new Map();let pin=0;
cv.onpointerdown=e=>{dedos.set(e.pointerId,[e.clientX,e.clientY]);cv.setPointerCapture(e.pointerId);if(dedos.size===1)drag=[e.clientX,e.clientY];if(dedos.size===2){const[a,b]=[...dedos.values()];pin=Math.hypot(a[0]-b[0],a[1]-b[1])}};
cv.onpointermove=e=>{if(e.pointerType==='mouse'){mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1;enc=true}if(!dedos.has(e.pointerId))return;dedos.set(e.pointerId,[e.clientX,e.clientY]);
 if(dedos.size===2){const[a,b]=[...dedos.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);rueda+=(d-pin)*.02;pin=d;return}
 if(drag&&!trip&&dentro&&hasFigure()){
   orbit.turn-=(e.clientX-drag[0])*Math.min(.0105,5.95/Math.max(490,innerWidth*.82));
   orbit.rise+=(e.clientY-drag[1])*.0034;orbit.on=true;
   drag=[e.clientX,e.clientY];return
 }
 if(drag&&!trip&&dentro){uy+=(e.clientX-drag[0])*.0042;up=clamp(up+(e.clientY-drag[1])*.0036,-1.1,1.1);drag=[e.clientX,e.clientY]}};
cv.onpointerup=cv.onpointercancel=e=>{dedos.delete(e.pointerId);drag=dedos.size===1?[...dedos.values()][0]:null;if(!dedos.size){pin=0;enc=false}};cv.onpointerleave=()=>{enc=false;mx=my=0};
cv.addEventListener('wheel',e=>{e.preventDefault();if(!trip)rueda=clamp(rueda-e.deltaY*.012,-3,3)},{passive:false});
addEventListener('keydown',e=>{if(e.target.closest?.('#espera')&&e.key!=='Escape')return;if(e.key==='Escape')return void(stop()||(clean?cinema(false):go('inicio')));if(e.ctrlKey||e.metaKey||!$('#v').hidden)return;const k=e.key.toLowerCase();if(/^(w|a|s|d)$/.test(k)||/^arrow/.test(k)&&!(e.target.closest?.('#p')&&/up|down/.test(k)&&$('#p').scrollHeight>$('#p').clientHeight+4)){keys[k]=1;if(/^arrow/.test(k))e.preventDefault()}});
addEventListener('keyup',e=>delete keys[e.key.toLowerCase()]);addEventListener('blur',()=>keys={});
addEventListener('hashchange',()=>go(pagina(location.hash.slice(1))||'inicio'));addEventListener('resize',size);

{const h=location.hash.slice(1);if(Object.prototype.hasOwnProperty.call(SC,pagina(h)))destino=pagina(h);
 try{await montar()}catch(e){console.warn('sin 3D',e);cur='inicio';ren=null;B.classList.add('fallback');entrar()}
 if(ren){B.classList.add('three');ready=true;cv.style.background='none';let last=performance.now(),sl=0,ct=0,cs=-1;if(tactil)ren.shadowMap.autoUpdate=false;
 const loop=n=>{if(document.hidden){requestAnimationFrame(loop);last=n;return}const g=n-last,dt=Math.min(.11,g/1000);last=n;if(g<400&&!preparando&&!(tactil&&trip)){sl+=g;if(++ct===45){if(sl/45>(tactil?21:26)){if(pr>prMin){pr=Math.max(prMin,pr*(tactil?.80:.87));size()}else if(ren.shadowMap.autoUpdate){ren.shadowMap.autoUpdate=false;AIR.o.geometry.setDrawRange(0,340)}}sl=ct=0}}const _a=performance.now();tick(dt,n/1000);if(!ren.shadowMap.autoUpdate&&(tactil?++cs%(trip?2:4)===0:trip||ct%3===0))ren.shadowMap.needsUpdate=true;const _b=performance.now();post.go();{const _c=performance.now();if(_c-_a>25)MM.push(['cuadro tick '+Math.round(_b-_a)+' dibuja '+Math.round(_c-_b),Math.round(_c)])}requestAnimationFrame(loop)};
 entrar();if(window.__cap)window.LV={go,tick,pinta:()=>post.go(),entrar,view,get st(){return{cur,pos,trip}},mira(a,b,c=0,d=0){uy=a;up=b;wx=c;wz=d}};else requestAnimationFrame(loop);
 if(window.__cap)await resto();else{await llegar().catch(e=>console.warn(e));await preparar().catch(e=>{preparando=false;console.warn(e)})}window.ALL=1}}
