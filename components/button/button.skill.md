---
name: button
description: Botó estàndard del Design System de 3Cat. Use this skill whenever you need to generate, review, or modify a button element in any 3Cat product (web, app, intranet). It covers all variants, states, accessibility rules, and the most common mistakes the AI makes when generating buttons.
applies-to: components/button
last-updated: 2026-05-15
owners: equip-uxui
---

# Button

Botó estàndard del Design System de 3Cat. Aquesta és la font de veritat per a qualsevol botó generat per IA o humà a qualsevol stack de 3Cat.

Per a la implementació concreta a cada stack, consulta el fitxer de mapping corresponent:

- `button.react.md` — React + TypeScript (per `3cat-shows-web` i altres frontends moderns)
- `button.html.md` — HTML + CSS pur (per landings, emails transaccionals, formularis simples)
- `button.telerik.md` — .NET + Telerik UI (per a l'intranet i eines internes)

---

## 1. Quan usar-lo

Un Button representa **una acció que l'usuari pot executar**. Quan tinguis dubte si una cosa és un botó, fes-te aquesta pregunta:

> Si aquesta cosa fallés, què hauria de fer? Repetir-la (acció) o navegar enrere (enllaç)?

- **Acció** → Button (`<button>`)
- **Navegació** → Link (`<a>`)

Casos d'ús legítims del Button:

- Enviar un formulari
- Obrir un modal o dropdown
- Executar una operació destructiva (eliminar, descartar)
- Iniciar una operació asíncrona (desar, enviar, generar)
- Tancar overlays (banners, modals, popovers)

## 2. Quan NO usar-lo

Aquesta és **la secció més important** de la skill. Llistar el negatiu evita el 80% dels usos incorrectes.

- **NO usar Button per navegació entre pàgines.** Usa `Link`. Un usuari amb Cmd+Click ha de poder obrir-ho en una nova pestanya.
- **NO usar Button per controlar estats persistents binaris.** Usa `Toggle` o `Switch`. Un botó és per a accions puntuals; un toggle persisteix.
- **NO usar Button per a la selecció dins d'un grup d'opcions.** Usa `RadioGroup` o `Tabs`.
- **NO usar Button per a icones sense text que actuen com a navegació.** Usa `IconLink`. Si és una acció (tancar, refrescar), llavors sí: `IconButton`.
- **NO usar Button com a contenidor d'una "card clickable".** Usa l'enfocament d'àrea clickable amb un link wrapper.

## 3. Variants i estats

### Variants (per intenció comunicativa, no per color)

| Variant | Quan usar | Exemple |
|---|---|---|
| `primary` | L'acció principal d'una vista. **Una sola per pantalla.** | "Desa canvis", "Crea programa" |
| `secondary` | Acció complementària a la primary | "Cancel·la", "Tornar enrere" |
| `ghost` | Acció terciària, baixa prominència visual | "Veure més detalls" |
| `danger` | Acció destructiva o irreversible | "Eliminar episodi", "Tancar emissió" |

**Regla d'or sobre `primary`:** Una sola pantalla, una sola acció primary. Si tens dues accions igualment importants, una és secondary. Si tens tres botons primary a la mateixa pantalla, l'usuari no sap on mirar.

### Mides

| Mida | Quan usar |
|---|---|
| `sm` | Toolbars denses, filtres, taules. Mai aïllat. |
| `md` | Mida per defecte. Si no penses, és aquesta. |
| `lg` | CTA principal de pàgina (landings, onboarding, primer ús) |

**NO inventis** mides intermèdies. Si la mida `md` no encaixa, revisa la jerarquia visual de la pàgina abans d'inventar `md+`.

### Estats

Tot Button ha de suportar:

- `default` — estat normal
- `hover` — cursor a sobre (només dispositius punter)
- `focus` — navegació amb teclat, ha de ser **visible amb contrast 3:1 com a mínim**
- `active` — premut (transitori, <200ms)
- `disabled` — no interactuable, semàntica `aria-disabled="true"`
- `loading` — operació en curs, mostra spinner + `aria-busy="true"`

L'estat `disabled` cal usar-lo amb cautela: si pots desactivar un botó, valora si en el seu lloc deuries explicar **per què** no es pot prémer. Un botó disabled sense explicació és frustrant.

## 4. Props / API (contracte conceptual)

Aquesta és la API conceptual. Cada stack la implementa amb la seva sintaxi (vegeu mappings).

| Prop | Tipus | Default | Notes |
|---|---|---|---|
| `variant` | `'primary' \| 'secondary' \| 'ghost' \| 'danger'` | `'secondary'` | Per intenció, no per color |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Sense mides intermèdies |
| `disabled` | `boolean` | `false` | Inclou `aria-disabled` automàticament |
| `loading` | `boolean` | `false` | Mostra spinner + `aria-busy` |
| `iconLeft` | `IconName` | — | Icona abans del text |
| `iconRight` | `IconName` | — | Icona després del text |
| `onClick` | `(event) => void` | — | Handler de l'acció |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | **Sempre explícit**. Default browser és `submit`, perillós. |
| `children` | `string` | — | El text del botó. Veure regles de copy. |

### Regles de copy del text del botó

- **Verb d'acció primer**: "Desa canvis", no "Canvis desats"
- **Concís**: 1-3 paraules quan possible
- **Específic**: "Elimina episodi", no només "Elimina"
- **No repeteixis el context**: si ja estem a "Crear programa", el botó és "Crea", no "Crea programa nou"
- **Català, no anglès**: "Desa", no "Save", excepte si hi ha decisió de producte explícita

## 5. Regles d'accessibilitat (WCAG 2.2 AA — no negociables)

- **Element semàntic**: sempre `<button>`, mai `<div>` amb `onClick`. Veure errors típics a la secció 6.
- **Text accessible**: si el botó només té icona, cal `aria-label` descriptiu (ex: `aria-label="Tanca modal"`)
- **Contrast del text**: mínim 4.5:1 contra el fons (3:1 si text gran ≥18pt)
- **Contrast del focus ring**: mínim 3:1 contra el fons adjacent
- **Mida mínima del target**: 24×24px (WCAG 2.2). Recomanem 44×44px per a interfícies mòbils.
- **Estat `loading`**: cal `aria-busy="true"` i mantenir la mida (no pot encongir-se quan apareix el spinner)
- **Estat `disabled`**: usar `aria-disabled="true"` en lloc de l'atribut HTML `disabled` si necessites que sigui focusable per donar feedback contextual ("per què està desactivat")
- **No usis només color** per comunicar estat (ex: si `danger` només és vermell, daltònics no ho perceben — afegeix icona o text)

## 6. Errors típics que la IA fa

**Aquesta és la secció que evita les regressions més habituals.** Si veieu la IA fent algunes d'aquestes, és que ha ignorat la skill.

| Error | Per què passa | Què hauria de fer |
|---|---|---|
| Generar `<div onClick={...}>` en lloc de `<button>` | Confusió amb patrons d'apps que usen divs clickables | Sempre `<button>` semàntic |
| Inventar variant "tertiary" o "outline" | Coneixement general de DS de mercat | Usar les 4 variants oficials |
| Posar dos botons `primary` a la mateixa pantalla | No té context jeràrquic | Un `primary`, la resta `secondary` o `ghost` |
| Hardcodejar colors (`background: #ff0000`) | Pràctica habitual sense DS | Usar tokens del DS (`color.feedback.danger`) |
| Hardcodejar mides en píxels (`padding: 16px`) | Costum visual | Usar tokens (`space.4`) |
| Ometre `type="button"` en botons dins de form | Default HTML poc conegut | **Sempre** explicitar el type |
| Posar text llarg ("Fes click aquí per desar els canvis") | Còpia conversacional | Verb + objecte concret |
| Usar `aria-label` quan ja hi ha text visible | Sobre-aplicació d'aria | `aria-label` només per botons-només-icona |
| Treure el `:focus` outline (`outline: none`) sense substitut visible | Costum CSS antic | Mantenir focus visible amb contrast 3:1 |
| Generar botó disabled sense explicar per què | Implementació mecànica | Tooltip o text adjacent que ho expliqui |

---

## Tokens que aquest component consumeix

```
color.action.primary.bg
color.action.primary.fg
color.action.primary.hover
color.action.secondary.bg
color.action.secondary.fg
color.action.secondary.hover
color.action.ghost.bg (transparent)
color.action.ghost.fg
color.action.ghost.hover
color.feedback.danger.bg
color.feedback.danger.fg
color.feedback.danger.hover

color.text.disabled
color.bg.disabled

space.2 (padding sm)
space.3 (padding md)
space.4 (padding lg)

radius.md
font.body.weight.semibold
font.body.size.sm
font.body.size.md
font.body.size.lg

duration.fast (transicions hover)
focus.ring.color
focus.ring.width
```

Tots els tokens estan definits a `tokens/tokens.json`.

## Què queda fora d'aquesta skill

Cobrim explícitament el 80% del cas Button. Aquests casos específics queden fora i tenen skill pròpia (existent o futura):

- `IconButton` (botó només icona, sense text) → `components/icon-button/`
- `ButtonGroup` (grup de botons connectats) → `components/button-group/`
- `MenuButton` (botó que obre un menú dropdown) → `components/menu-button/`
- `ToggleButton` (botó amb estat persistent) → `components/toggle-button/`

Si veus la IA intentant resoldre un d'aquests amb el Button bàsic, és senyal que cal una skill nova, no estirar aquesta.
