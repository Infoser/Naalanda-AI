# 🌳 BST Visualizer - START HERE

Welcome to the Binary Search Tree Visualizer! This guide will get you up and running in minutes.

---

## 🚀 Quick Start (3 Steps)

### ⚡ FASTEST METHOD

#### Windows Users:
1. Double-click **`SETUP.bat`** (installs everything)
2. Double-click **`RUN.bat`** (starts the app)
3. Browser opens automatically! 🎉

#### Mac/Linux Users:
1. Open Terminal in this folder
2. Run: `./setup.sh` (installs everything)
3. Run: `./run.sh` (starts the app)
4. Browser opens automatically! 🎉

---

## 📖 Documentation Files

Choose your path:

### 🎯 Just Want to Use It?
→ **Read: QUICKSTART.md**
- Simple, beginner-friendly guide
- Pictures and examples
- Step-by-step instructions

### 🛠️ Need Detailed Installation Help?
→ **Read: INSTALLATION_GUIDE.md**
- Complete installation guide
- Troubleshooting section
- Multiple installation methods
- System requirements
- Advanced configuration

### 📚 Want Full Documentation?
→ **Read: README.md**
- Project overview
- All features explained
- Technical details
- Project structure

---

## ⚙️ Prerequisites

**You need Node.js installed:**

### Check if you have it:
```bash
node --version
```

### Don't have it?
1. Go to: **https://nodejs.org/**
2. Download the **LTS version**
3. Install it (just click Next → Next → Install)
4. Restart your computer
5. Come back and run the setup script!

---

## 🎮 First Time Using the App?

Once the app opens in your browser:

1. **Click "Create Random Tree"**
   - Instantly creates a BST with random numbers

2. **Try Inserting a Node**
   - Type a number (like `42`)
   - Click "Insert(v)" or press Enter

3. **Search for a Value**
   - Type an existing number
   - Click "Search(v)"
   - Watch the search path light up!

4. **Try a Traversal**
   - Click "Preorder Traversal"
   - Watch the animation!
   - Use the speed slider to go faster/slower

---

## 📁 Project Structure

```
bst-visualizer/
├── 📄 START_HERE.md          ← You are here!
├── 📄 QUICKSTART.md           ← Beginner guide
├── 📄 INSTALLATION_GUIDE.md   ← Detailed install help
├── 📄 README.md               ← Full documentation
│
├── 🪟 SETUP.bat              ← Windows setup script
├── 🪟 RUN.bat                ← Windows run script
├── 🐧 setup.sh               ← Mac/Linux setup script
├── 🐧 run.sh                 ← Mac/Linux run script
│
├── 📦 package.json           ← Dependencies list
├── ⚙️ vite.config.js         ← Build configuration
├── 🌐 index.html             ← Entry HTML file
│
└── 📂 src/
    ├── main.jsx              ← React entry point
    └── BSTVisualizer.jsx     ← Main app component
```

---

## 🆘 Having Issues?

### Common Problems & Quick Fixes:

**"node: command not found"**
→ Install Node.js from https://nodejs.org/

**"Port 3000 is already in use"**
→ Close other apps or edit vite.config.js (change port to 3001)

**"Cannot find module"**
→ Run the setup script again

**Tree doesn't appear**
→ Try a different browser (Chrome recommended)
→ Press F12 and check for errors

### Still stuck?
Read **INSTALLATION_GUIDE.md** for detailed troubleshooting!

---

## 🎨 Features You'll Love

- ✅ **Interactive Operations**: Insert, Remove, Search
- ✅ **Beautiful Animations**: Smooth, professional UI
- ✅ **Three Traversal Types**: Preorder, Inorder, Postorder
- ✅ **Speed Control**: 0.5x to 3x speed
- ✅ **Random Trees**: Generate random BSTs instantly
- ✅ **Real-time Stats**: Tree size and height
- ✅ **Search Path Highlighting**: Visual search feedback
- ✅ **Pause/Resume**: Control traversal animations

---

## 🎓 Learning Resources

### What is a Binary Search Tree?
A BST is a tree where:
- Left children < Parent
- Right children > Parent
- Makes searching very fast (O(log n))

### Traversal Types:
- **Preorder**: Root → Left → Right (good for copying)
- **Inorder**: Left → Root → Right (gives sorted order!)
- **Postorder**: Left → Right → Root (good for deletion)

---

## 💡 Pro Tips

1. **Start with Random Tree** - Click "Create Random Tree" first
2. **Try Small Numbers** - Easier to follow (10-99)
3. **Slow Down Traversals** - Set speed to 0.5x to learn
4. **Watch Search Paths** - Yellow highlights show the search route
5. **No Duplicates** - BSTs don't allow duplicate values

---

## 🛑 How to Stop the App

In the terminal where it's running:
- Press **`Ctrl + C`**
- Type **`Y`** if asked

To run again:
- Windows: Double-click `RUN.bat`
- Mac/Linux: Run `./run.sh`

---

## 🌟 Next Steps

### Beginners:
1. Read QUICKSTART.md
2. Play with the app
3. Try different operations
4. Experiment with traversals

### Developers:
1. Read README.md
2. Explore src/BSTVisualizer.jsx
3. Modify colors, animations
4. Add new features
5. Build something awesome!

---

## 📊 Technical Stack

- **React 18** - UI Framework
- **Vite** - Fast build tool
- **Canvas API** - Tree rendering
- **Lucide React** - Beautiful icons
- **Space Mono** - Monospace font

---

## 🎉 You're All Set!

If you haven't already:

1. ✅ Run the setup script (SETUP.bat or setup.sh)
2. ✅ Run the app (RUN.bat or run.sh)
3. ✅ Open http://localhost:3000 in your browser
4. ✅ Start visualizing!

**Enjoy exploring Binary Search Trees! 🌳**

---

## 📞 Need Help?

1. Check **QUICKSTART.md** for basic usage
2. Check **INSTALLATION_GUIDE.md** for detailed troubleshooting
3. Check **README.md** for technical documentation
4. Press F12 in browser to see console errors

---

**Happy Coding! 💻✨**
