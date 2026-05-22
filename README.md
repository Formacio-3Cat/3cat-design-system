# 3Cat Design System

Repositori viu del Design System de 3Cat. **No és Figma.** És la **traducció** del Design System a un format que la IA i les persones puguin consumir directament al moment de generar codi.

## Estructura

```
3cat-design-system/
├── tokens/
│   └── tokens.json              Font única de veritat (colors, espais, mides...)
├── components/
│   └── button/                  Un component, una carpeta
│       ├── button.skill.md      ← La SKILL (la teoria del DS)
│       ├── button.react.md      Mapping a React/TS
│       ├── button.html.md       Mapping a HTML/CSS pur
│       └── button.telerik.md    Mapping a .NET + Telerik
├── templates/
│   └── component.skill.template.md   Plantilla per nous components
└── examples/
    └── react/                   Implementació funcional de referència
        ├── Button.tsx
        ├── Button.css
        └── tokens.css
```

## Què és cada cosa

### Tokens (`tokens/tokens.json`)

La **font única de veritat** del DS. Tots els valors visuals (colors, espais, radius, tipografies, durades) viuen aquí en format estàndard (Design Tokens Community Group). Tots els stacks els consumeixen — React via CSS variables, HTML igual, Telerik via overrides del tema.

**Si penses afegir un valor visual nou en algun lloc, primer mira si hi és aquí.**

### Skills de component (`*.skill.md`)

El cor del repo. Cada component del DS té una skill que descriu:

1. Quan usar-lo
2. Quan NO usar-lo ← la més important
3. Variants i estats
4. API / Props
5. Regles d'accessibilitat
6. Errors típics que la IA fa

La skill **no és codi**. És **una descripció prou exhaustiva perquè un model d'IA pugui generar codi conforme al DS** sense haver de mirar Figma.

### Mappings (`*.react.md`, `*.html.md`, `*.telerik.md`)

Per a cada component, com s'implementa a cada stack. La skill principal (`*.skill.md`) és **agnòstica del stack**; els mappings són els passos concrets a cada tecnologia.

### Plantilla (`templates/component.skill.template.md`)

Per crear noves skills quan afegim un component. Copia-la i omple-la. Té recordatoris a la part final perquè no et deixis res important.

### Exemples (`examples/`)

Implementacions funcionals de referència. Pots copiar-les directament als teus repos. Cap dependència externa.

## Com es consumeixen aquestes skills

### Des de VS Code amb Copilot (Bloc 2 de la formació)

Posa el repo dins de `.github/skills/` a un altre repo, o sincronitza el contingut amb una GitHub Action. La skill apareixerà disponible per a Copilot a tot el workspace.

Exemple de configuració al repo `3cat-shows-web`:

```
3cat-shows-web/
├── .github/
│   └── skills/
│       └── 3cat-design-system/    ← clonat o sincronitzat
└── src/
```

### Des de qualsevol IDE amb suport MCP (Bloc 3 de la formació)

Es pot crear un MCP server que exposi les skills com a tools. Llavors funciona també a Visual Studio 2022 i altres clients MCP.

## Com afegir un component nou

1. Crear una carpeta `components/<nom-component>/`
2. Copiar `templates/component.skill.template.md` com a `<nom-component>.skill.md`
3. Omplir les 6 seccions (la 2 i la 6 són les més importants — no les saltis)
4. Afegir mappings (`<nom>.react.md`, etc.) si el component s'implementa a múltiples stacks
5. Si calen tokens nous, afegir-los a `tokens/tokens.json` primer
6. PR. Reviewat per l'equip UX/UI.

## Filosofia

**No tradueixim Figma literalment.** Tradueixim la **intenció** del DS — quan usar cada cosa, quan no, quins límits són flexibles i quins no. Si una IA llegeix la skill i genera codi consistent, hem fet bé la feina. Si la IA es desvia, és que la skill no és prou clara — **el bug és a la skill, no a la IA**.

## Components disponibles

| Component | Estat | React | HTML | Telerik |
|---|---|---|---|---|
| Button | ✅ Stable | ✅ | ✅ | ✅ |
| IconButton | ⏳ Pendent | — | — | — |
| Input | ⏳ Pendent | — | — | — |
| Select | ⏳ Pendent | — | — | — |
| ProgramCard | ⏳ Pendent (domini 3Cat) | — | — | — |
| ChannelBadge | ⏳ Pendent (domini 3Cat) | — | — | — |
| LiveIndicator | ⏳ Pendent (domini 3Cat) | — | — | — |
