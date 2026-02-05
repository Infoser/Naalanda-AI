# BST Visualizer - Interactive Binary Search Tree Visualization

A beautiful, interactive Binary Search Tree visualizer built with React that lets you insert, delete, search, and traverse nodes with animated visualizations.

## Features

- ✨ **Interactive Operations**: Insert, Remove, and Search nodes
- 🎨 **Beautiful Visualization**: Animated tree rendering with Canvas API
- 🔄 **Three Traversal Types**: Preorder, Inorder, and Postorder
- ⚡ **Adjustable Animation Speed**: Control traversal speed from 0.5x to 3x
- 🎲 **Random Tree Generation**: Create random BSTs for testing
- 📊 **Real-time Stats**: View tree size (N) and height (h)
- 🎯 **Search Path Highlighting**: Visual feedback for search operations

## Tech Stack

- React 18
- Vite (Build tool)
- HTML5 Canvas
- Lucide React (Icons)
- Space Mono Font

## Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (version 16 or higher)
  - Download from: https://nodejs.org/
  - Verify installation: `node --version`
  
- **npm** (comes with Node.js)
  - Verify installation: `npm --version`

## Installation & Setup

Follow these steps to run the project locally:

### Step 1: Extract/Download the Project

If you received this as a zip file, extract it to your desired location.

### Step 2: Open Terminal/Command Prompt

- **Windows**: Press `Win + R`, type `cmd`, press Enter
- **Mac**: Press `Cmd + Space`, type "Terminal", press Enter
- **Linux**: Press `Ctrl + Alt + T`

### Step 3: Navigate to Project Directory

```bash
cd path/to/bst-visualizer
```

Example:
```bash
# Windows
cd C:\Users\YourName\Downloads\bst-visualizer

# Mac/Linux
cd ~/Downloads/bst-visualizer
```

### Step 4: Install Dependencies

Run this command to install all required packages:

```bash
npm install
```

This will download all dependencies listed in package.json (React, Vite, Lucide icons, etc.)

**Wait for installation to complete** - this may take 1-3 minutes depending on your internet speed.

### Step 5: Start Development Server

Once installation is complete, run:

```bash
npm run dev
```

You should see output like:
```
  VITE v4.4.5  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

### Step 6: Open in Browser

The application should automatically open in your default browser. If not, manually open:

```
http://localhost:3000
```

## How to Use

### Basic Operations

1. **Insert a Node**
   - Enter a number in the input field
   - Click "Insert(v)" or press Enter
   - The node will be added to the tree in the correct BST position

2. **Remove a Node**
   - Enter the value you want to remove
   - Click "Remove(v)"
   - The node will be deleted while maintaining BST properties

3. **Search for a Node**
   - Enter the value to search
   - Click "Search(v)"
   - The search path will be highlighted in yellow

4. **Create Random Tree**
   - Click "Create Random Tree"
   - A new random BST with 15-25 nodes will be generated

### Traversals

Click any traversal button to see animated visualization:

- **Preorder Traversal**: Root → Left → Right
- **Inorder Traversal**: Left → Root → Right (sorted order)
- **Postorder Traversal**: Left → Right → Root

**During traversal:**
- Adjust speed with the slider (0.5x to 3x)
- Pause/Resume with the play/pause button
- Reset with the reset button

## Project Structure

```
bst-visualizer/
├── index.html              # HTML entry point
├── package.json            # Dependencies and scripts
├── vite.config.js          # Vite configuration
├── src/
│   ├── main.jsx           # React entry point
│   └── BSTVisualizer.jsx  # Main component with BST logic
└── README.md              # This file
```

## Troubleshooting

### Port Already in Use

If port 3000 is already taken:

1. Stop the conflicting application, OR
2. Edit `vite.config.js` and change port to 3001, 3002, etc.

### npm install fails

- Make sure you have Node.js installed correctly
- Try deleting `node_modules` folder and `package-lock.json`
- Run `npm install` again

### Page doesn't load

- Check if the server is running (you should see "VITE ready" message)
- Try a different browser
- Clear browser cache and reload

### Tree not displaying

- Check browser console for errors (F12)
- Make sure Canvas is supported in your browser
- Try a modern browser (Chrome, Firefox, Safari, Edge)

## Building for Production

To create a production build:

```bash
npm run build
```

This creates an optimized build in the `dist` folder.

To preview the production build:

```bash
npm run preview
```

## Keyboard Shortcuts

- **Enter** (when input is focused): Insert value
- **Esc** (during traversal): Reset traversal

## Browser Support

Works best in modern browsers:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

## Performance

- Handles trees up to 100+ nodes smoothly
- Canvas-based rendering for optimal performance
- Efficient tree positioning algorithm

## License

MIT License - feel free to use and modify!

## Credits

Built with ❤️ using React and Canvas API
