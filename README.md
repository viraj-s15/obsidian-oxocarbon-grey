# Oxocarbon Grey for Obsidian

A dark Obsidian theme with the [Oxocarbon Grey](https://github.com/viraj-s15/oxocarbon-grey) palette, which is based on the original [Oxocarbon](https://github.com/nyoom-engineering/oxocarbon.nvim) theme.

![Oxocarbon Grey in Obsidian](images/preview.png)

## What it changes

- The tab bar, title bar, sidebar buttons, status bar and ribbon stay hidden until you move the pointer over them.
- All backgrounds use one flat grey, `#1b1c1f`.
- Folders get coloured icons, and files get icons for their type.
- Each heading has a coloured bar before it.

Install the [Style Settings](https://github.com/mgmeyers/obsidian-style-settings) plugin to turn these changes on or off.

## Install

1. Open Settings, then Appearance, and click Manage next to Themes.
2. Search for Oxocarbon Grey, then install and use it.
3. Reset the accent colour in Appearance, because a custom accent replaces the blue of the theme.

## Contributing

The build makes `theme.css` from the files in `src/`, so do not edit `theme.css`.

1. Run `npm install`.
2. Edit the files in `src/`.
3. Run `npm run build`.
4. Run `npm run check` to run the tests and the CSS lint.

## Licence

MIT. The notices for the oxocarbon.nvim palette (MIT) and the Lucide icons (ISC) are in `NOTICE`.
