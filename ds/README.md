# Design system

Sale de la interfaz de los cinco prototipos (Chek, EY Fabric, DollarCity, Blockchains, Customs), no de los reproductores que los contienen. Una sola estructura, cinco productos.

| Archivo | Qué es |
|---|---|
| `tokens.css` | Roles (acción, superficie, aviso…) y el valor de cada producto |
| `ds.css` | 28 componentes, todos con prefijo `ds-` |
| `ds.js` | Diálogos, búsqueda y selección. Sin dependencias |
| `catalog.js` | Marcado de cada componente, su regla y de qué clase original salió |
| `screens.js` | Las cinco pantallas funcionando, hechas solo con componentes |
| `index.html`, `docs.*` | La documentación. No hace falta para usar el sistema |

## Usarlo

```html
<link rel="stylesheet" href="ds/tokens.css">
<link rel="stylesheet" href="ds/ds.css">
<div data-ds="chek">
  <button type="button" class="ds-btn">Pay $50,000</button>
</div>
```

Productos: `chek`, `ey`, `dollarcity`, `blockchains` (más `data-role="visitor"`), `customs`.

## Reglas

1. Un componente usa roles (`--action`, `--ink-2`), nunca un color de producto.
2. Texto con contraste de 4.5 o más; bordes de campos, 3 o más. Nada por debajo de 12 px.
3. Un producto nuevo es un bloque nuevo en `tokens.css`. Si además pide cambiar `ds.css`, falta un rol.
4. Un componente nuevo entra cuando aparece en dos productos. Si es de uno solo, va en “One product”.
5. Controles nativos del navegador antes que copias.

## Qué cambia frente a los prototipos

Tamaño real (eran dibujos a escala), siete combinaciones de color corregidas por contraste, bordes de campos visibles e íconos SVG en lugar de símbolos de texto. Los archivos de `projects/` no se tocaron.

No confundir con `design-system.html` (raíz), que documenta la página del portfolio.
