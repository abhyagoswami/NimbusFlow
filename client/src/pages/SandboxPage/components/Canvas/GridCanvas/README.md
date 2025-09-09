# GridCanvas Refactoring

This directory contains the GridCanvas component, broken down into smaller, more manageable modules organized by functionality.

## Directory Structure

```
GridCanvas/
├── GridCanvas.tsx              # Main component (significantly reduced)
├── index.ts                    # Re-exports all utilities
├── hooks/                      # React hooks for state management
│   ├── useCanvasState.ts      # Canvas dimensions, transforms, panning state
│   ├── useErrorHandling.ts    # Error display and management
│   └── useFloorplan.ts        # Floorplan image upload and management
├── state/                      # State management hooks
│   └── useSceneObjects.ts     # Tables, walls, and anchor points state
├── utils/                      # Utility functions and types
│   ├── constants.ts           # Grid size, scale limits, etc.
│   ├── types.ts              # Common type definitions
│   ├── coordinateUtils.ts     # World/screen coordinate transformations
│   └── viewUtils.ts          # View manipulation utilities
└── handlers/                   # Event handlers
    ├── useKeyboardHandlers.ts # Keyboard shortcuts (Escape key)
    ├── useMouseHandlers.ts    # Mouse wheel zoom, panning, movement
    ├── useStageClickHandler.ts # Stage click for table placement
    ├── useTableHandlers.ts    # Table selection and modification
    └── useWallHandlers.ts     # Wall creation, editing, deletion
```

## Key Benefits

### 1. **Separation of Concerns**

- **State Management**: Canvas state, scene objects, and error handling are separated
- **Event Handling**: Mouse, keyboard, and stage interactions are modularized
- **Utilities**: Coordinate transformations and view operations are isolated

### 2. **Improved Maintainability**

- Each module has a single responsibility
- Easier to test individual functionalities
- Clearer dependencies and data flow

### 3. **Better Code Organization**

- Related functionality is grouped together
- Consistent naming conventions
- Clear import/export structure

### 4. **Enhanced Reusability**

- Utility functions can be reused across components
- Hooks can be composed in different ways
- Individual handlers can be used independently

## Usage

The main GridCanvas component now imports and composes these smaller modules:

```tsx
// State management
const canvasState = useCanvasState();
const sceneObjects = useSceneObjects();
const errorHandling = useErrorHandling();

// Utilities
const coordinateUtils = useCoordinateUtils(stageRef);
const viewUtils = useViewUtils({ dim, setStageScale, setStagePos });

// Event handlers
const keyboardHandlers = useKeyboardHandlers({ wallDrawing, wallEditing });
const mouseHandlers = useMouseHandlers({
  /* ... */
});
// ... etc
```

## Migration Notes

- **No Breaking Changes**: All functionality remains exactly the same
- **Type Safety**: All modules are fully typed with TypeScript
- **Performance**: No performance impact - same hooks, just reorganized
- **Import Path**: Main component import path remains unchanged

## Future Improvements

This refactoring enables:

- Individual unit testing of each module
- Easier feature additions (just add new handlers/hooks)
- Better code sharing between related components
- Simplified debugging (isolated concerns)
