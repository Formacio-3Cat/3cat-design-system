# Button — .NET + Telerik UI mapping

Implementació del component Button al stack .NET amb Telerik UI for Blazor / Telerik UI for ASP.NET Core. Per a l'intranet i eines internes de 3Cat. Aplica les regles de `button.skill.md`.

## Quan usar aquest stack

- Intranet de gestió de programes i emissió
- Eines internes de l'equip de continguts
- Backoffice administratiu

Per a productes públics (web, app), usa el mapping React (`button.react.md`).

## El component base de Telerik

Telerik UI ja ofereix un component Button. **No reinventem la roda — el wrappem.** L'objectiu d'aquesta skill és que la IA configuri correctament el `TelerikButton` respectant el nostre DS.

## Sintaxi (Blazor)

```razor
<TelerikButton OnClick="@OnSaveClick"
               ThemeColor="@ThemeConstants.Button.ThemeColor.Primary"
               Size="@ThemeConstants.Button.Size.Medium"
               FillMode="@ThemeConstants.Button.FillMode.Solid">
    Desa canvis
</TelerikButton>
```

## Mapping de variants DS → Telerik

| DS Variant | Telerik `ThemeColor` | Telerik `FillMode` |
|---|---|---|
| `primary` | `Primary` | `Solid` |
| `secondary` | `Base` | `Outline` |
| `ghost` | `Base` | `Flat` |
| `danger` | `Error` | `Solid` |

## Mapping de mides

| DS Size | Telerik `Size` |
|---|---|
| `sm` | `Small` |
| `md` | `Medium` |
| `lg` | `Large` |

## Estats

```razor
<!-- Disabled -->
<TelerikButton Enabled="false">Desa canvis</TelerikButton>

<!-- Loading -->
<TelerikButton OnClick="@OnSaveClick" Enabled="@(!_isSaving)">
    @if (_isSaving)
    {
        <TelerikLoader Size="@ThemeConstants.Loader.Size.Small" Type="@LoaderType.Pulsing" />
    }
    else
    {
        <span>Desa canvis</span>
    }
</TelerikButton>
```

## Tema custom de 3Cat

Telerik permet sobreescriure el tema. Per garantir que el `TelerikButton` segueix els nostres tokens:

- Crear `wwwroot/css/3cat-telerik-overrides.css` amb les variables CSS del DS
- Els colors `Primary`, `Error`, etc. han d'apuntar als nostres tokens
- Important: NO sobreescriure component-by-component, sinó al nivell de tokens del tema

Veure exemple a `examples/telerik/3cat-telerik-overrides.css` (pendent — a generar en el futur).

## Regles específiques del stack Telerik

- **NO usar `RadzenButton`, `MudButton` o altres llibreries paral·leles** — el stack és Telerik UI, mantenim consistència
- **NO usar `<button>` HTML pur** dins de l'intranet — sempre `<TelerikButton>` per coherència visual i d'accessibilitat
- **`Enabled` no `Disabled`** — Telerik usa boolean positiu per defecte
- **Per accessibilitat**: Telerik ja gestiona `aria-busy` i `aria-disabled` automàticament si fem servir els props correctes
- **Localització**: el text del botó ha de venir de les Resources (.resx) per i18n, no hardcodejat

## Errors específics del stack Telerik

| Error | Solució |
|---|---|
| Usar `MudButton` o altres lib | Sempre `TelerikButton` |
| ThemeColor hardcodejat (ex: `"#ff0000"`) | Usar `ThemeConstants.Button.ThemeColor` |
| Text hardcodejat sense Resources | Vincular a `.resx` per i18n |
| Combinar `<TelerikButton>` i `<button>` HTML a la mateixa pantalla | Mai. Trencar consistència. |
| Spinner que canvia mida del botó | Posar mida fixa via CSS override |
