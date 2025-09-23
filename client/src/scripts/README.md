# Data Generation Scripts

This directory contains scripts for generating sample data for the NimbusFlow application.

## Scripts

### `generateProjects.ts`

Generates sample projects with complete floorplan data including walls, tables, and background images.

#### Features

- **Walls**: Random wall layouts (5 walls per project)
- **Tables**: Random table placements with various types (5 tables per project)
- **Custom Table Types**: Standard 2/4/6-seat round and rectangular tables plus 2 random custom types
- **Floorplan Images**: Background images from `public/images/` directory
- **Realistic Data**: Uses faker.js for realistic venue names, addresses, dates, etc.

#### Floorplan Images

- **Source**: `/public/images/floorplan1.png`, `/public/images/floorplan2.png`, `/public/images/floorplan3.png`
- **Distribution**: Projects cycle through the 3 available floorplans
- **Probability**: 70% chance each project will have a background image
- **Transforms**: Randomized position, scale (0.8-1.2x), and rotation (-15° to +15°)
- **Visibility**: All generated images are visible by default

#### Generated Image Data Structure

```json
{
  "images": [
    {
      "id": "floorplan-bg-1",
      "src": "/images/floorplan1.png",
      "alt": "Floorplan background for project 1",
      "transform": {
        "x": 50,
        "y": -25,
        "scaleX": 1.1,
        "scaleY": 1.1,
        "rotation": 5,
        "width": 800,
        "height": 600
      },
      "visible": true,
      "createdAt": "2024-09-14T10:00:00.000Z"
    }
  ]
}
```

#### Usage

```bash
# From the client directory
cd /path/to/NimbusFlow/client
npx tsx src/scripts/generateProjects.ts
```

#### Output

- **File**: `src/data/projects.json`
- **Count**: 10 projects by default
- **Format**: JSON array with complete project data

### Other Scripts

#### `generateGuests.ts`

Generates sample guest data for seating assignments.

#### `generatePeople.ts`

Generates sample people/user data.

#### `generateActivities.ts`

Generates sample activity/event data.

## Requirements

- **Node.js**: Version 16 or higher
- **Dependencies**:
  - `@faker-js/faker` for realistic fake data
  - `tsx` for TypeScript execution

## Installation

```bash
# Install dependencies (if not already installed)
npm install @faker-js/faker tsx
```

## Customization

### Adding More Floorplan Images

1. Add image files to `public/images/` directory
2. Update the `availableFloorplans` array in `generateFloorplanImages()`:

```typescript
const availableFloorplans = [
  "/images/floorplan1.png",
  "/images/floorplan2.png",
  "/images/floorplan3.png",
  "/images/floorplan4.png", // Add new images here
];
```

### Adjusting Image Probability

Change the probability of projects having background images:

```typescript
// Current: 70% chance
if (Math.random() > 0.3) {
  // Generate image
}

// For 100% chance (all projects have images):
if (true) {
  // Generate image
}

// For 50% chance:
if (Math.random() > 0.5) {
  // Generate image
}
```

### Customizing Image Transforms

Modify the transform ranges in `generateFloorplanImages()`:

```typescript
transform: {
  x: faker.number.int({ min: -200, max: 200 }), // Wider position range
  y: faker.number.int({ min: -200, max: 200 }),
  scaleX: faker.number.float({ min: 0.5, max: 2.0, fractionDigits: 2 }), // Larger scale range
  scaleY: faker.number.float({ min: 0.5, max: 2.0, fractionDigits: 2 }),
  rotation: faker.number.int({ min: -45, max: 45 }), // Wider rotation range
  width: faker.number.int({ min: 400, max: 1200 }),
  height: faker.number.int({ min: 300, max: 900 })
}
```

### Project Count

Change the number of generated projects:

```typescript
// Current: 10 projects
const projects = generateProjects(10);

// Generate 20 projects:
const projects = generateProjects(20);
```

## Integration with Application

The generated `projects.json` file is automatically loaded by the application:

1. **Projects Page**: Displays the list of generated projects
2. **Canvas**: Loads floorplan images when projects are opened
3. **Image System**: Automatically displays background images with saved transforms

## Troubleshooting

### Images Not Loading

- Ensure floorplan images exist in `public/images/` directory
- Check that image paths in generated JSON match actual file locations
- Verify image files are accessible via HTTP (not corrupted)

### Script Errors

- Ensure all dependencies are installed: `npm install`
- Check TypeScript compilation: `npx tsc --noEmit`
- Verify file paths and permissions

### Generated Data Issues

- Check output file: `src/data/projects.json`
- Validate JSON structure with online JSON validator
- Ensure all required fields are present in generated objects

## Future Enhancements

- **Multiple Images per Project**: Support for multiple background images
- **Image Categories**: Different image types (backgrounds, overlays, decorations)
- **Dynamic Image Selection**: Choose images based on event type
- **Image Metadata**: Additional properties like tags, categories, descriptions
- **Validation**: Ensure generated data matches current schema requirements
