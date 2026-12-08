# omaglyph

The [Omarchy](https://omarchy.org) menu button, with a symbol and colouring of your choice.

![The omaglyph picker](preview.png)

Keep the Omarchy logo or swap it for one of 160 symbols, and colour it three ways:

- **Plain** – the bar's normal text colour, like the stock button.
- **Accent** – the theme's accent colour.
- **Gradient** – the theme's own active-window-border gradient, so the button matches your window borders. Themes without one get a gradient built from their palette.

Both follow the theme: switch themes and the button changes with it.

![Symbols in the bar](docs/bar.png)

## Symbols

Twelve groups: the Omarchy logo, heraldry, arcana, alchemy, sky, runes, Egypt, creatures, nature, science, play and Linux. Besides the usual skulls and rockets there are alchemical signs, Elder Futhark runes, Egyptian hieroglyphs, and the symbols for Chiron, Lilith, Eris and Sedna.

Nothing is bundled. Every symbol comes from a font Omarchy already installs: the Omarchy logo font, JetBrainsMono Nerd Font, and the Noto symbol fonts.

Want something that isn't listed? Paste any single character into the field at the bottom of the picker, such as an icon copied from the [Nerd Fonts cheat sheet](https://www.nerdfonts.com/cheat-sheet).

## Install

```
omarchy plugin add https://github.com/elwoodradley/omarchy-omaglyph --enable --yes &&
omarchy bar move io.github.elwoodradley.omaglyph --before omarchy.menu &&
omarchy plugin disable omarchy.menu
```

The last line hides the stock menu button, since omaglyph does the same job.

## Use

| Click | Does |
| --- | --- |
| Left | Opens the Omarchy menu |
| Right | Opens a terminal |
| Middle | Opens the picker |

On a trackpad, a middle click is a **three-finger tap**. No middle button or three-finger tap? `omarchy-shell omaglyph toggle` opens the picker too, and you can bind that to a key.

In the picker, hover a symbol or a colouring to preview it on the bar, and click to keep it. Arrow keys move, Enter chooses, Tab changes the colouring, Escape closes.

## Remove

```
omarchy plugin enable omarchy.menu --before io.github.elwoodradley.omaglyph
omarchy plugin remove io.github.elwoodradley.omaglyph --yes
```

## Privacy

omaglyph reads the current theme's `colors.toml` to find its gradient. It makes no network requests and runs no programs other than the two the stock button runs: the Omarchy menu and your terminal.

## Development

```
node tests/model.test.js
```

After editing the QML, restart the shell (`omarchy restart shell`) to be sure the new files are loaded.

## License

[MIT](LICENSE)
