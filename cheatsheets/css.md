---
titulo: "CSS"
descricao: "Flexbox, grid, telas e tema."
icone: css
---

## Layout

### Flexbox

```css
.linha {
  display: flex;
  justify-content: space-between;   /* eixo principal */
  align-items: center;              /* eixo cruzado */
  flex-wrap: wrap;
  gap: 16px;
}
```

### Grid

```css
.grade {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));   /* colunas que se ajustam */
  gap: 16px;
}
```

### Centralizar

```css
.centro { display: grid; place-items: center; min-height: 100dvh; }
```

## Detalhes

### Base e variáveis

```css
*, *::before, *::after { box-sizing: border-box; }   /* largura inclui padding e borda */
:root { --cor: #2563eb; }
.botao { background: var(--cor); }
```

### Telas e preferências

```css
.card { width: 100%; }                                   /* celular primeiro */
@media (min-width: 768px) { .card { width: 50%; } }
@media (prefers-color-scheme: dark) { :root { --cor: #3b82f6; } }
@media (prefers-reduced-motion: reduce) { * { transition: none; } }
```

### Texto longo

```css
.uma-linha { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.quebra { overflow-wrap: anywhere; }
```
