# Temporary Image Loading Solution

## Overview

This document describes the temporary solution for loading predefined images (like floorplan backgrounds) from the public folder into NimbusFlow projects. This approach allows us to display images immediately while preparing for a future database-driven solution.

## Current Implementation

### 1. Image Storage Location

- **Location**: `/public/` folder (e.g., `/public/floorplan1.png`)
- **Access**: Direct HTTP access via public URLs
- **Management**: Manual file placement in public directory

### 2. Data Structure

#### FloorplanImage Type

```typescript
export type FloorplanImage = {
  id: string; // Unique identifier
  src: string; // Path to image file (e.g., "/floorplan1.png")
  alt?: string; // Alt text for accessibility
  transform: {
    // Position and transformation data
    x: number; // X position on canvas
    y: number; // Y position on canvas
    scaleX: number; // Horizontal scale factor
    scaleY: number; // Vertical scale factor
    rotation: number; // Rotation angle in degrees
    width: number; // Display width
    height: number; // Display height
  };
  visible?: boolean; // Whether to display the image
  createdAt?: string; // ISO timestamp
};
```

#### Project Data Structure

```json
{
  "id": "1",
  "title": "Jack's Wedding",
  "floorplandata": {
    "walls": [...],
    "tables": [...],
    "customTables": [...],
    "images": [
      {
        "id": "floorplan-bg-1",
        "src": "/floorplan1.png",
        "alt": "Wedding venue floorplan background",
        "transform": {
          "x": 0,
          "y": 0,
          "scaleX": 1,
          "scaleY": 1,
          "rotation": 0,
          "width": 800,
          "height": 600
        },
        "visible": true,
        "createdAt": "2024-09-14T10:00:00.000Z"
      }
    ]
  }
}
```

### 3. How It Works

#### Loading Process

1. **Project Load**: When a project is loaded, the `useImages` hook reads `project.floorplandata.images`
2. **Image Fetch**: For each image entry, creates an `HTMLImageElement` and loads from `src` path
3. **Canvas Display**: Successfully loaded images are added to the canvas with their transform data
4. **Error Handling**: Failed loads are logged and show user-friendly error messages

#### Key Features

- ✅ **Automatic Loading**: Images load automatically when project is opened
- ✅ **Transform Persistence**: Position, scale, and rotation are saved and restored
- ✅ **Visibility Control**: Images can be hidden via `visible: false`
- ✅ **Error Handling**: Graceful handling of missing or broken images
- ✅ **Performance**: Only visible images are loaded and rendered

## File Structure

```
client/
├── public/
│   ├── floorplan1.png          # Sample floorplan image
│   ├── floorplan2.png          # Additional floorplan images
│   └── floorplan3.png
├── src/
│   ├── types/
│   │   └── Konva.ts            # Updated with FloorplanImage type
│   ├── data/
│   │   └── projects.json       # Updated with image data
│   └── pages/SandboxPage/components/Canvas/GridCanvas/
│       ├── hooks/
│       │   └── useImages.ts    # Updated with project loading
│       └── GridCanvas.tsx      # Updated to pass project data
```

## Usage Examples

### Adding Images to a Project

#### Method 1: Direct JSON Edit

```json
{
  "floorplandata": {
    "images": [
      {
        "id": "venue-layout",
        "src": "/floorplan2.png",
        "alt": "Main venue layout",
        "transform": {
          "x": -100,
          "y": 50,
          "scaleX": 0.8,
          "scaleY": 0.8,
          "rotation": 0,
          "width": 1000,
          "height": 750
        },
        "visible": true
      }
    ]
  }
}
```

#### Method 2: Multiple Images

```json
{
  "images": [
    {
      "id": "main-floor",
      "src": "/venue-main-floor.png",
      "alt": "Main floor layout",
      "transform": {
        "x": 0,
        "y": 0,
        "scaleX": 1,
        "scaleY": 1,
        "rotation": 0,
        "width": 800,
        "height": 600
      },
      "visible": true
    },
    {
      "id": "second-floor",
      "src": "/venue-second-floor.png",
      "alt": "Second floor layout",
      "transform": {
        "x": 0,
        "y": 0,
        "scaleX": 1,
        "scaleY": 1,
        "rotation": 0,
        "width": 800,
        "height": 600
      },
      "visible": false
    }
  ]
}
```

### Image Management

#### Hide/Show Images

```json
{
  "visible": false // Hide image without removing data
}
```

#### Position Images

```json
{
  "transform": {
    "x": 200, // Move right 200 pixels
    "y": -100, // Move up 100 pixels
    "scaleX": 1.5, // Scale width 150%
    "scaleY": 1.5, // Scale height 150%
    "rotation": 45 // Rotate 45 degrees
  }
}
```

## Limitations of Current Solution

### 1. **Static Images Only**

- ❌ No user upload capability
- ❌ Images must be manually placed in public folder
- ❌ No dynamic image management

### 2. **No Persistence of Changes**

- ❌ Transform changes are not saved back to JSON
- ❌ No way to add/remove images through UI
- ❌ Manual JSON editing required for changes

### 3. **Limited Scalability**

- ❌ All images are publicly accessible
- ❌ No user-specific or project-specific access control
- ❌ No image optimization or resizing

### 4. **Development Workflow**

- ❌ Requires manual file management
- ❌ No automated image processing
- ❌ Limited to predefined image sets

## Production Database Solution

### 1. **Database Schema**

#### Images Table

```sql
CREATE TABLE project_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  filename VARCHAR(255) NOT NULL,
  original_name VARCHAR(255) NOT NULL,
  file_size INTEGER NOT NULL,
  mime_type VARCHAR(100) NOT NULL,
  storage_path TEXT NOT NULL,
  alt_text TEXT,
  transform_data JSONB NOT NULL,
  visible BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

  INDEX idx_project_images_project_id (project_id),
  INDEX idx_project_images_visible (visible)
);
```

#### Transform Data Structure (JSONB)

```json
{
  "x": 0,
  "y": 0,
  "scaleX": 1,
  "scaleY": 1,
  "rotation": 0,
  "width": 800,
  "height": 600
}
```

### 2. **File Storage Options**

#### Option A: Database BLOB Storage

```sql
ALTER TABLE project_images ADD COLUMN image_data BYTEA;
```

- ✅ Simple implementation
- ❌ Database size concerns
- ❌ Performance impact

#### Option B: File System Storage

```
/uploads/
  /projects/
    /{project_id}/
      /images/
        /{image_id}.{ext}
```

- ✅ Better performance
- ✅ Easier backup/restore
- ❌ File system management complexity

#### Option C: Cloud Storage (Recommended)

```typescript
// AWS S3, Google Cloud Storage, etc.
const storageConfig = {
  bucket: "nimbusflow-images",
  path: `projects/${projectId}/images/${imageId}.${extension}`,
};
```

- ✅ Scalable and reliable
- ✅ CDN integration
- ✅ Automatic backups
- ✅ Global distribution

### 3. **API Endpoints**

#### Image Management

```typescript
// Upload image
POST /api/projects/{projectId}/images
Content-Type: multipart/form-data
Body: { file, alt?, transform? }

// Get project images
GET /api/projects/{projectId}/images

// Update image transform
PATCH /api/projects/{projectId}/images/{imageId}
Body: { transform, alt?, visible? }

// Delete image
DELETE /api/projects/{projectId}/images/{imageId}

// Get image file
GET /api/projects/{projectId}/images/{imageId}/file
```

#### Response Format

```json
{
  "id": "uuid",
  "projectId": "uuid",
  "filename": "original-name.jpg",
  "originalName": "user-uploaded-name.jpg",
  "fileSize": 245760,
  "mimeType": "image/jpeg",
  "storagePath": "/uploads/projects/uuid/images/uuid.jpg",
  "altText": "Description",
  "transform": {
    "x": 100,
    "y": 50,
    "scaleX": 1.2,
    "scaleY": 1.2,
    "rotation": 15,
    "width": 400,
    "height": 300
  },
  "visible": true,
  "createdAt": "2024-09-14T10:00:00Z",
  "updatedAt": "2024-09-14T10:30:00Z"
}
```

### 4. **Frontend Implementation**

#### Image Upload Component

```typescript
const ImageUpload: React.FC<{ projectId: string }> = ({ projectId }) => {
  const uploadImage = async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('alt', 'User uploaded image');

    const response = await fetch(`/api/projects/${projectId}/images`, {
      method: 'POST',
      body: formData,
    });

    return await response.json();
  };

  return (
    <input
      type="file"
      accept="image/*"
      onChange={(e) => {
        const file = e.target.files?.[0];
        if (file) uploadImage(file);
      }}
    />
  );
};
```

#### Image Management Hook

```typescript
const useProjectImages = (projectId: string) => {
  const [images, setImages] = useState<ProjectImage[]>([]);

  const loadImages = async () => {
    const response = await fetch(`/api/projects/${projectId}/images`);
    const data = await response.json();
    setImages(data);
  };

  const updateTransform = async (imageId: string, transform: Transform) => {
    await fetch(`/api/projects/${projectId}/images/${imageId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ transform }),
    });
    await loadImages(); // Refresh
  };

  const deleteImage = async (imageId: string) => {
    await fetch(`/api/projects/${projectId}/images/${imageId}`, {
      method: "DELETE",
    });
    await loadImages(); // Refresh
  };

  return { images, loadImages, updateTransform, deleteImage };
};
```

### 5. **Migration Strategy**

#### Phase 1: Database Setup

1. Create database tables
2. Set up file storage system
3. Implement basic CRUD APIs

#### Phase 2: Upload Functionality

1. Add image upload UI
2. Implement file validation and processing
3. Add progress indicators and error handling

#### Phase 3: Advanced Features

1. Image optimization and resizing
2. Thumbnail generation
3. Batch operations
4. Image versioning

#### Phase 4: Performance & Security

1. CDN integration
2. Access control and permissions
3. Rate limiting and quotas
4. Image compression and optimization

## Security Considerations

### 1. **File Validation**

- File type restrictions (JPEG, PNG, GIF, WebP)
- File size limits (e.g., 10MB max)
- Image dimension limits
- Malware scanning

### 2. **Access Control**

- User authentication required
- Project-based permissions
- Role-based access (owner, editor, viewer)
- Secure file URLs with expiration

### 3. **Storage Security**

- Encrypted file storage
- Secure file naming (no user input in paths)
- Regular security audits
- Backup and disaster recovery

## Performance Optimization

### 1. **Image Processing**

- Automatic compression
- Multiple size variants (thumbnail, medium, full)
- Format optimization (WebP when supported)
- Progressive JPEG encoding

### 2. **Delivery Optimization**

- CDN integration
- Lazy loading
- Image caching headers
- Responsive image serving

### 3. **Database Optimization**

- Proper indexing
- Query optimization
- Connection pooling
- Caching strategies

## Conclusion

The current temporary solution provides immediate functionality for displaying predefined images while establishing the foundation for a robust, database-driven image management system. The production solution will offer full CRUD capabilities, user uploads, security, and performance optimization suitable for a professional application.
