# Grain & Grooves - Workshop Order Flow Manager

A lightweight Kanban board application designed specifically for artisan workshops to manage bespoke furniture commissions through production stages.

## Features

- **Three-Column Workflow**: Order Received → In Production → Ready for Shipping
- **Native Drag & Drop**: Smooth HTML5 drag-and-drop interface
- **Task Management**: Create, edit, and delete order cards
- **Workshop Aesthetic**: Clean, maker-focused design with wood tones
- **Persistent Storage**: All data saved in browser localStorage
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Real-time Updates**: Column counts update automatically

## Technology Stack

- Pure HTML5 (Drag & Drop API)
- CSS3 (Grid layout, custom properties)
- Vanilla JavaScript (ES6+)
- localStorage for data persistence

## File Structure

```
kanban-board/
├── index.html       # Main HTML structure
├── style.css        # Complete styling
├── script.js        # Application logic
└── README.md        # This file
```

## Setup Instructions

### Local Development

1. Extract the ZIP file or clone repository
2. Open `index.html` in a modern web browser
3. No build process or dependencies required


## Usage Guide

### Adding Orders
1. Click "+ New Order" button
2. Enter order name (e.g., "Walnut Coffee Table")
3. Add details (e.g., "Live edge, 48x24, matte finish")
4. Click "Save Order"

### Moving Orders
- Click and drag any card to a different column
- Drop it in the desired stage
- Changes save automatically

### Editing Orders
1. Click the ✏️ (edit) icon on any card
2. Update title or description
3. Click "Save Order"

### Deleting Orders
1. Click the 🗑️ (delete) icon
2. Confirm deletion
