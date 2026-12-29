# <img src="icon.png" alt="" width="40" align="top"> Unlit OLED Theme

[![Visual Studio Marketplace Installs](https://vsmarketplacebadges.dev/installs-short/monosans.unlit.svg?label=Visual%20Studio%20Marketplace%20installs&logo=visualstudio)](https://marketplace.visualstudio.com/items?itemName=monosans.unlit)
[![Open VSX Downloads](https://img.shields.io/open-vsx/dt/monosans/unlit?label=Open%20VSX%20downloads&logo=vscodium)](https://open-vsx.org/extension/monosans/unlit)

Pure black Visual Studio Code themes, one for each kind of OLED screen: QD-OLED, WOLED and the OLED or AMOLED in laptops. The background pixels are off, and the text is soft enough to read all day.

![Unlit QD-OLED with a Python file open](images/unlit-qd-oled.png)

## Installation

1. Install the extension from the [Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=monosans.unlit) or [Open VSX](https://open-vsx.org/extension/monosans/unlit).
2. Press `Ctrl+K Ctrl+T` (`Cmd+K Cmd+T` on macOS).
3. Pick a theme.

## Which theme to pick

| Your screen                                                                  | Theme               |
| ---------------------------------------------------------------------------- | ------------------- |
| Monitor or TV with a QD-OLED panel                                           | `Unlit QD-OLED`     |
| Monitor or TV with a WOLED panel, including Tandem WOLED and LG's RGB stripe | `Unlit WOLED`       |
| Laptop or tablet with any OLED screen                                        | `Unlit Laptop OLED` |

Laptops and tablets have their own kind of panel, RGB OLED, which is neither QD-OLED nor WOLED. It is often sold as AMOLED or Tandem OLED.

Not sure what your monitor has? The panel type is in most reviews. Until you know, any of the three works on any OLED screen.

<details>
<summary>Compare the three themes</summary>

`Unlit QD-OLED`:

![Unlit QD-OLED with a list of suggestions open](images/unlit-qd-oled-suggestions.png)

`Unlit WOLED`:

![Unlit WOLED with a list of suggestions open](images/unlit-woled-suggestions.png)

`Unlit Laptop OLED`:

![Unlit Laptop OLED with a list of suggestions open](images/unlit-laptop-oled-suggestions.png)

</details>

## What each theme does for its screen

The three look alike on purpose. They differ where the screens do:

| Theme               | What the screen does                                                | What the theme does                                           |
| ------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------- |
| `Unlit QD-OLED`     | Light in the room makes black look gray, and thin lines disappear   | Brighter borders and popups                                   |
|                     | Colors are the most saturated                                       | The softest accents                                           |
| `Unlit WOLED`       | Very dark grays can show vertical bands                             | Black popups with a border, an outline instead of a gray line |
|                     | With a white subpixel, saturated colors are dimmer than white       | The lightest accents                                          |
| `Unlit Laptop OLED` | Pixels are slow to go from black to very dark gray, which can smear | No very dark grays                                            |
|                     | Text is small and the glass often reflects                          | Brighter text, comments and line numbers                      |

There is no theme for each panel generation, such as QD-OLED 3 or 4. Generations differ mostly in brightness and subpixel layout, and a theme can't change either.

## What they share

- **Black is `#000000`.** The editor, side bar, panel, terminal, tabs, title bar and status bar all use it, so most of the window is off.
- **Little light in the places that never change.** The title bar, status bar and badges have muted text and no bright fills, because a still, bright area is what wears an OLED screen unevenly.
- **No pure white in code.** Text is light gray, so it glows less on black.
- **Thin borders instead of gray panels.** You can still tell where the side bar ends and the editor starts.

Every theme also has to pass contrast checks: at least 7:1 for text and 4.5:1 for comments and syntax colors.

## Colored edges on text

Many OLED monitors have an unusual subpixel layout, which leaves colored edges on letters. Colors in a theme can't fix that, but this may help. On Windows and Linux, VS Code may smooth text for the subpixel layout of an LCD. To turn that off:

1. Run **Preferences: Configure Runtime Arguments** from the Command Palette.
2. Add `"disable-lcd-text": true`.
3. Quit VS Code and open it again.

Compare both ways on your screen, because some people find the default sharper.

## Unlit outside VS Code

My builds of [dwm](https://github.com/monosans/dwm), [dmenu](https://github.com/monosans/dmenu) and [st](https://github.com/monosans/st) use the colors of `Unlit QD-OLED`.

## Changing a color

Override any color in `settings.json`. The brackets limit it to one theme:

```json
"workbench.colorCustomizations": {
  "[Unlit QD-OLED]": { "editorCursor.foreground": "#83BDF8" }
},
"editor.tokenColorCustomizations": {
  "[Unlit QD-OLED]": { "comments": "#9E9E9E" }
}
```

If something is hard to read or has the wrong color, please [open an issue](https://github.com/monosans/unlit-vscode/issues/new/choose).

## License

[MIT](https://github.com/monosans/unlit-vscode/blob/main/LICENSE)
