# Bellanala

Web simple para presentar los productos y servicios de Bellanala. Frontend en React + Vite con estructura atómica; el contenido (productos y textos) se edita en archivos Markdown, igual que en el blog de automovilismo.

```
Productos/            # un .md por producto
  imagenes/           # fotos de los productos
Paginas/              # textos de "Bellanala Factory" y "¿Quiénes somos?"
  imagenes/
frontend/             # React + Vite (atoms / molecules / organisms / templates / pages)
```

## Correr en local

```powershell
cd frontend
npm install
npm run dev
```

Abrir http://localhost:5173

## Antes de publicar

1. Confirmar en `frontend/src/config/site.js` que el WhatsApp (`whatsapp`, con código de país y sin `+`) sea el del chat de Paula.

## Qué tiene la web

- **Inicio**: dos secciones en horizontal (Productos / Bellanala Factory, cada una con su color), 8 productos con "ver más" al catálogo, Bellanala Factory (imagen a la izquierda, texto a la derecha y botón al chat) y ¿Quiénes somos?.
- **Catálogo** (`/productos`): todos los productos, con filtro por categoría.
- **Ficha** (`/productos/<nombre-del-archivo>`): imágenes, texto, precio, tallas (si el producto las usa) y **Hacer pedido**, que abre el chat de WhatsApp con el mensaje escrito: *"Hola Paula, me gustó X. ¿Haces envíos?"* (si se elige talla, la incluye).

## Cómo agregar o editar un producto

Guía completa: [`MANUAL-PRODUCTOS.md`](MANUAL-PRODUCTOS.md). Resumen: crear `Productos/nombre-del-producto.md` con esta plantilla y la foto en `Productos/imagenes/`.

```md
# Nombre
Tote bag Lunar

# Categoria
Totebags

# Resumen
Texto corto que se ve en la tarjeta.

# Precio
12500

# Tallas
S, M, L

# Imagenes
imagenes/tote-lunar-1.png
imagenes/tote-lunar-2.png

# Orden
1

# Descripcion
Texto completo en Markdown.
```

## Seguimiento de Google Ads

- La etiqueta de Google (`AW-18606498372`) está en `frontend/index.html`.
- Los botones que abren WhatsApp ("Hacer pedido" y "Pedir cotización") registran la conversión "Clic en WhatsApp" (`src/content/seguimiento.js`). El ID de la conversión está en `src/config/site.js`.
- En `npm run dev` no se envía nada a Google: solo aparece un aviso en la consola del navegador.

## Arquitectura atómica (`frontend/src/components`)

| Nivel | Qué hay |
|---|---|
| `atoms` | Logo, Heading, Text, Image, Markdown, Price, Button, Icon, ScrollManager |
| `molecules` | NavItem, NavDropdown, ProductThumb, IconTile, MediaBlock, Gallery, SizePicker, CategoryFilter |
| `organisms` | Header, NavBar, HeroSplit, ProductCard, ProductGrid, ProductsSection, FactorySection, AboutSection, ProductDetail, Footer |
| `templates` | MainLayout |
| `pages` (`src/pages`) | HomePage, CatalogPage, ProductPage, NotFoundPage |

La lectura de los `.md` está en `src/content/` (`productLoader.js`, `pageLoader.js`, `parser.js`).

## Deploy en Vercel

Root Directory: `frontend` (dejar activado "Include source files outside of the Root Directory").
