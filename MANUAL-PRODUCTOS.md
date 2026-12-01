# Manual para cargar productos

Cada producto es un archivo de texto `.md` dentro de `Productos/`. Se guarda y la web lo muestra sola (en el inicio, el catálogo y su ficha).

## 1. Dónde guardarlo

- El archivo va en `Productos/`.
- El **nombre del archivo** va en minúsculas, sin tildes ni espacios, con guiones: `tote-lunar.md`. Es la dirección del producto (`/productos/tote-lunar`), así que no lo cambies una vez publicado.
- Las fotos van en `Productos/imagenes/`. Usá el mismo cuidado con mayúsculas: `Foto.jpg` y `foto.jpg` no son lo mismo al publicar.

## 2. Plantilla

```md
# Nombre
Conjunto tejido para bebé

# Categoria
Bebés

# Resumen
Conjunto tejido a mano, suave y calentito.

# Precio
28000

# Tallas
0-3 meses, 3-6 meses, 6-9 meses

# Imagenes
imagenes/conjunto-bebe-1.jpg
imagenes/conjunto-bebe-2.jpg

# Orden
2

# Descripcion
Texto completo del producto. Se puede usar **negrita** y listas:

- Material: lana hipoalergénica
- Se hace por encargo
```

Reglas:
- Cada título (`# Nombre`, `# Precio`…) va **solo en su línea** y con **un solo `#`**. El texto va en las líneas de abajo.
- Dentro de la descripción **no uses un `#` solo** para títulos (cortaría el producto); si necesitás subtítulos usá `##`.
- Los campos pueden ir en cualquier orden, pero `# Descripcion` conviene dejarlo último.

## 3. Qué significa cada campo

| Campo | Obligatorio | Qué poner |
|---|---|---|
| `# Nombre` | Sí | Nombre del producto. |
| `# Resumen` | Recomendado | Texto corto que se ve en la tarjeta. |
| `# Precio` | Recomendado | Solo el número (`12500` o `12.500`). Si está vacío se muestra "Consultar precio". |
| `# Imagenes` | Recomendado | Una ruta por línea, desde `Productos/` (`imagenes/foto.jpg`). La primera es la principal. |
| `# Categoria` | No | Arma los filtros del catálogo. Escribila siempre igual (`Totebags`, no `Tote bags`). |
| `# Tallas` | No | Separadas por coma. Si el producto no usa talla, borrá el campo y no aparece el selector. Cada opción puede tener su precio: `1.40 x 1.20 m = 49000, 1.90 x 1.40 m = 59000` (no uses comas dentro del nombre). |
| `# Orden` | No | Número: el 1 va primero. **Los primeros 8 son los que se ven en el inicio.** |
| `# Descripcion` | No | Texto completo de la ficha, en Markdown. Si falta se usa el resumen. |

## 4. Textos de Bellanala Factory y ¿Quiénes somos?

Están en `Paginas/factory.md` y `Paginas/quienes-somos.md`, con los campos `# Titulo`, `# Imagen`, `# Texto` y (solo Factory) `# Boton` con el texto del botón del chat.

## 5. Número de WhatsApp y mensaje

El número está en `frontend/src/config/site.js`. El texto del mensaje está en `frontend/src/content/chat.js`.
