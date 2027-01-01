# Generador de webs gratis 2027

`python3 tools/free-site/gen.py /tmp/cliente.json /tmp/sitio-cliente`

Crea una página bilingüe de hasta 6 secciones, con botones de contacto y el sello de Obra Digital abajo a la izquierda.

1. Copia `example.json` a `/tmp` y llénalo con la solicitud y las fotos reales del negocio. No subas ese archivo: este repo es público.
2. Textos en pares `["English", "Español"]`. Sin guiones largos. No inventes reseñas, años, licencias ni precios.
3. Elige `look` según el rubro: `fuerte` (oficios y obra), `claro` (servicios, limpieza, salud), `vitrina` (belleza, eventos, comida). Si dos clientes de la misma zona y rubro coinciden, cambia el look.
4. Revisa en celular de 390 px, en los dos idiomas, antes de mandarlo.
5. Cada cliente va en su propio repo o proyecto de hosting, con su dominio. No lo publiques dentro de obradigitalutah.com.

## Sello para sitios que ya existen

```html
<script src="https://obradigitalutah.com/assets/badge.js" data-site="nombre-del-cliente" defer></script>
```

El enlace lleva `?ref=nombre-del-cliente`, así cada solicitud dice de qué sitio llegó.
