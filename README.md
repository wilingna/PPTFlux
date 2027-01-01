**English** · [中文](README.zh-CN.md)

# PPTFlux

**Paste your notes. Present the deck.**

PPTFlux turns raw material into an animated HTML deck, all in one web page. The deck is a file you own: change a sentence, re-render, or open the HTML and change anything.

👉 **[Open PPTFlux](https://wilingna.github.io/PPTFlux/)**

![Chinese Ink](docs/screenshots/chinese-ink.png)

![Dunhuang](docs/screenshots/dunhuang.png)

<sub>Sample decks with made-up content.</sub>

## Two styles you won't find elsewhere

- **Chinese Ink.** Misty ridges, a brush circle for the number that matters, bamboo slips for next steps
- **Dunhuang.** Painted ceilings, halos and flying ribbons, in the colors of the cave murals

Both are designed by hand. The model only writes the words, so every deck comes out right, and drawing the slides costs nothing.

## How to use it

1. Open the page and paste an [OpenRouter](https://openrouter.ai/settings/keys) key
2. Add your notes, or drop in PDF, Word, Excel, PPTX or images
3. Pick a style and generate
4. Edit the text, re-render, then present, print to PDF or download

To run it on your own computer, download this repo and double-click `index.html`.

## What happens inside

```
Your notes
  -> Understand   what the audience cares about, what to cut
  -> Structure    one question per slide
  -> Write        conclusion first, no filler
  -> Render       a single HTML file
```

One job per step. Numbers have to come from your notes. If something is missing, the slide says so instead of making it up.

## More styles

Bold Signal, Dark Botanical, Creative Voltage, Notebook Tabs, Swiss Modern, Electric Studio, Neon Cyber, Paper & Ink, Vintage Editorial and Pastel Geometry. For these, a model draws each slide, which takes longer and costs more.

## Your data

Your key stays in your browser. Your notes go to OpenRouter and nowhere else. The one exception is **Share**: it asks first, then uploads the finished deck so others can open the link.

## Good to know

- It doesn't export to PowerPoint. The output is HTML on purpose
- It uses the latest Claude Sonnet. To change that, edit `MODEL` in `index.html`

## Credits

The slide system and most of the styles are adapted from [frontend-slides](https://github.com/zarazhangrui/frontend-slides) by Zara Zhang (MIT, see [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md)). Chinese Ink and Dunhuang were drawn for PPTFlux.

---

## License

MIT
