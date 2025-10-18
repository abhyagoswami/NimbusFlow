import React from "react";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  MousePointer2,
  Minus,
  Square,
  Image,
  Type,
  Eraser,
} from "lucide-react";
import { useNavigate } from "react-router";
import Typography from "@/components/ui/typography";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

interface TOCButtonProps {
  sectionId: string;
  children: React.ReactNode;
  isSubItem?: boolean;
}

const TOCButton: React.FC<TOCButtonProps> = ({
  sectionId,
  children,
  isSubItem = false,
}) => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <Button
      variant="link"
      onClick={() => scrollToSection(sectionId)}
      className={`block text-muted-foreground hover:text-foreground transition-colors text-left p-0 mb-0 ${
        isSubItem ? "text-xs" : ""
      }`}
    >
      {children}
    </Button>
  );
};

export const DocumentationPage: React.FC = () => {
  const navigate = useNavigate();

  const handleGoBack = () => {
    navigate(-1);
  };

  return (
    <div className="min-h-screen bg-background -mx-2 sm:-mx-4 lg:-mx-6 -my-6 text-start">
      {/* Header */}
      <div className="border-b bg-background">
        <div className="container flex h-14 items-center px-4 sm:px-6 lg:px-8">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleGoBack}
            className="mr-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <Typography.H4 className="font-semibold">
            Event Planner Documentation
          </Typography.H4>
        </div>
      </div>

      {/* Content */}
      <div className="container py-8 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-8 max-w-7xl mx-auto">
          {/* Table of Contents */}
          <div className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-8 space-y-4">
              <Typography.H4 className="font-semibold mb-4">
                Table of Contents
              </Typography.H4>
              <nav className="space-y-2 text-sm">
                <TOCButton sectionId="overview">Overview</TOCButton>
                <TOCButton sectionId="interface-overview">
                  Interface Overview
                </TOCButton>
                <TOCButton sectionId="drawing-tools">Drawing Tools</TOCButton>
                <div className="ml-4 space-y-1">
                  <TOCButton sectionId="select-tool" isSubItem>
                    Select Tool
                  </TOCButton>
                  <TOCButton sectionId="wall-tool" isSubItem>
                    Wall Tool
                  </TOCButton>
                  <TOCButton sectionId="table-tool" isSubItem>
                    Table Tool
                  </TOCButton>
                  <TOCButton sectionId="image-tool" isSubItem>
                    Image Tool
                  </TOCButton>
                  <TOCButton sectionId="text-tool" isSubItem>
                    Text Tool
                  </TOCButton>
                  <TOCButton sectionId="erase-tool" isSubItem>
                    Erase Tool
                  </TOCButton>
                </div>
                <TOCButton sectionId="guest-assignment">
                  Guest Assignment
                </TOCButton>
                <TOCButton sectionId="canvas-controls">
                  Canvas Controls
                </TOCButton>
                <TOCButton sectionId="keyboard-shortcuts">
                  Keyboard Shortcuts
                </TOCButton>
                <TOCButton sectionId="status-indicators">
                  Status Indicators
                </TOCButton>
                <TOCButton sectionId="tips-best-practices">
                  Tips & Best Practices
                </TOCButton>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 min-w-0 max-w-4xl space-y-8">
            {/* Introduction */}
            <section id="overview">
              <Typography.H1 className="mb-4">
                NimbusFlow Event Planner
              </Typography.H1>
              <Typography.Lead className="mb-6">
                A comprehensive interactive event layout and seating management
                platform built with Konva.js for precise floor plan design and
                guest assignment.
              </Typography.Lead>
              <Typography.P>
                The Event Planner provides two distinct modes for managing your
                events: Design Mode for creating and editing floor plans, and
                Assign Mode for managing guest seating arrangements. This
                documentation covers all available tools, features, and
                workflows.
              </Typography.P>
            </section>

            <Separator />

            {/* Interface Overview */}
            <section id="interface-overview">
              <Typography.H2 className="mb-4">Interface Overview</Typography.H2>
              <div className="grid gap-4 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Design Mode</CardTitle>
                    <CardDescription>
                      Create and edit floor plan layouts with precision tools
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Typography.P className="text-sm">
                      Access drawing tools, table placement, image management,
                      and text annotations. Perfect for initial layout creation
                      and ongoing modifications.
                    </Typography.P>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Assign Mode</CardTitle>
                    <CardDescription>
                      Manage guest seating and table assignments
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Typography.P className="text-sm">
                      Drag-and-drop guest assignment, capacity management, and
                      real-time seating visualization with automatic validation.
                    </Typography.P>
                  </CardContent>
                </Card>
              </div>
            </section>

            <Separator />

            {/* Drawing Tools */}
            <section id="drawing-tools">
              <Typography.H2 className="mb-6">Drawing Tools</Typography.H2>
              <div className="space-y-6">
                {/* Select Tool */}
                <Card id="select-tool">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MousePointer2 className="h-5 w-5" />
                      Select Tool
                    </CardTitle>
                    <CardDescription>
                      Primary tool for object manipulation and selection
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Typography.P>
                      The Select tool is your primary interaction tool for
                      moving, resizing, and selecting objects on the canvas. It
                      provides precise control over all placed elements.
                    </Typography.P>
                    <div className="space-y-2">
                      <Typography.H4 className="text-base">
                        Capabilities:
                      </Typography.H4>
                      <ul className="list-disc list-inside space-y-1 text-sm ml-4">
                        <li>
                          <strong>Object Selection:</strong> Click any object to
                          select and view its properties
                        </li>
                        <li>
                          <strong>Movement:</strong> Drag selected objects to
                          reposition them anywhere on the canvas
                        </li>
                        <li>
                          <strong>Rotation:</strong> Use rotation handles to
                          adjust object orientation
                        </li>
                        <li>
                          <strong>Transform Handles:</strong> Resize objects
                          using corner and edge handles
                        </li>
                      </ul>
                    </div>
                    <div className="bg-muted/50 p-3 rounded-lg">
                      <Typography.Small className="font-medium">
                        Pro Tip:
                      </Typography.Small>
                      <Typography.P className="text-sm mt-1">
                        Press Escape at any time to return to the Select tool
                        from any other tool mode.
                      </Typography.P>
                    </div>
                  </CardContent>
                </Card>

                {/* Wall Tool */}
                <Card id="wall-tool">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Minus className="h-5 w-5" />
                      Wall Tool
                    </CardTitle>
                    <CardDescription>
                      Draw walls, barriers, and structural elements
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Typography.P>
                      Create walls and structural boundaries to define your
                      event space. The Wall tool offers two drawing modes for
                      different workflow preferences.
                    </Typography.P>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Typography.H4 className="text-base flex items-center gap-2">
                          Click Mode{" "}
                          <Badge variant="secondary" className="text-xs">
                            Default
                          </Badge>
                        </Typography.H4>
                        <Typography.P className="text-sm">
                          Click to set the start point, then click again to set
                          the end point. Ideal for precise wall placement with
                          exact positioning.
                        </Typography.P>
                      </div>
                      <div className="space-y-2">
                        <Typography.H4 className="text-base flex items-center gap-2">
                          Drag Mode{" "}
                          <Badge variant="outline" className="text-xs">
                            Alternative
                          </Badge>
                        </Typography.H4>
                        <Typography.P className="text-sm">
                          Click and drag to draw walls continuously. Perfect for
                          sketching rough layouts quickly.
                        </Typography.P>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Typography.H4 className="text-base">
                        Advanced Features:
                      </Typography.H4>
                      <ul className="list-disc list-inside space-y-1 text-sm ml-4">
                        <li>
                          <strong>Smart Snapping:</strong> Walls automatically
                          snap to grid intersections and existing anchor points
                          (can be disabled via Snap to Grid control)
                        </li>
                        <li>
                          <strong>Anchor Points:</strong> Wall endpoints create
                          anchor points for connecting additional walls
                        </li>
                        <li>
                          <strong>Color Customization:</strong> Change wall
                          colors using the color picker in the toolbar
                        </li>
                        <li>
                          <strong>Editing:</strong> Select existing walls to
                          modify their position or delete them
                        </li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>

                {/* Table Tool */}
                <Card id="table-tool">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Square className="h-5 w-5" />
                      Table Tool
                    </CardTitle>
                    <CardDescription>
                      Place and manage seating tables with various
                      configurations
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Typography.P>
                      The Table tool provides comprehensive table management
                      with pre-defined types and custom creation capabilities.
                      Tables are the core elements for guest seating
                      arrangements.
                    </Typography.P>

                    <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800 mb-4">
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-white text-xs font-bold">
                            i
                          </span>
                        </div>
                        <div className="space-y-2">
                          <Typography.Small className="font-medium text-blue-800 dark:text-blue-200">
                            Understanding Grid Units
                          </Typography.Small>
                          <Typography.P className="text-sm text-blue-700 dark:text-blue-300">
                            The canvas uses a grid-based coordinate system where{" "}
                            <strong>1 grid unit = 40 pixels</strong> at default
                            zoom level. This system ensures precise positioning
                            and consistent spacing regardless of zoom level. All
                            dimensions in the interface are displayed in grid
                            units for better spatial understanding.
                          </Typography.P>
                          <Typography.P className="text-xs text-blue-600 dark:text-blue-400">
                            <strong>Example:</strong> A 2.5×1.25 unit table
                            occupies 100×50 pixels on screen at default zoom
                            (2.5 × 40 = 100px).
                          </Typography.P>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Typography.H4 className="text-base">
                        Standard Table Types:
                      </Typography.H4>
                      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        <div className="border rounded-lg p-3 space-y-2">
                          <Typography.Small className="font-medium">
                            Round Tables
                          </Typography.Small>
                          <div className="space-y-1 text-xs">
                            <div>• 2-Seat: 1.5×1.5 units</div>
                            <div>• 4-Seat: 2.0×2.0 units</div>
                            <div>• 6-Seat: 2.5×2.5 units</div>
                          </div>
                        </div>
                        <div className="border rounded-lg p-3 space-y-2">
                          <Typography.Small className="font-medium">
                            Rectangle Tables
                          </Typography.Small>
                          <div className="space-y-1 text-xs">
                            <div>• 2-Seat: 2.5×1.25 units</div>
                            <div>• 4-Seat: 3.5×1.75 units</div>
                            <div>• 6-Seat: 4.0×2.0 units</div>
                          </div>
                        </div>
                        <div className="border rounded-lg p-3 space-y-2">
                          <Typography.Small className="font-medium">
                            Custom Tables
                          </Typography.Small>
                          <div className="space-y-1 text-xs">
                            <div>• Any capacity (1-20+)</div>
                            <div>• Custom dimensions</div>
                            <div>• Custom colors</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Typography.H4 className="text-base">
                        Table Operations:
                      </Typography.H4>
                      <ul className="list-disc list-inside space-y-1 text-sm ml-4">
                        <li>
                          <strong>Placement:</strong> Select table type from
                          sidebar, then click on canvas to place
                        </li>
                        <li>
                          <strong>Rotation:</strong> Tables can be rotated to
                          any angle for optimal space utilization
                        </li>
                        <li>
                          <strong>Copy/Paste:</strong> Duplicate tables using
                          Ctrl+C/Ctrl+V (Cmd+C/Cmd+V on Mac)
                        </li>
                        <li>
                          <strong>Custom Creation:</strong> Click "Custom"
                          button to create tables with specific requirements
                        </li>
                        <li>
                          <strong>Capacity Management:</strong> Each table shows
                          current assignments vs. maximum capacity
                        </li>
                      </ul>
                    </div>

                    <div className="bg-blue-50 dark:bg-blue-950/20 p-3 rounded-lg border border-blue-200 dark:border-blue-800">
                      <Typography.Small className="font-medium text-blue-800 dark:text-blue-200">
                        Assignment Integration:
                      </Typography.Small>
                      <Typography.P className="text-sm mt-1 text-blue-700 dark:text-blue-300">
                        Tables placed in Design Mode are immediately available
                        for guest assignments in Assign Mode. The system tracks
                        capacity and prevents over-assignment automatically.
                      </Typography.P>
                    </div>
                  </CardContent>
                </Card>

                {/* Image Tool */}
                <Card id="image-tool">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Image className="h-5 w-5" />
                      Image Tool
                    </CardTitle>
                    <CardDescription>
                      Add and manipulate images, floor plans, and visual
                      references
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Typography.P>
                      Import images to enhance your floor plan with venue
                      photos, architectural drawings, or decorative elements.
                      The Image tool provides full manipulation capabilities.
                    </Typography.P>
                    <div className="space-y-2">
                      <Typography.H4 className="text-base">
                        Image Management:
                      </Typography.H4>
                      <ul className="list-disc list-inside space-y-1 text-sm ml-4">
                        <li>
                          <strong>Import:</strong> Click "Add Image" to upload
                          JPG, PNG, or other image formats
                        </li>
                        <li>
                          <strong>Positioning:</strong> Drag images to position
                          them anywhere on the canvas
                        </li>
                        <li>
                          <strong>Resizing:</strong> Use transform handles to
                          scale images proportionally
                        </li>
                        <li>
                          <strong>Layering:</strong> Images can be placed behind
                          or in front of other elements
                        </li>
                        <li>
                          <strong>Visibility Toggle:</strong> Show/hide all
                          images using the visibility control
                        </li>
                        <li>
                          <strong>Selection:</strong> Click images to select and
                          view properties in the info panel
                        </li>
                      </ul>
                    </div>
                    <div className="bg-muted/50 p-3 rounded-lg">
                      <Typography.Small className="font-medium">
                        Use Cases:
                      </Typography.Small>
                      <Typography.P className="text-sm mt-1">
                        Import venue floor plans as background references, add
                        company logos, or include decorative elements to
                        visualize the complete event setup.
                      </Typography.P>
                    </div>
                  </CardContent>
                </Card>

                {/* Text Tool */}
                <Card id="text-tool">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Type className="h-5 w-5" />
                      Text Tool
                    </CardTitle>
                    <CardDescription>
                      Add labels, annotations, and text elements
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Typography.P>
                      Add text labels and annotations to your floor plan for
                      clear communication and documentation. Perfect for
                      labeling areas, adding notes, or creating signage.
                    </Typography.P>
                    <div className="space-y-2">
                      <Typography.H4 className="text-base">
                        Text Features:
                      </Typography.H4>
                      <ul className="list-disc list-inside space-y-1 text-sm ml-4">
                        <li>
                          <strong>Creation:</strong> Click anywhere on canvas to
                          add new text elements
                        </li>
                        <li>
                          <strong>Editing:</strong> Double-click existing text
                          to edit content inline
                        </li>
                        <li>
                          <strong>Positioning:</strong> Drag text elements to
                          reposition them precisely
                        </li>
                        <li>
                          <strong>Styling:</strong> Text inherits theme colors
                          and maintains readability
                        </li>
                        <li>
                          <strong>Selection:</strong> Click to select text and
                          view properties
                        </li>
                      </ul>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Typography.Small className="font-medium">
                          Common Uses:
                        </Typography.Small>
                        <ul className="list-disc list-inside space-y-1 text-xs ml-4">
                          <li>Area labels (Dance Floor, Bar, etc.)</li>
                          <li>Table numbers and names</li>
                          <li>Entrance/exit markers</li>
                          <li>Special instructions</li>
                        </ul>
                      </div>
                      <div className="space-y-2">
                        <Typography.Small className="font-medium">
                          Editing Controls:
                        </Typography.Small>
                        <ul className="list-disc list-inside space-y-1 text-xs ml-4">
                          <li>Enter: Confirm text changes</li>
                          <li>Escape: Cancel editing</li>
                          <li>Delete: Remove selected text</li>
                          <li>Click away: Auto-save changes</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Erase Tool */}
                <Card id="erase-tool">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Eraser className="h-5 w-5" />
                      Erase Tool
                    </CardTitle>
                    <CardDescription>
                      Remove objects and elements from the canvas
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Typography.P>
                      The Erase tool provides a quick way to remove objects from
                      your floor plan. Simply click on any object to delete it
                      immediately.
                    </Typography.P>
                    <div className="space-y-2">
                      <Typography.H4 className="text-base">
                        Deletion Methods:
                      </Typography.H4>
                      <ul className="list-disc list-inside space-y-1 text-sm ml-4">
                        <li>
                          <strong>Erase Tool:</strong> Click on objects to
                          remove them instantly
                        </li>
                        <li>
                          <strong>Select + Delete:</strong> Use Select tool,
                          then press Delete or Backspace key
                        </li>
                        <li>
                          <strong>Context Actions:</strong> Right-click for
                          additional deletion options (where available)
                        </li>
                      </ul>
                    </div>
                    <div className="bg-red-50 dark:bg-red-950/20 p-3 rounded-lg border border-red-200 dark:border-red-800">
                      <Typography.Small className="font-medium text-red-800 dark:text-red-200">
                        Deletion Warning:
                      </Typography.Small>
                      <Typography.P className="text-sm mt-1 text-red-700 dark:text-red-300">
                        Deleted objects cannot be recovered. When deleting
                        tables with assigned guests, those guests will be
                        automatically unassigned and moved to the unassigned
                        list.
                      </Typography.P>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>

            <Separator />

            {/* Guest Assignment */}
            <section id="guest-assignment">
              <Typography.H2 className="mb-6">
                Guest Assignment System
              </Typography.H2>
              <div className="space-y-6">
                <Typography.P>
                  The guest assignment system provides intuitive drag-and-drop
                  functionality for managing seating arrangements with real-time
                  validation and capacity management.
                </Typography.P>

                <Card>
                  <CardHeader>
                    <CardTitle>Assignment Workflow</CardTitle>
                    <CardDescription>
                      Step-by-step process for assigning guests to tables
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-3">
                        <Typography.H4 className="text-base">
                          Unassigned Guests
                        </Typography.H4>
                        <ul className="list-disc list-inside space-y-1 text-sm ml-4">
                          <li>View all guests without table assignments</li>
                          <li>Search and filter by guest name</li>
                          <li>Click guest to start assignment process</li>
                          <li>Guest count shows total unassigned</li>
                        </ul>
                      </div>
                      <div className="space-y-3">
                        <Typography.H4 className="text-base">
                          Assignment Process
                        </Typography.H4>
                        <ul className="list-disc list-inside space-y-1 text-sm ml-4">
                          <li>Select guest from unassigned list</li>
                          <li>Click on desired table on canvas</li>
                          <li>System validates table capacity</li>
                          <li>Confirmation message appears</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Capacity Management</CardTitle>
                    <CardDescription>
                      Automatic validation and capacity tracking
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Typography.P>
                      The system automatically prevents over-assignment and
                      provides real-time feedback on table capacity status.
                    </Typography.P>
                    <div className="space-y-2">
                      <Typography.H4 className="text-base">
                        Validation Features:
                      </Typography.H4>
                      <ul className="list-disc list-inside space-y-1 text-sm ml-4">
                        <li>
                          <strong>Capacity Checking:</strong> Prevents
                          assignment when table is full
                        </li>
                        <li>
                          <strong>Visual Indicators:</strong> Tables show
                          current vs. maximum capacity
                        </li>
                        <li>
                          <strong>Error Messages:</strong> Clear feedback when
                          assignment fails
                        </li>
                        <li>
                          <strong>Success Confirmation:</strong> Immediate
                          confirmation of successful assignments
                        </li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Assignment Management</CardTitle>
                    <CardDescription>
                      Tools for managing existing assignments
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-3">
                        <Typography.H4 className="text-base">
                          Assigned Guests List
                        </Typography.H4>
                        <ul className="list-disc list-inside space-y-1 text-sm ml-4">
                          <li>View all guests with current assignments</li>
                          <li>See table ID for each guest</li>
                          <li>Search assigned guests by name</li>
                          <li>Quick access to management actions</li>
                        </ul>
                      </div>
                      <div className="space-y-3">
                        <Typography.H4 className="text-base">
                          Management Actions
                        </Typography.H4>
                        <ul className="list-disc list-inside space-y-1 text-sm ml-4">
                          <li>
                            <strong>Locate:</strong> Highlight guest's table on
                            canvas
                          </li>
                          <li>
                            <strong>Unassign:</strong> Remove guest from current
                            table
                          </li>
                          <li>
                            <strong>Reassign:</strong> Move guest to different
                            table
                          </li>
                          <li>
                            <strong>Bulk Operations:</strong> Manage multiple
                            guests
                          </li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Guest Information Modals</CardTitle>
                    <CardDescription>
                      Interactive popups for detailed guest management
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Typography.P>
                      When clicking on a table with assigned guests, two
                      complementary modals appear to provide comprehensive guest
                      information and management options.
                    </Typography.P>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-3">
                        <Typography.H4 className="text-base">
                          Table Assignment Popup
                        </Typography.H4>
                        <ul className="list-disc list-inside space-y-1 text-sm ml-4">
                          <li>Shows table ID and total guest count</li>
                          <li>Lists all guests assigned to the table</li>
                          <li>Displays colored status and role badges</li>
                          <li>Provides quick unassign and info buttons</li>
                          <li>Positioned above the selected table</li>
                        </ul>
                      </div>
                      <div className="space-y-3">
                        <Typography.H4 className="text-base">
                          Extended Guest Info Modal
                        </Typography.H4>
                        <ul className="list-disc list-inside space-y-1 text-sm ml-4">
                          <li>Detailed guest information including email</li>
                          <li>Party size and unique claim code</li>
                          <li>Colored status and role indicators</li>
                          <li>
                            Guest tags and dietary/disability requirements
                          </li>
                          <li>Personal notes and special requirements</li>
                          <li>Smart positioning near table popup</li>
                        </ul>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Typography.H4 className="text-base">
                        Color-Coded Badges:
                      </Typography.H4>
                      <div className="grid gap-3 md:grid-cols-2">
                        <div>
                          <Typography.Small className="font-medium">
                            Status Colors:
                          </Typography.Small>
                          <ul className="list-disc list-inside space-y-1 text-xs ml-4 mt-1">
                            <li>
                              <span className="inline-block w-3 h-3 bg-green-200 rounded mr-2"></span>
                              Accepted (Green)
                            </li>
                            <li>
                              <span className="inline-block w-3 h-3 bg-red-200 rounded mr-2"></span>
                              Declined (Red)
                            </li>
                            <li>
                              <span className="inline-block w-3 h-3 bg-blue-200 rounded mr-2"></span>
                              Invited (Blue)
                            </li>
                            <li>
                              <span className="inline-block w-3 h-3 bg-purple-200 rounded mr-2"></span>
                              Staff (Purple)
                            </li>
                          </ul>
                        </div>
                        <div>
                          <Typography.Small className="font-medium">
                            Role Colors:
                          </Typography.Small>
                          <ul className="list-disc list-inside space-y-1 text-xs ml-4 mt-1">
                            <li>
                              <span className="inline-block w-3 h-3 bg-orange-200 rounded mr-2"></span>
                              Admin (Orange)
                            </li>
                            <li>
                              <span className="inline-block w-3 h-3 bg-indigo-200 rounded mr-2"></span>
                              Planner (Indigo)
                            </li>
                            <li>
                              <span className="inline-block w-3 h-3 bg-slate-200 rounded mr-2"></span>
                              Guest (Slate)
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Typography.H4 className="text-base">
                        Modal Interaction:
                      </Typography.H4>
                      <ul className="list-disc list-inside space-y-1 text-sm ml-4">
                        <li>
                          <strong>Click Info Button:</strong> Opens extended
                          guest details modal
                        </li>
                        <li>
                          <strong>Smart Positioning:</strong> Extended modal
                          appears close to table popup
                        </li>
                        <li>
                          <strong>Upper Half Tables:</strong> Extended modal
                          starts at table popup center
                        </li>
                        <li>
                          <strong>Lower Half Tables:</strong> Extended modal
                          appears above table popup
                        </li>
                        <li>
                          <strong>Close Buttons:</strong> Independent close
                          controls for each modal
                        </li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>

            <Separator />

            {/* Canvas Controls */}
            <section id="canvas-controls">
              <Typography.H2 className="mb-6">Canvas Controls</Typography.H2>
              <div className="space-y-6">
                <Typography.P>
                  Canvas controls provide essential view and interaction options
                  to customize your design experience. These controls help you
                  work more precisely and efficiently when creating floor plans.
                </Typography.P>

                <Card>
                  <CardHeader>
                    <CardTitle>View Options</CardTitle>
                    <CardDescription>
                      Visual aids and display controls for better design
                      workflow
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-3">
                      <div className="space-y-3">
                        <Typography.H4 className="text-base">
                          Show Grid Lines
                        </Typography.H4>
                        <ul className="list-disc list-inside space-y-1 text-sm ml-4">
                          <li>Displays background grid structure on canvas</li>
                          <li>
                            Shows major and minor grid lines for alignment
                          </li>
                          <li>Can be disabled for cleaner canvas appearance</li>
                          <li>
                            Independent of axis lines and snapping functionality
                          </li>
                        </ul>
                      </div>
                      <div className="space-y-3">
                        <Typography.H4 className="text-base">
                          Show Axis Lines
                        </Typography.H4>
                        <ul className="list-disc list-inside space-y-1 text-sm ml-4">
                          <li>
                            Displays X and Y coordinate axes on the canvas
                          </li>
                          <li>Shows numbered grid coordinates for reference</li>
                          <li>Helps with visual alignment and positioning</li>
                          <li>Toggle on/off based on design needs</li>
                        </ul>
                      </div>
                      <div className="space-y-3">
                        <Typography.H4 className="text-base">
                          Snap to Grid
                        </Typography.H4>
                        <ul className="list-disc list-inside space-y-1 text-sm ml-4">
                          <li>
                            Automatically aligns objects to grid intersections
                          </li>
                          <li>
                            Ensures precise positioning and consistent spacing
                          </li>
                          <li>
                            Can be disabled for free-form artistic placement
                          </li>
                          <li>
                            Works with walls, tables, text, and all placeable
                            objects
                          </li>
                        </ul>
                      </div>
                    </div>

                    <div className="bg-amber-50 dark:bg-amber-950/20 p-4 rounded-lg border border-amber-200 dark:border-amber-800">
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-amber-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-white text-xs font-bold">
                            💡
                          </span>
                        </div>
                        <div className="space-y-2">
                          <Typography.Small className="font-medium text-amber-800 dark:text-amber-200">
                            Pro Tip: Grid Control Combinations
                          </Typography.Small>
                          <div className="text-sm text-amber-700 dark:text-amber-300 space-y-1">
                            <div>
                              <strong>Maximum Precision:</strong> All three ON
                              for complete guidance and accuracy
                            </div>
                            <div>
                              <strong>Clean Precision:</strong> Grid Lines +
                              Snap to Grid ON, Axis Lines OFF
                            </div>
                            <div>
                              <strong>Reference Mode:</strong> Axis Lines + Snap
                              to Grid ON, Grid Lines OFF
                            </div>
                            <div>
                              <strong>Invisible Precision:</strong> Only Snap to
                              Grid ON for clean functional alignment
                            </div>
                            <div>
                              <strong>Artistic Mode:</strong> All OFF for
                              completely organic, unconstrained design
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Zoom and Navigation</CardTitle>
                    <CardDescription>
                      Control your view of the canvas for detailed work
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-3">
                      <div className="space-y-3">
                        <Typography.H4 className="text-base">
                          Zoom Controls
                        </Typography.H4>
                        <ul className="list-disc list-inside space-y-1 text-sm ml-4">
                          <li>Zoom in/out buttons</li>
                          <li>Current zoom percentage display</li>
                          <li>Mouse wheel zooming</li>
                          <li>Reset view to default</li>
                        </ul>
                      </div>
                      <div className="space-y-3">
                        <Typography.H4 className="text-base">
                          Image Controls
                        </Typography.H4>
                        <ul className="list-disc list-inside space-y-1 text-sm ml-4">
                          <li>Add image button</li>
                          <li>Show/hide image toggle</li>
                          <li>Image layer management</li>
                          <li>Background image support</li>
                        </ul>
                      </div>
                      <div className="space-y-3">
                        <Typography.H4 className="text-base">
                          Wall Customization
                        </Typography.H4>
                        <ul className="list-disc list-inside space-y-1 text-sm ml-4">
                          <li>Wall color picker</li>
                          <li>Auto color mode</li>
                          <li>Theme-aware defaults</li>
                          <li>Custom color selection</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>

            <Separator />

            {/* Keyboard Shortcuts */}
            <section id="keyboard-shortcuts">
              <Typography.H2 className="mb-6">Keyboard Shortcuts</Typography.H2>
              <div className="grid gap-4 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>General Navigation</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <Typography.InlineCode>Escape</Typography.InlineCode>
                        <Typography.Small>
                          Cancel operation / Select tool
                        </Typography.Small>
                      </div>
                      <div className="flex justify-between items-center">
                        <Typography.InlineCode>Delete</Typography.InlineCode>
                        <Typography.Small>
                          Remove selected object
                        </Typography.Small>
                      </div>
                      <div className="flex justify-between items-center">
                        <Typography.InlineCode>Enter</Typography.InlineCode>
                        <Typography.Small>
                          Confirm text editing
                        </Typography.Small>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Object Operations</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <Typography.InlineCode>Ctrl+C</Typography.InlineCode>
                        <Typography.Small>Copy selected table</Typography.Small>
                      </div>
                      <div className="flex justify-between items-center">
                        <Typography.InlineCode>Ctrl+V</Typography.InlineCode>
                        <Typography.Small>Paste copied table</Typography.Small>
                      </div>
                      <div className="flex justify-between items-center">
                        <Typography.InlineCode>Cmd+C/V</Typography.InlineCode>
                        <Typography.Small>Mac copy/paste</Typography.Small>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>

            <Separator />

            {/* Status Indicators */}
            <section id="status-indicators">
              <Typography.H2 className="mb-6">Status Indicators</Typography.H2>
              <Typography.P className="mb-4">
                The status checker provides real-time feedback on current
                operations with color-coded indicators and descriptive messages.
              </Typography.P>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <Card>
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <CardTitle className="text-sm">Drawing Mode</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <Typography.Small>
                      "Click to draw" - Wall tool ready for click mode input
                    </Typography.Small>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <CardTitle className="text-sm">Active Drawing</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <Typography.Small>
                      "Drag to draw" - Wall tool in drag mode or guest
                      assignment active
                    </Typography.Small>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                      <CardTitle className="text-sm">Placement Mode</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <Typography.Small>
                      "Click to place table" - Table tool active with selected
                      type
                    </Typography.Small>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                      <CardTitle className="text-sm">Selection Mode</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <Typography.Small>
                      "Object selected" - Table, text, or image selected for
                      manipulation
                    </Typography.Small>
                  </CardContent>
                </Card>
              </div>
            </section>

            <Separator />

            {/* Tips and Best Practices */}
            <section id="tips-best-practices">
              <Typography.H2 className="mb-6">
                Tips and Best Practices
              </Typography.H2>
              <div className="grid gap-4 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Layout Design</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <ul className="list-disc list-inside space-y-2 text-sm">
                      <li>
                        <strong>Start with walls:</strong> Define the space
                        boundaries first
                      </li>
                      <li>
                        <strong>Use Snap to Grid strategically:</strong> Enable
                        for initial placement, disable for copy-paste operations
                        and flexible positioning
                      </li>
                      <li>
                        <strong>Copy-paste workflow:</strong> Turn off Snap to
                        Grid when duplicating tables (Ctrl+C/Ctrl+V) for natural
                        spacing
                      </li>
                      <li>
                        <strong>Plan traffic flow:</strong> Leave adequate space
                        between tables
                      </li>
                      <li>
                        <strong>Consider accessibility:</strong> Ensure
                        wheelchair accessible paths
                      </li>
                      <li>
                        <strong>Test assignments:</strong> Switch to Assign mode
                        to validate layout
                      </li>
                    </ul>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Guest Management</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <ul className="list-disc list-inside space-y-2 text-sm">
                      <li>
                        <strong>Group strategically:</strong> Consider
                        relationships and preferences
                      </li>
                      <li>
                        <strong>Use search:</strong> Quickly find specific
                        guests in large lists
                      </li>
                      <li>
                        <strong>Monitor capacity:</strong> Watch table capacity
                        indicators
                      </li>
                      <li>
                        <strong>Plan for changes:</strong> Keep some flexibility
                        for last-minute adjustments
                      </li>
                      <li>
                        <strong>Use locate feature:</strong> Quickly find
                        assigned guests on the floor plan
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
