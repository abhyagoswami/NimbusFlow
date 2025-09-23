# NimbusFlow User Documentation

## Table of Contents

1. [Overview](#overview)
2. [Getting Started](#getting-started)
3. [Interface Layout](#interface-layout)
4. [Design Mode](#design-mode)
5. [Drawing Tools](#drawing-tools)
6. [Table Management](#table-management)
7. [Assign Mode](#assign-mode)
8. [Guest Management](#guest-management)
9. [Canvas Controls](#canvas-controls)
10. [Status Indicators](#status-indicators)
11. [Keyboard Shortcuts](#keyboard-shortcuts)
12. [Data Management](#data-management)
13. [Quick Tips & Best Practices](#quick-tips--best-practices)

## Overview

NimbusFlow is an interactive event layout platform that helps event planners design floor plans and assign guests to tables using Konva.js. The platform provides real-time editing capabilities, drag-and-drop functionality, and comprehensive guest management tools.

## Getting Started

### Accessing the Event Planner

1. Navigate to the Projects page
2. Select an existing event or create a new one
3. Click on the event to open the Event Planner interface

### Interface Modes

The platform operates in two primary modes:

- **Design Mode**: Create and edit floor plans, place tables, walls, and other elements
- **Assign Mode**: Assign guests to tables and manage seating arrangements

Switch between modes using the toggle tabs in the left sidebar.

## Interface Layout

The Event Planner interface consists of three main areas:

### Left Sidebar

- Mode selection tabs (Design/Assign)
- Tool-specific content panels
- Guest lists and table management

### Main Canvas

- Interactive floor plan editing area
- Grid-based coordinate system
- Zoom and pan capabilities

### Canvas Controls

- Tool selection toolbar
- Zoom controls
- View options
- Status indicators

## Design Mode

Design Mode provides tools for creating and editing floor plan layouts.

### Available Tools

#### Select Tool

- **Function**: Move, resize, and select objects
- **Usage**: Click objects to select, drag to move, use handles to resize
- **Keyboard**: Default tool when pressing Escape

#### Wall Tool

- **Function**: Draw walls and barriers
- **Usage**:
  - Click to start drawing
  - Click again to set endpoint
  - Drag for continuous drawing
- **Features**: Automatic snapping to grid and anchor points

#### Table Tool

- **Function**: Place tables on the canvas
- **Usage**:
  - Select table type from sidebar
  - Click on canvas to place
  - Tables show capacity and dimensions

#### Image Tool

- **Function**: Add and manipulate images
- **Usage**:
  - Click "Add Image" to upload
  - Select and move images
  - Resize using transform handles

#### Text Tool

- **Function**: Add text labels and annotations
- **Usage**:
  - Click on canvas to add text
  - Double-click existing text to edit
  - Supports custom positioning and styling

#### Erase Tool

- **Function**: Delete objects from canvas
- **Usage**: Click on objects to remove them
- **Alternative**: Select objects and press Delete key

## Drawing Tools

### Wall Drawing

- **Click Mode**: Click to set start and end points
- **Drag Mode**: Hold and drag to draw continuously
- **Snapping**: Walls automatically snap to grid points and existing anchor points
- **Color**: Customizable wall colors available

### Grid System

- **Coordinate System**: Canvas uses a grid-based coordinate system
- **Grid Lines**: Background grid structure that shows the coordinate grid
- **Axis Lines**: Coordinate reference lines with numbered labels for precise positioning
- **Snap to Grid**: Objects automatically snap to grid intersections for precise placement
- **Free-form Mode**: Disable snapping for artistic, non-aligned object placement
- **Independent Controls**: Grid lines, axis lines, and snapping can all be toggled independently

## Table Management

### Table Types

#### Standard Tables

- **2-Seat Round**: 60×60 units, capacity 2
- **4-Seat Round**: 80×80 units, capacity 4
- **6-Seat Round**: 100×100 units, capacity 6
- **2-Seat Rectangle**: 100×50 units, capacity 2
- **4-Seat Rectangle**: 140×70 units, capacity 4
- **6-Seat Rectangle**: 160×80 units, capacity 6

#### Custom Tables

- **Creation**: Click "Custom" button in Design sidebar
- **Properties**: Set name, shape (round/rectangle), capacity, dimensions, colors
- **Flexibility**: Create tables with any capacity and size combination

### Table Operations

- **Placement**: Select table type, then click on canvas
- **Movement**: Use Select tool to drag tables
- **Rotation**: Tables can be rotated to any angle
- **Deletion**: Select table and press Delete, or use Erase tool
- **Copy/Paste**: Use Ctrl+C/Ctrl+V (Cmd+C/Cmd+V on Mac) to duplicate tables

### Table Information Display

- **Capacity Badge**: Shows maximum guest capacity
- **Dimensions**: Displays width × height in grid units
- **Assignment Count**: Shows number of assigned guests vs capacity
- **Visual Indicators**: Color coding for assignment status

## Assign Mode

Assign Mode focuses on guest seating arrangements and table assignments.

### Guest Lists

#### Unassigned Guests

- **Display**: Shows all guests without table assignments
- **Search**: Filter guests by name
- **Selection**: Click guest to start assignment process

#### Assigned Guests

- **Display**: Shows guests with current table assignments
- **Table Information**: Displays assigned table ID
- **Actions**:
  - **Locate**: Find guest's table on canvas (highlights table)
  - **Unassign**: Remove guest from current table

### Assignment Process

1. **Select Guest**: Click on unassigned guest
2. **Choose Table**: Click on desired table on canvas
3. **Confirmation**: System shows success message
4. **Capacity Check**: Prevents over-assignment beyond table capacity

### Assignment Features

- **Drag and Drop**: Visual feedback during assignment
- **Capacity Validation**: Automatic checking of table limits
- **Real-time Updates**: Immediate reflection of changes
- **Persistent Storage**: Assignments saved automatically

## Guest Management

### Guest Information

- **Basic Details**: Name, email, status, role
- **Event Association**: Linked to specific events
- **Table Assignment**: Current seating assignment
- **Guest Count**: Number of people in party
- **Special Requirements**: Tags, constraints, notes

### Guest Status Types

- **Invited**: Initial invitation sent
- **Accepted**: Confirmed attendance
- **Declined**: Will not attend
- **Staff**: Event staff members

### Guest Roles

- **Admin**: Full administrative access
- **Planner**: Event planning permissions
- **Guest**: Standard attendee

## Canvas Controls

### Zoom Controls

- **Zoom In**: Increase canvas magnification
- **Zoom Out**: Decrease canvas magnification
- **Zoom Percentage**: Current zoom level display
- **Reset View**: Return to default zoom and position

### View Options

- **Show/Hide Images**: Toggle image visibility
- **Show Grid Lines**: Toggle visibility of background grid structure
- **Show Axis Lines**: Show/hide coordinate reference lines
- **Snap to Grid**: Enable/disable automatic grid snapping for precise placement
- **Wall Colors**: Customize wall appearance

### Navigation

- **Pan**: Click and drag on empty canvas areas
- **Zoom**: Mouse wheel or zoom controls
- **Reset**: Return to center view

## Status Indicators

The status checker provides real-time feedback on current operations:

### Drawing Status

- **"Click to draw"**: Wall tool ready for input
- **"Drag to draw"**: Wall tool in drag mode
- **Blue Indicator**: Click mode active
- **Green Indicator**: Drag mode active

### Placement Status

- **"Click to place table"**: Table tool active with selected type
- **Orange Indicator**: Table placement mode

### Selection Status

- **"Table selected"**: Object selected for manipulation
- **"Text selected"**: Text object ready for editing
- **"Image selected"**: Image object selected
- **Purple/Indigo/Cyan Indicators**: Different object types

### Assignment Status

- **"Assigning [Guest Name] - Click table to assign"**: Guest assignment in progress
- **Green Indicator**: Assignment mode active

## Keyboard Shortcuts

### General Navigation

- **Escape**: Cancel current operation, return to Select tool
- **Delete/Backspace**: Remove selected objects
- **Enter**: Confirm text editing

### Tool Shortcuts

- **Ctrl+C / Cmd+C**: Copy selected table
- **Ctrl+V / Cmd+V**: Paste copied table

### Mode Switching

- **Escape**: Exit current tool/mode
- **Multiple Escape**: Return to Select tool from any state

### Priority Handling

1. Cancel guest assignment (highest priority)
2. Cancel wall drawing
3. Cancel wall editing
4. Cancel table placement
5. Switch to Select tool (fallback)

## Data Management

### Project Information

- **Event Details**: Title, description, dates, venue information
- **Status Tracking**: Planning, active, completed, archived
- **Timezone Support**: Event scheduling across time zones

### Data Persistence

- **Auto-save**: Changes saved automatically
- **Local Storage**: Guest assignments stored locally
- **Project Data**: Floor plan data included in project files

### Import/Export Features

- **Guest Import**: CSV and PDF import capabilities (planned)
- **Guest Export**: Export guest lists and assignments (planned)
- **Bulk Operations**: Mass invitation sending (planned)
- **Analytics**: Guest and event analytics (planned)

### Data Integration

- **Real-time Updates**: Live synchronization across sessions
- **Guest Data**: Dietary requirements, affiliations, special needs
- **Stakeholder Exports**: Formatted data for caterers and vendors

## Quick Tips & Best Practices

### Design Workflow Tips

#### Grid and Alignment

- **💡 Quick Tip**: Use **Grid Lines** + **Axis Lines** + **Snap to Grid** together for maximum precision and guidance
- **💡 Quick Tip**: Use **Grid Lines** + **Snap to Grid** (no axis) for clean precision without coordinate clutter
- **💡 Quick Tip**: Use **Axis Lines** + **Snap to Grid** (no grid) for coordinate reference with functional snapping
- **💡 Quick Tip**: Use only **Snap to Grid** for invisible precision with completely clean canvas
- **💡 Quick Tip**: Disable all three for completely artistic, organic layouts without constraints

#### Efficient Object Placement

- **💡 Quick Tip**: Start with snap-to-grid enabled for main structure (walls, tables), then disable it for decorative elements
- **💡 Quick Tip**: For copy-pasting tables (Ctrl+C/Ctrl+V or Cmd+C/Cmd+V), turn off **Snap to Grid** for flexible positioning and natural spacing
- **💡 Quick Tip**: Use **Snap to Grid** for initial table placement, then disable it for fine adjustments and copy-paste operations
- **💡 Quick Tip**: Double-click walls to edit length, double-click text to edit content

#### Tool Switching

- **💡 Quick Tip**: Press Escape multiple times to quickly return to Select tool from any mode
- **💡 Quick Tip**: The Select tool is your "safe mode" - use it when unsure about current tool state

#### Guest Assignment Workflow

- **💡 Quick Tip**: In Assign mode, click a guest first, then click the target table for intuitive assignment
- **💡 Quick Tip**: Use the "Locate" button in assigned guests list to quickly find specific tables on large floor plans

### Layout Design Best Practices

#### Professional Layouts

1. **Start with walls and structure** (all controls ON for maximum guidance)
2. **Place main tables** (grid + snap ON for precise alignment)
3. **Copy-paste and duplicate tables** (turn off snap to grid for flexible positioning)
4. **Add decorative elements** (turn off grid lines, keep snap for subtle precision)
5. **Fine-tune positioning** (toggle controls as needed for different elements)
6. **Final review** (turn off all controls for clean presentation view)

#### Accessibility Considerations

- Ensure adequate spacing between tables for wheelchair access
- Use axis lines to maintain consistent pathways
- Consider sight lines to stage/presentation areas

---

This documentation covers the core functionality available to users of the NimbusFlow event layout platform. For technical support or additional features, consult the development team or system administrator.
