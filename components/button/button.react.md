# Button — React / TypeScript mapping

Implementació del component Button per al stack React + TypeScript. Aplica les regles de `button.skill.md`. Si hi ha conflicte entre aquest fitxer i la skill, **mana la skill**.

## On viu el component

A `3cat-shows-web` (i altres apps React de 3Cat):

```
src/components/Button/
├── Button.tsx
├── Button.css     (o button.module.css amb CSS Modules)
└── index.ts
```

## API

```typescript
type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  variant?: ButtonVariant;      // default: 'secondary'
  size?: ButtonSize;             // default: 'md'
  disabled?: boolean;            // default: false
  loading?: boolean;             // default: false
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  type?: 'button' | 'submit' | 'reset';  // default: 'button' (NO el default HTML)
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  children: React.ReactNode;
  className?: string;            // per overrides excepcionals — usar amb cautela
}
```

## Implementació de referència

Veure `examples/react/Button.tsx` per la implementació funcional. Punts clau:

```tsx
import { forwardRef } from 'react';
import './Button.css';

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'secondary', size = 'md', loading = false, type = 'button', ... }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={`btn btn--${variant} btn--${size}`}
        aria-busy={loading || undefined}
        aria-disabled={disabled || undefined}
        disabled={disabled || loading}
        onClick={onClick}
        {...rest}
      >
        {/* ... */}
      </button>
    );
  }
);

Button.displayName = 'Button';
```

## Regles específiques del stack React

- **Sempre `forwardRef`** — alguns wrapper components (Tooltip, Popover) necessiten la ref.
- **`displayName` explícit** — DevTools més clar.
- **`type="button"` sempre explícit** — el default HTML és `submit`, que dispara forms involuntàriament.
- **CSS classes BEM-style** (`btn btn--primary btn--md`) per facilitar override controlat.
- **Tokens via CSS variables** definits a `tokens.css` — vegeu el fitxer als examples.
- **NO usar styled-components ni emotion** per a aquest component — el DS es manté amb CSS pur per a estabilitat de runtime.

## Tests mínims que el component ha de passar

- Renderitza amb children
- Crida `onClick` quan es clica
- NO crida `onClick` quan `disabled`
- NO crida `onClick` quan `loading`
- `aria-busy="true"` quan `loading`
- `type` es respecta (no default a submit)
- Focus visible amb teclat (tab)

## Errors específics del stack React

| Error | Solució |
|---|---|
| Component no acceptat per `Tooltip` (manca ref) | Usar `forwardRef` |
| Form es submiteja al clicar qualsevol botó | Posar `type="button"` explícit |
| Tests d'accessibilitat fallen amb `disabled` | Usar `aria-disabled` (vegeu skill principal) |
| Spinner canvia la mida del botó | Posicionar absolute dins, mantenir el text amb visibility hidden |
