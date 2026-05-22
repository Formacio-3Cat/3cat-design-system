---
name: <NAME>
description: <One-sentence description starting with what the component is for. Use this skill whenever generating, reviewing, or modifying a <name> in any 3Cat product.>
applies-to: components/<name>
last-updated: YYYY-MM-DD
owners: equip-uxui
---

# <ComponentName>

<One paragraph explaining what this component is and why it exists in the DS.>

Per a la implementació concreta a cada stack, consulta:

- `<name>.react.md` — React + TypeScript
- `<name>.html.md` — HTML + CSS pur
- `<name>.telerik.md` — .NET + Telerik UI

---

## 1. Quan usar-lo

<Describe the legitimate use cases. Start with the question the user should ask themselves to know if this is the right component.>

Casos d'ús legítims:

- ...
- ...
- ...

## 2. Quan NO usar-lo

<The most important section. List the negative space — when this component is NOT the right choice and what to use instead.>

- **NO usar <Component>**...
- **NO usar <Component>**...
- **NO usar <Component>**...

## 3. Variants i estats

### Variants

| Variant | Quan usar | Exemple |
|---|---|---|
| ... | ... | ... |

### Mides

| Mida | Quan usar |
|---|---|
| ... | ... |

### Estats

- `default` — ...
- `hover` — ...
- `focus` — ha de ser **visible amb contrast 3:1 com a mínim**
- `active` — ...
- `disabled` — semàntica `aria-disabled="true"`
- (altres estats específics)

## 4. Props / API

| Prop | Tipus | Default | Notes |
|---|---|---|---|
| ... | ... | ... | ... |

## 5. Regles d'accessibilitat (WCAG 2.2 AA)

- **Element semàntic**: ...
- **Text accessible**: ...
- **Contrast**: mínim 4.5:1 contra el fons (3:1 si text gran o gràfics)
- **Mida mínima del target**: 24×24px (WCAG 2.2)
- (altres regles específiques del component)

## 6. Errors típics que la IA fa

| Error | Per què passa | Què hauria de fer |
|---|---|---|
| ... | ... | ... |

---

## Tokens que aquest component consumeix

```
<list of tokens from tokens.json>
```

## Què queda fora d'aquesta skill

- ...
- ...

---

## Notes per a l'autor de la skill

1. **Si la secció 2 (NO usar) és curta, no has acabat.** És la més important.
2. **Si la secció 6 (errors típics) és buida, no has acabat.** Cal observar la IA almenys una iteració per omplir-la.
3. **Si has hardcodejat colors o píxels en algun lloc, no has acabat.** Tot a tokens.
4. **No copies estructura de Figma literalment.** La IA no veu Figma, només llegirà aquest fitxer.
