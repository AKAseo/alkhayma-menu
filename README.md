# Al Khayma · Carta

Carta digital para el móvil. El cliente escanea el QR, recibe ayuda para elegir,
prepara su pedido y se lo enseña al camarero. Sin registro, sin pagos, sin base de datos.

## Archivos

| Archivo | Qué es |
|---|---|
| `menu.js` | **Todos los platos, precios, descripciones, símbolos y etiquetas**, el teléfono y el enlace de reseñas. Normalmente solo se edita este. |
| `index.html` | Estructura de la página (pantalla de inicio, contacto, barra inferior). |
| `styles.css` | Colores, letras y animaciones. |
| `app.js` | Cómo funcionan la carta, el pedido y "¿No sabes qué pedir?". |
| `icon.svg`, `icon.png` | Icono de la pestaña y del móvil. |

## Cómo editar la carta (en GitHub, sin instalar nada)

1. Abre el repositorio en github.com y pulsa **menu.js**.
2. Pulsa el **lápiz** (Edit this file).
3. Haz el cambio (ejemplos abajo).
4. Pulsa **Commit changes…** y otra vez **Commit changes**.
5. Espera 1 minuto y recarga la carta en el móvil.

### Cambiar un precio
Busca el plato y cambia el número después de `price:`. Usa **punto**, no coma.
```js
{ id: "tajin-pollo", name: "Tajín de pollo", price: 8.5, ...   // 8,50 €
```
Sin precio todavía: `price: null` (se ve "Consultar" y nunca se sugiere).

### Añadir un plato
Copia una línea entera de plato (de `{` a `},`), pégala debajo y cambia:
- `id`: nombre corto nuevo, sin espacios ni acentos (único),
- `name`, `price`, y si quieres `desc`,
- `icon`: meat, chicken, fish, seafood, veg, soup, bread, egg, burger, cake, icecream, shake, coffee, tea, soda, water,
- `tags` (ver abajo).

Cuidado con las comas: cada plato termina en `},` menos el último de la lista, que termina en `}`.

### Quitar un plato
Borra su bloque de `{` a `},`.

### Teléfono y reseñas
Arriba del archivo: `phone: "630 969 158"` y `reviewUrl: "..."`.

### Etiquetas (solo para "¿No sabes qué pedir?")
- **tipo**: `starter` (entrante), `main` (principal), `sweet` (dulce), `drink` (bebida), `breakfast` (desayuno, nunca se sugiere)
- **proteína**: `meat`, `chicken` o `fish` (opcional; puede tener dos)
- **estilo**: `moroccan` o `world` (algo conocido)
- **tamaño**: `light` o `hearty` (solo cuenta en principales)

Puntos: proteína 8, estilo 4, tamaño 2 (solo principales). Sugiere el mejor entrante y principal,
un dulce si lo quieren, y siempre el té marroquí pequeño (id `te-pequeno`, no lo cambies).
Los empates se deciden al azar.

Si la página sale en blanco después de editar, casi siempre falta una coma o unas comillas:
mira el historial del archivo en GitHub y compáralo con la versión anterior.
