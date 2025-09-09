# SandboxPage Directory Structure

This directory has been reorganized for better maintainability and logical separation of concerns.

## 📁 Directory Structure

```
SandboxPage/
├── SandboxPage.tsx                 # Main page component
├── SandboxPlayground.tsx           # Main playground component
├── index.ts                        # Re-exports
├── types/                          # Type definitions
├── layouts/                        # Layout components
├── contexts/                       # React contexts
│   ├── index.ts                   # Context exports
│   └── SeatingContext.tsx         # Seating management context
├── utils/                          # Utility functions
│   └── geom.ts                    # Geometry calculations
└── components/                     # UI components organized by function
    ├── index.ts                   # Main component exports
    ├── Canvas/                    # Canvas-related components
    │   ├── index.ts              # Canvas component exports
    │   ├── GridCanvas/           # Main canvas component (already refactored)
    │   ├── ProjectHeader.tsx     # Project title/edit header
    │   └── TableShape.tsx        # Table shape rendering
    ├── Sidebar/                   # Sidebar components
    │   ├── index.ts              # Sidebar component exports
    │   ├── AssignSidebar.tsx     # Guest assignment sidebar
    │   ├── DesignSidebar.tsx     # Design tools sidebar
    │   ├── EventManagerSideBar.tsx # Main sidebar container
    │   └── ModeTab.tsx           # Mode switching tabs
    ├── StatusBar/                 # Status bar components
    │   ├── index.ts              # Status bar exports
    │   └── AssignStatusBar.tsx   # Assignment status display
    ├── Modals/                    # Modal/dialog components
    │   └── EditProjectDetails.tsx # Project editing modal
    └── Shared/                    # Shared/reusable components
        └── DragAvatar.tsx        # Drag and drop avatar
```

### **Easy Imports**

Each directory has an `index.ts` file for clean imports:

```tsx
// Instead of:
import { AssignStatusBar } from "@/pages/SandboxPage/components/StatusBar/AssignStatusBar";
import { EventManagerSidebar } from "@/pages/SandboxPage/components/Sidebar/EventManagerSideBar";
import GridCanvas from "@/pages/SandboxPage/components/Canvas/GridCanvas/GridCanvas";

// You can now do:
import {
  AssignStatusBar,
  EventManagerSidebar,
  GridCanvas,
} from "@/pages/SandboxPage/components";
```

## 📝 Import Examples

### Context Usage

```tsx
import { SeatingProvider, useSeating } from "@/pages/SandboxPage/contexts";
```

### Component Usage

```tsx
import {
  GridCanvas, // Canvas components
  AssignSidebar, // Sidebar components
  AssignStatusBar, // Status bar components
  EditProjectDetails, // Modal components
} from "@/pages/SandboxPage/components";
```
