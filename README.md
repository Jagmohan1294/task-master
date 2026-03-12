# Floorplan Viewer

A React + TypeScript application for viewing and interacting with building floorplans. Users can browse a hierarchical location tree, select a building, and apply color/shape fills to SVG floorplan elements.

## Getting Started

```bash
npm install
npm start       # Development server at http://localhost:3000
npm test        # Run tests in watch mode
npm run build   # Production build
```

## Component Structure

```
src/
├── App.tsx                          # Root component with Description/Implementation tab switching
├── Description.tsx                  # Task description view
│
├── components/
│   ├── implementation/
│   │   └── Implementation.tsx       # Main layout — composes Header, Sidebar, and Container
│   │
│   ├── header/
│   │   └── Header.tsx               # Top bar with Toggle button, color dropdown, and shape dropdown
│   │
│   ├── sidebar/
│   │   └── Sidebar.tsx              # Recursive location tree (Germany > Berlin > Building A)
│   │                                  Expands/collapses on click, calls setLocation on leaf nodes
│   │
│   ├── container/
│   │   └── Container.tsx            # Displays the location name and SVG floorplan
│   │
│   ├── Toggle/
│   │   └── Toggle.tsx               # Button that triggers SVG Y-axis flip
│   │
│   └── shared/
│       └── dropdown/
│           └── Dropdown.tsx         # Generic select dropdown (used for color and shape selection)
│
├── hooks/
│   └── useSvgFill.ts               # Callback ref hook — applies color fills and flip transform
│                                      to SVG elements using direct DOM manipulation
│
├── state/
│   └── StateContext.tsx             # React Context providing: color, shape, location, flipped
│
├── utils/
│   ├── common.ts                   # getShapeIds() — maps shape names to SVG element IDs
│   │                                 getColor() — maps color names to hex values
│   ├── colors.ts                   # hexColorToGeneralName(), getRandomHexColor()
│   └── getSvg.ts                   # renderSvg() — maps floorplan filenames to SVG components
│
├── constants/
│   ├── colors.ts                   # CSS color map, color dropdown options, shape dropdown options
│   └── floorplan.ts                # LOCATION_IDS — SVG element IDs for shapes on the floorplan
│
├── data/
│   └── locations.ts                # Hierarchical location data (countries > cities > buildings)
│
├── types/
│   ├── common.ts                   # TFloorplan, TColor, TShape
│   └── locations.ts                # Location interface
│
└── assets/
    ├── floor1.svg                  # Building A floorplan
    ├── floor2.svg                  # Building B floorplan
    ├── floor3.svg                  # Building C floorplan
    └── floor_plan.svg              # Building D floorplan
```

## Data Flow

```
User clicks sidebar leaf node
  → setLocation(location)           # StateContext
    → Implementation re-renders
      → renderSvg(floorplan)        # New SVG component selected
        → <SVG ref={callbackRef}>   # Callback ref fires
          → setSvgElement(node)     # useSvgFill stores DOM reference
            → applyFill()           # Colors applied to SVG elements
            → applyFlip()           # Rotation applied if flipped

User changes color/shape dropdown
  → setColor() or setShape()        # StateContext
    → Implementation re-renders
      → useSvgFill runs applyFill() with current svgElement

User clicks Toggle
  → toggleFlipped()                  # StateContext
    → Implementation re-renders
      → useSvgFill runs applyFlip() with current svgElement
```

## Testing

Tests use Jest and React Testing Library. Run with:

```bash
npm test                            # Watch mode
npx react-scripts test --watchAll=false   # Single run
```

| Test File | Coverage |
|-----------|----------|
| `utils/common.test.ts` | `getShapeIds`, `getColor` — core business logic |
| `sidebar/Sidebar.test.tsx` | Tree rendering, expand/collapse, `setLocation` calls |
| `shared/dropdown/Dropdown.test.tsx` | Rendering, empty states, `onChange` callback |
| `Toggle/Toggle.test.tsx` | Rendering, click handler |
| `container/Container.test.tsx` | Props rendering, empty states |
| `header/Header.test.tsx` | Context wiring, dropdown/toggle interactions |
| `implementation/Implementation.test.tsx` | Full integration — sidebar navigation, SVG rendering |

## Tech Stack

- **React 18** with TypeScript
- **SCSS** for styling
- **Create React App** as the build tool
- **nearest-color** for hex-to-name color matching
- **Jest + React Testing Library** for testing
