# Foundation: Galactic Frontier — Tactical Notebook

An English-language interactive guide, tier list, and tactical reference web app for **Foundation: Galactic Frontier** (FunPlus), ready for one-click deployment on **Vercel**.

## Features

- **Beginner's Progression Roadmap**: Interactive 6-step first-hour checklist with `localStorage` persistence.
- **Combat Triangle & Fleet Simulator**: Interactive visualizer for **Beam > Kinetic > Ion > Beam** (+5% counter bonus) and endgame flagship cores.
- **Champions Database & Meta Tier List**: Searchable and filterable database (`SSS`, `S`, `A`, `B`) with Space Combat and Ground Combat breakdowns.
- **Mothership, Landing Combat & Guild Wars**: Build-order guide (Energy Core priority, Survival cabins, Ice/Metal Shards), 3-hero landing micro tips, Trade Route Defense, and Star/Planet Port occupation rules.
- **Active Gift Codes**: One-click copy-to-clipboard codes and step-by-step redemption instructions.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Deploy to Vercel

1. Push this repository to GitHub (`https://github.com/Dokhacgiakhoa/Foundation-Galactic-Frontier-Notebook`).
2. Import the repository in [Vercel](https://vercel.com/new).
3. Vercel automatically detects Vite (`vercel.json` is included):
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy**.
