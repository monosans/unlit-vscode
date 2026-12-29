# <img src="icon.png" alt="" width="40" align="top"> Unlit OLED Theme

[![Visual Studio Marketplace Installs](https://vsmarketplacebadges.dev/installs-short/monosans.unlit.svg?label=Visual%20Studio%20Marketplace%20installs&logo=visualstudio)](https://marketplace.visualstudio.com/items?itemName=monosans.unlit)
[![Open VSX Downloads](https://img.shields.io/open-vsx/dt/monosans/unlit?label=Open%20VSX%20downloads&logo=vscodium)](https://open-vsx.org/extension/monosans/unlit)

Pure black Visual Studio Code themes for OLED screens: QD-OLED, WOLED, Tandem OLED and the AMOLED in laptops. The background pixels are off, and the text is soft enough to read all day.

![Unlit OLED with a Python file open](images/unlit-oled.png)

## Installation

1. Install the extension from the [Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=monosans.unlit) or [Open VSX](https://open-vsx.org/extension/monosans/unlit).
2. Press `Ctrl+K Ctrl+T` (`Cmd+K Cmd+T` on macOS).
3. Pick a theme.

## Which theme to pick

It is one theme in three brightness levels. Start with `Unlit OLED`, and switch if the text is too dim or too bright for you.

| Theme               | Text and borders | Good for                                                                       |
| ------------------- | ---------------- | ------------------------------------------------------------------------------ |
| `Unlit OLED`        | Medium           | Most screens and rooms                                                         |
| `Unlit OLED Bright` | Brighter         | A well-lit room, above all on a QD-OLED, where the light makes black look gray |
| `Unlit OLED Dim`    | Dimmer           | A dark room, where bright letters glow                                         |

<details>
<summary>Unlit OLED Bright</summary>

![Unlit OLED Bright with a Python file open](images/unlit-oled-bright.png)

</details>

<details>
<summary>Unlit OLED Dim</summary>

![Unlit OLED Dim with a Python file open](images/unlit-oled-dim.png)

</details>

To switch between two of them together with the system's light and dark mode:

```json
"window.autoDetectColorScheme": true,
"workbench.preferredLightColorTheme": "Unlit OLED Bright",
"workbench.preferredDarkColorTheme": "Unlit OLED Dim"
```

## What makes it fit an OLED screen

- **Black is `#000000`.** The editor, side bar, panel, terminal, tabs, title bar and status bar all use it, so most of the window is off.
- **Little light in the places that never change.** The title bar, status bar and badges have muted text and no bright fills, because a still, bright area is what wears an OLED screen unevenly.
- **No pure white in code.** Text is `#CCCCCC` in the main theme.
- **Soft colors.** Many OLED monitors show more saturated colors than the web standard. Unlit's colors are mild to begin with, so they don't turn neon.
- **Thin borders instead of gray panels.** You can still tell where the side bar ends and the editor starts.

Every theme also has to pass contrast checks: at least 7:1 for text and 4.5:1 for comments and syntax colors.

## Your panel

There is no theme for each panel generation, because colors can't fix what differs between them. This does help:

| Panel                                     | What you may notice                                          | What to do                                                                       |
| ----------------------------------------- | ------------------------------------------------------------ | -------------------------------------------------------------------------------- |
| QD-OLED with a triangular subpixel layout | Colored edges on text, and black that looks gray in daylight | Use `Unlit OLED Bright` by day, and try [grayscale text](#colored-edges-on-text) |
| WOLED with a white subpixel               | Colored edges on text                                        | Try [grayscale text](#colored-edges-on-text)                                     |
| QD-OLED or WOLED with an RGB stripe       | Text as sharp as on an LCD of the same resolution            | Nothing                                                                          |
| Laptop OLED and AMOLED                    | Usually sharp text, thanks to the high pixel density         | Nothing                                                                          |

### Colored edges on text

On Windows and Linux, VS Code may smooth text for the subpixel layout of an LCD. To turn that off:

1. Run **Preferences: Configure Runtime Arguments** from the Command Palette.
2. Add `"disable-lcd-text": true`.
3. Quit VS Code and open it again.

Compare both ways on your screen, because some people find the default sharper.

## Changing a color

Override any color in `settings.json`. The brackets limit it to one theme:

```json
"workbench.colorCustomizations": {
  "[Unlit OLED]": { "editorCursor.foreground": "#83BDF8" }
},
"editor.tokenColorCustomizations": {
  "[Unlit OLED]": { "comments": "#9E9E9E" }
}
```

If something is hard to read or has the wrong color, please [open an issue](https://github.com/monosans/unlit-vscode/issues/new/choose).

## License

[MIT](https://github.com/monosans/unlit-vscode/blob/main/LICENSE)
