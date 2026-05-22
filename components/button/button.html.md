# Button — HTML + CSS mapping

Implementació del component Button amb HTML + CSS pur. Per a landings, emails transaccionals, formularis simples i altres contextos sense framework. Aplica les regles de `button.skill.md`.

## Quan usar aquest stack

- Landings estàtiques generades per build (per exemple, pàgines de campanya)
- Emails transaccionals (limitacions HTML email — atenció: aquí cal una variant simplificada)
- Microsites o portals sense React
- Embed widgets que s'incrusten a tercers

## Markup

```html
<button type="button" class="btn btn--primary btn--md">
  Desa canvis
</button>
```

Per estats especials:

```html
<!-- Disabled -->
<button type="button" class="btn btn--primary btn--md" aria-disabled="true" disabled>
  Desa canvis
</button>

<!-- Loading -->
<button type="button" class="btn btn--primary btn--md is-loading" aria-busy="true">
  <span class="btn__spinner" aria-hidden="true"></span>
  <span class="btn__label">Desa canvis</span>
</button>

<!-- Amb icona -->
<button type="button" class="btn btn--secondary btn--md">
  <svg class="btn__icon btn__icon--left" aria-hidden="true"><!-- icona --></svg>
  Tornar enrere
</button>

<!-- Només icona (requereix aria-label) -->
<button type="button" class="btn btn--ghost btn--md btn--icon-only" aria-label="Tanca">
  <svg aria-hidden="true"><!-- icona X --></svg>
</button>
```

## CSS de referència

Veure `examples/react/Button.css` per al CSS complet (és HTML pur també, només viu a la carpeta react per simplicitat de la demo). Punts clau:

- Una sola classe base `.btn`
- Modificadors BEM per variant i mida (`.btn--primary`, `.btn--md`)
- Tot consumeix CSS custom properties (variables CSS) definides a `tokens.css`
- `:focus-visible` no `:focus` per evitar showings indesitjats

## Regles específiques del stack HTML

- **`type="button"` SEMPRE** — el default HTML és `submit` i si el botó està dins d'un form, submitirà
- **NO usar inline styles** — sempre les classes del DS
- **NO usar tags `<a>` que semblin botons** — semàntica importa
- **Per emails transaccionals**: cal una variant amb inline styles (HTML email no suporta classes externes a molts clients). Veure `button.email.md` (futur).

## Errors específics

| Error | Solució |
|---|---|
| Botó dins de form fa submit no volgut | `type="button"` |
| `<a class="btn">` com a botó | Si és acció, `<button>`. Si és navegació, és link i ja està. |
| Focus indicator desapareix amb mouse | Usar `:focus-visible`, no `:focus` |
| Diferent height entre botons amb i sense icona | Definir `min-height` a la classe base |
