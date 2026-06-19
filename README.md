# GitHub Relationship Graph

> A geek-style interactive technology graph visualization that maps **422 open-source projects, libraries, frameworks, tools, platforms, languages, and compilers** into a 4-layer nested classification with both **2D force-directed** and **3D spatial** views.

Built for engineers who want to *see* how the open-source ecosystem connects — domains → categories → sub-categories → individual nodes — with neon-on-dark aesthetics, monospace typography, and full camera/zoom control.

---

## Table of Contents

- [Highlights](#highlights)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Interface Guide](#interface-guide)
  - [Header](#header)
  - [Left Sidebar — Search · Filter · Control · Color](#left-sidebar--search--filter--control--color)
  - [Center Canvas — 2D / 3D Graph](#center-canvas--2d--3d-graph)
  - [Right Sidebar — Node Info · Top Projects](#right-sidebar--node-info--top-projects)
- [Data Model](#data-model)
- [Color System](#color-system)
- [Keyboard & Mouse](#keyboard--mouse)
- [Configuration](#configuration)
- [License](#license)

---

## Highlights

- **422 nodes / thousands of edges** — real open-source projects (Next.js, Strapi, n8n, Mattermost, Nextcloud, …) plus languages, compilers, frameworks, libraries, tools, and platforms.
- **4-layer nested classification** — `Domain → L1 → L2 → L3 → Node` — every top-level domain contains at least four nesting levels.
- **Dual rendering modes**
  - **2D** — D3.js force-directed graph with pan / zoom / click-to-focus.
  - **3D** — Three.js + react-three-fiber scene with XYZ axes, camera HUD, and orbit controls.
- **Edge relationship labels** — toggle visibility, set color, font size, and a minimum-weight filter so only meaningful edges are annotated.
- **Independent node-label settings** — separate color and show/hide from node fill.
- **Locate / focus** — click the crosshair on any node (or use `RESET VIEW`) to animate the camera to it in both 2D and 3D.
- **Geek UI** — dark slate canvas, cyan/magenta neon accents, uppercase tracked monospace labels, border-only buttons.

---

## Tech Stack

| Layer        | Library                                                     |
| ------------ | ----------------------------------------------------------- |
| Framework    | React 18 + TypeScript 5.8                                   |
| Build        | Vite 6                                                      |
| 2D rendering | d3 v7 (`d3-force`, `d3-zoom`, `d3-selection`)               |
| 3D rendering | three 0.184 + `@react-three/fiber` + `@react-three/drei`    |
| 3D physics   | `d3-force-3d`                                               |
| State        | Zustand 5                                                   |
| Styling      | Tailwind CSS 3                                              |
| Icons        | lucide-react                                                |

---

## Project Structure

```
src/
├── components/
│   ├── Header.tsx          Top bar with title + 2D/3D toggle
│   ├── SearchBar.tsx       Fuzzy node search with focus-on-select
│   ├── FilterPanel.tsx     Domain / type / weight filters
│   ├── ControlPanel.tsx    View mode, physics, reset-view, layout
│   ├── ColorSettings.tsx   Theme, node colors, edge labels, node labels
│   ├── Graph2D.tsx         D3 force-directed SVG canvas
│   ├── Graph3D.tsx         Three.js scene with axes + camera HUD
│   ├── Legend.tsx          Color legend for node types
│   ├── NodeInfoPanel.tsx   Selected-node details + GitHub link + Locate
│   └── TopProjects.tsx     Highest-weight nodes in current filter
├── data/
│   └── mockData.ts         422 nodes + edges (4-layer nested)
├── store/
│   └── graphStore.ts       Zustand store (state + focusNode)
├── types/
│   └── graph.ts            GraphNode / GraphEdge / ColorTheme types
├── utils/
│   ├── abbr.ts             ID abbreviation helpers
│   └── categoryClassifier.ts  4-layer classification rules
├── lib/
│   └── utils.ts            cn() classname merge
└── App.tsx                 Layout shell
```

---

## Getting Started

### Prerequisites

- Node.js ≥ 18
- npm (or pnpm / yarn)

### Install & run

```bash
# 1. install dependencies
npm install

# 2. start the dev server (Vite, HMR)
npm run dev

# 3. open the printed URL (default http://localhost:5173)
```

### Other scripts

```bash
npm run build     # type-check + production build to dist/
npm run preview   # serve the production build locally
npm run lint      # ESLint
npm run check     # tsc --noEmit type check
```

---

## Interface Guide

The application uses a three-column layout: **left sidebar** (controls), **center canvas** (the graph), **right sidebar** (details). A `Header` spans the top.

### Header

Located at the very top of the window.

- **Title** — `GITHUB RELATIONSHIP GRAPH` in tracked uppercase monospace.
- **2D / 3D toggle** — border-only segmented control. Switches the center canvas between the D3 SVG view and the Three.js WebGL view. The current selection is highlighted in cyan.
- **Stats badge** — live node / edge counts for the active filter set.

### Left Sidebar — Search · Filter · Control · Color

A 288 px scrollable column with four stacked panels.

#### 1. SearchBar

- Free-text input that fuzzy-matches node `id` and `label`.
- Dropdown lists matching nodes; selecting one both **selects** the node (opens the right panel) and **focuses** the camera on it.

#### 2. FilterPanel

Controls which nodes/edges are visible.

- **Domain** — multi-select chips for the five top-level domains (e.g. *Frontend*, *Backend*, *DevOps*, *Data*, *Languages*).
- **Node type** — multi-select for `project`, `library`, `tool`, `framework`, `platform`, `language`, `compiler`.
- **Min edge weight** — slider; edges with weight below the threshold are hidden, and nodes with no remaining edges are pruned.

#### 3. ControlPanel

View-level actions, all rendered as border-only geek buttons.

- **RESET VIEW** — clears `focusNode` and animates the camera back to its default framing (2D identity transform / 3D `[30, 25, 30]`).
- **Physics** — toggle the force simulation on/off (2D) or the 3D force loop.
- **Layout seed** — re-seed node positions for a fresh layout.
- Additional toggles for grid, axes, etc., depending on the active view.

#### 4. ColorSettings

The theming cockpit. Every change is applied live.

- **Theme presets** — switch between built-in geek palettes.
- **Background / panel / text / grid** — hex pickers for the canvas chrome.
- **Node colors** — per-type color pickers (`project`, `library`, `tool`, `framework`, `platform`, `language`, `compiler`).
- **Edge Labels** section
  - `Show` — toggle edge-relationship labels on/off.
  - `Color` — label text color (default `#00e5ff`).
  - `Font size` — 6–16 px slider (default 9).
  - `Min weight` — only edges with weight ≥ this value show a label (default 3), keeping the canvas readable.
- **Node Labels** section
  - `Show` — toggle all node labels on/off.
  - `Color` — independent of node fill (default `#e0e0ff`).

### Center Canvas — 2D / 3D Graph

The main visualization area. A faint grid overlay reinforces the geek aesthetic.

- **Top-left status pill** — shows the active mode (`2D 力导向图谱` / `3D 力导向图谱`) with a pulsing green dot, plus live `节点 | 关系` counts.
- **Bottom-center hint bar** — context-sensitive interaction tip for the active view.
- **Legend** (bottom-right) — color swatches for each node type.

#### 2D mode (D3 SVG)

- Nodes are `<circle>` elements sized by degree and colored by type.
- Edges are `<line>` elements; when edge labels are enabled, an SVG `<text>` is rendered at the midpoint.
- Node labels use `theme.nodeLabelColor` and respect `theme.showNodeLabels`.
- **Pan** — drag the background. **Zoom** — mouse wheel. **Focus** — selecting a node animates a `d3.zoomIdentity` transform to center it at 1.5× scale.

#### 3D mode (Three.js)

- Nodes are instanced spheres; edges are line segments.
- **XYZ axes** — red X, green Y, blue Z cylinders with cone tips and uppercase labels, anchored at the origin for spatial reference.
- **Camera HUD** — top-right overlay showing the camera's live `X / Y / Z` position so you always know where you are in 3-space.
- **Edge labels** — rendered via `@react-three/drei` `Html` at each edge midpoint, filtered by `edgeLabelMinWeight`.
- **OrbitControls** — drag to orbit, wheel to dolly, right-drag to pan.
- **Focus animation** — selecting a node animates `camera.position` and `controls.target` to the node with a 15-unit offset over 800 ms ease-out. `RESET VIEW` returns to `[30, 25, 30]`.

### Right Sidebar — Node Info · Top Projects

A 320 px scrollable column.

#### NodeInfoPanel

Shown when a node is selected (via click or search).

- **Type badge** — colored chip matching the legend.
- **ID / label / description** — node metadata.
- **Domain path** — the full 4-layer classification chain (e.g. `Backend → Runtime → JavaScript → Node.js`).
- **Stats** — degree, edge weight sum.
- **LOCATE button** — crosshair icon; sets `focusNode` to animate the camera to this node in either view.
- **GitHub link** — border-only button opening the project's repository in a new tab (when available).

#### TopProjects

- Lists the highest-weight nodes in the current filter set, ranked by total edge weight.
- Clicking an entry selects and focuses the node.

---

## Data Model

### Node shape

```ts
interface GraphNode {
  id: string;          // unique key, e.g. "nextjs"
  label: string;       // display name
  type: NodeType;      // 'project' | 'library' | 'tool' | 'framework' | 'platform' | 'language' | 'compiler'
  domain: string;      // top-level Domain
  l1: string;          // Level-1 category
  l2: string;          // Level-2 sub-category
  l3: string;          // Level-3 leaf category
  description?: string;
  github?: string;     // repository URL
  weight?: number;     // intrinsic importance
}
```

### Edge shape

```ts
interface GraphEdge {
  source: string;      // node id
  target: string;      // node id
  weight: number;      // relationship strength (≥ 1)
  label?: string;      // relationship description, shown when edge labels are enabled
}
```

### 4-layer nested classification

Every domain contains **at least four nesting levels** before reaching a leaf node:

```
Domain  ──▶  L1 (category)  ──▶  L2 (sub-category)  ──▶  L3 (leaf)  ──▶  Node
```

Example:

```
Backend ──▶ Runtime ──▶ JavaScript ──▶ Server-side ──▶ nextjs
                                                 └─▶ nuxt
```

The classifier in `src/utils/categoryClassifier.ts` enforces this structure via `ID_RULES` so every node resolves to a complete four-level path.

### Current dataset (`src/data/mockData.ts`)

| Type       | Count |
| ---------- | ----: |
| project    |   102 |
| library    |    90 |
| tool       |    85 |
| framework  |    60 |
| platform   |    40 |
| language   |    30 |
| compiler   |    15 |
| **Total**  | **422** |

---

## Color System

All colors live in the `ColorTheme` object in `src/types/graph.ts` and are editable from the **ColorSettings** panel.

Key fields:

| Field              | Purpose                                        |
| ------------------ | ---------------------------------------------- |
| `backgroundColor`  | Canvas background                              |
| `panelBackground`  | Sidebars / overlays                            |
| `panelBorder`      | Borders for panels and pills                   |
| `textColor`        | Primary text                                   |
| `textSecondary`    | Muted text                                     |
| `highlightColor`   | Accent (counts, active state)                  |
| `gridColor`        | Background grid lines                          |
| `nodeColors`       | Map of `NodeType → hex`                        |
| `edgeColors`       | Edge stroke colors by relationship kind        |
| `showEdgeLabels`   | Toggle edge-relationship labels                |
| `edgeLabelColor`   | Edge label text color                          |
| `edgeLabelSize`    | Edge label font size (px)                      |
| `edgeLabelMinWeight` | Minimum edge weight required to show a label |
| `showNodeLabels`   | Toggle node labels                             |
| `nodeLabelColor`   | Node label text color (independent of fill)    |

---

## Keyboard & Mouse

| Action            | 2D                              | 3D                              |
| ----------------- | ------------------------------- | ------------------------------- |
| Pan               | Drag background                 | Right-drag                      |
| Zoom              | Wheel                           | Wheel                           |
| Rotate            | —                               | Left-drag                       |
| Select node       | Click                           | Click                           |
| Focus node        | Click `LOCATE` in right panel   | Click `LOCATE` in right panel   |
| Reset view        | `RESET VIEW` button             | `RESET VIEW` button             |
| Search & focus    | Type in SearchBar, pick result  | Type in SearchBar, pick result  |

---

## Configuration

- **TypeScript** — `tsconfig.app.json` / `tsconfig.node.json`
- **Vite** — `vite.config.ts` (uses `vite-tsconfig-paths` and `vite-plugin-trae-solo-badge`)
- **Tailwind** — `tailwind.config.js` / `postcss.config.js`
- **ESLint** — `eslint.config.js`
- **Git ignore** — `.gitignore` (excludes `node_modules`, `dist`, `.trae/`, etc.)

---

## License

Released under the MIT License — see [LICENSE](./LICENSE).
