# Quick Start Guide - BST Visualizer

## For Absolute Beginners 🚀

Follow these exact steps to run the BST Visualizer on your computer:

---

## ⚡ Prerequisites Check

### Do you have Node.js?

Open Terminal/Command Prompt and type:
```bash
node --version
```

- ✅ If you see something like `v16.0.0` or higher → **You're ready!**
- ❌ If you see "command not found" → **Install Node.js first**

### Install Node.js (if needed)

1. Go to https://nodejs.org/
2. Download the **LTS version** (recommended)
3. Run the installer
4. Click "Next" until installation completes
5. Restart your computer
6. Verify: `node --version` should now work

---

## 📦 Step-by-Step Installation

### Step 1: Download the Project

Save all the project files to a folder, for example:
- Windows: `C:\Users\YourName\Desktop\bst-visualizer`
- Mac/Linux: `~/Desktop/bst-visualizer`

### Step 2: Open Terminal in Project Folder

**Windows:**
1. Open the `bst-visualizer` folder in File Explorer
2. Click in the address bar at the top
3. Type `cmd` and press Enter
4. Terminal opens in the correct folder ✅

**Mac:**
1. Open the `bst-visualizer` folder in Finder
2. Right-click the folder
3. Select "New Terminal at Folder" (or use Terminal and `cd` command)

**Linux:**
1. Open the `bst-visualizer` folder
2. Right-click → "Open in Terminal"

### Step 3: Install Dependencies

Copy and paste this command:

```bash
npm install
```

Press **Enter** and wait (1-3 minutes).

You'll see lots of text scrolling. Wait for it to finish. You should see:

```
added 234 packages, and audited 235 packages in 45s
```

### Step 4: Start the Application

Copy and paste this command:

```bash
npm run dev
```

Press **Enter**.

You should see:

```
  VITE v4.4.5  ready in 500 ms

  ➜  Local:   http://localhost:3000/
```

### Step 5: Open in Browser

Your browser should automatically open to `http://localhost:3000`

If not, manually open your browser and go to:
```
http://localhost:3000
```

---

## 🎉 You're Done!

You should now see the BST Visualizer interface!

---

## 🎮 How to Use the App

### Creating Your First Tree

1. **Create Random Tree**
   - Click the green "Create Random Tree" button
   - A tree with 15-25 random nodes appears

2. **Insert a Node**
   - Type a number (e.g., `42`) in the input box
   - Click "Insert(v)" or press Enter
   - Watch it appear in the tree!

3. **Search for a Node**
   - Type an existing number
   - Click "Search(v)"
   - The path lights up in yellow

4. **Remove a Node**
   - Type an existing number
   - Click "Remove(v)"
   - The node disappears

### Try the Traversals

1. Click **"Preorder Traversal"**
2. Watch the orange highlight move through nodes
3. See the sequence appear in the blue box
4. Use the speed slider to go faster/slower
5. Pause/play with the buttons

Try all three traversal types:
- **Preorder**: Root first, then left, then right
- **Inorder**: Left first, then root, then right (gives sorted order!)
- **Postorder**: Left first, then right, then root

---

## 🛑 How to Stop the App

Press `Ctrl + C` in the terminal (or `Cmd + C` on Mac)

Type `Y` if asked to confirm.

---

## 🔄 How to Run Again

1. Open terminal in the project folder (same as Step 2 above)
2. Type: `npm run dev`
3. Press Enter
4. Open browser to `http://localhost:3000`

That's it!

---

## ❓ Common Issues & Fixes

### "Port 3000 is already in use"

**Solution:** Another app is using port 3000.

1. Close any other apps running on port 3000
2. OR edit `vite.config.js`, change `port: 3000` to `port: 3001`
3. Run `npm run dev` again

### "Cannot find module 'react'"

**Solution:** Dependencies not installed.

```bash
npm install
```

### Terminal says "npm: command not found"

**Solution:** Node.js not installed or not in PATH.

1. Install Node.js from https://nodejs.org/
2. Restart computer
3. Try again

### Tree doesn't show up

**Solution:** 

1. Press F12 to open browser console
2. Check for errors (red text)
3. Try refreshing the page (F5)
4. Try a different browser (Chrome recommended)

### Everything is working but nothing happens when I click buttons

**Solution:**

1. Make sure you typed a number in the input field
2. Try clicking "Create Random Tree" first
3. Check if JavaScript is enabled in your browser

---

## 💡 Tips

- The tree automatically arranges itself beautifully
- Smaller numbers go left, larger go right
- The height and size update automatically
- Duplicate values won't be inserted (BST rule!)
- Orange = current node being visited
- Yellow = search path

---

## 🎓 Learn More

**What is a Binary Search Tree?**
- A tree where left children are smaller
- Right children are larger
- Makes searching super fast!

**Traversals:**
- **Preorder**: Used for copying trees
- **Inorder**: Gets elements in sorted order
- **Postorder**: Used for deleting trees

---

## 📧 Need Help?

If you're stuck:
1. Check error messages in terminal
2. Check browser console (F12)
3. Make sure Node.js version is 16+
4. Try deleting `node_modules` folder and running `npm install` again

---

## 🚀 Next Steps

Once you're comfortable:
- Try inserting your own custom values
- Challenge: Create a balanced tree manually
- Explore the code in `src/BSTVisualizer.jsx`
- Modify colors, speeds, or add new features!

Happy visualizing! 🌳
