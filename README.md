# tokyo-night-calculator
Tokyo Night themed calculator with magnetic buttons, 3D tilt, and an animated glow border. Pure HTML/CSS/JS, no dependencies.

# 計算機 // tokyo-night calculator

A calculator that doesn't look like every other calculator.
Glassy dark UI, animated conic-gradient border, magnetic
buttons that pull toward your cursor, and a 3D tilt on hover.
Built with plain HTML/CSS/JS — no frameworks, no dependencies.

![theme](https://img.shields.io/badge/theme-tokyo--night-7aa2f7?style=flat-square)
![stack](https://img.shields.io/badge/stack-HTML%20%2F%20CSS%20%2F%20JS-bb9af7?style=flat-square)
![deps](https://img.shields.io/badge/dependencies-none-9ece6a?style=flat-square)

## Preview

> add a screenshot or gif here — `docs/preview.png`

## Features

- **Magnetic buttons** — each key pulls toward the cursor
  inside a 70px radius, then springs back on mouse leave
- **3D tilt** — the whole calculator rotates toward your
  mouse position for a subtle parallax feel
- **Animated glow border** — a conic gradient spins around
  the frame using `@property` for smooth angle interpolation
- **Full keyboard support** — numbers, `+ - * /`, `Enter`,
  `Backspace`, `Esc`
- **Standard operator chaining** — `12 + 8 * 2 =` behaves
  like a normal calculator, not a strict scientific one
- **Responsive** — scales down cleanly on mobile

## Tech

| | |
|---|---|
| Structure | Semantic HTML, CSS Grid for the keypad |
| Styling | Vanilla CSS, Tokyo Night palette, `@property` for the animated border |
| Logic | Vanilla JS, no build step, no libraries |
| Font | [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) via Google Fonts |

## Run it

No build step. Clone and open the file.

```bash
git clone https://github.com/nindekararyan-pixel/tokyo-night-calculator.git
cd tokyo-night-calculator
open index.html   # or just drag it into a browser
```

## File structure

```
├── index.html    # markup + grid layout
├── style.css     # tokyo-night theme, animations
└── script.js     # calculator logic + magnetic effect
```

## Color palette

| Token | Hex | Used for |
|---|---|---|
| `--bg-deep` | `#13141f` | page background |
| `--surface` | `#24283b` | panel background |
| `--fg` | `#c0caf5` | display text |
| `--blue` | `#7aa2f7` | accent / focus |
| `--purple` | `#bb9af7` | function keys |
| `--orange` | `#ff9e64` | operator keys |
| `--green` | `#9ece6a` | equals key |

## License

MIT — do whatever you want with it.