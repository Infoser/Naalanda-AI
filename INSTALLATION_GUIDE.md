# Complete Installation Guide - BST Visualizer

## 📋 Table of Contents
- [Option 1: Easiest Method (Scripts)](#option-1-easiest-method-scripts)
- [Option 2: Manual Installation](#option-2-manual-installation)
- [Option 3: Alternative Package Managers](#option-3-alternative-package-managers)
- [Troubleshooting](#troubleshooting)
- [Video Tutorials](#video-tutorials)

---

## ✨ Option 1: Easiest Method (Scripts)

### For Windows Users

1. **Download & Extract**
   - Extract all project files to a folder (e.g., Desktop/bst-visualizer)

2. **Double-click `SETUP.bat`**
   - This installs all dependencies automatically
   - Wait for "Installation Complete!" message

3. **Double-click `RUN.bat`**
   - This starts the application
   - Your browser opens automatically to http://localhost:3000

**That's it!** 🎉

### For Mac/Linux Users

1. **Download & Extract**
   - Extract all project files to a folder

2. **Open Terminal in folder**
   - Right-click folder → "Open in Terminal"

3. **Run setup script**
   ```bash
   ./setup.sh
   ```
   - Installs dependencies automatically

4. **Run the application**
   ```bash
   ./run.sh
   ```
   - Starts the app
   - Browser opens to http://localhost:3000

**Done!** 🎉

---

## 🛠️ Option 2: Manual Installation

### Prerequisites

**Install Node.js:**

1. Go to https://nodejs.org/
2. Download **LTS version** (Long Term Support)
3. Run installer
4. Follow default options (click Next → Next → Install)
5. Restart your computer

**Verify Installation:**

Open Terminal/Command Prompt:
```bash
node --version
# Should show: v16.x.x or higher

npm --version
# Should show: 8.x.x or higher
```

### Installation Steps

**Step 1: Navigate to Project**

```bash
# Windows
cd C:\Users\YourName\Desktop\bst-visualizer

# Mac/Linux
cd ~/Desktop/bst-visualizer
```

**Step 2: Install Dependencies**

```bash
npm install
```

Wait for completion (1-3 minutes). You should see:
```
added 234 packages, and audited 235 packages in 45s
```

**Step 3: Start Development Server**

```bash
npm run dev
```

You should see:
```
  VITE v4.4.5  ready in 500 ms
  
  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

**Step 4: Open Browser**

- Automatically opens, OR
- Manually go to: http://localhost:3000

---

## 🔄 Option 3: Alternative Package Managers

### Using Yarn

```bash
# Install Yarn (if not installed)
npm install -g yarn

# Install dependencies
yarn install

# Start app
yarn dev
```

### Using pnpm

```bash
# Install pnpm (if not installed)
npm install -g pnpm

# Install dependencies
pnpm install

# Start app
pnpm dev
```

---

## 🎯 Quick Reference Commands

### Starting the App
```bash
npm run dev          # Standard method
yarn dev             # If using Yarn
pnpm dev             # If using pnpm
```

### Stopping the App
- Press `Ctrl + C` in terminal
- Type `Y` if prompted

### Reinstalling Dependencies
```bash
# Delete old installation
rm -rf node_modules package-lock.json  # Mac/Linux
# OR
rmdir /s node_modules & del package-lock.json  # Windows

# Fresh install
npm install
```

### Building for Production
```bash
npm run build
npm run preview  # Preview production build
```

---

## 🐛 Troubleshooting

### Problem: "node: command not found"

**Cause:** Node.js not installed or not in PATH

**Solution:**
1. Install Node.js from https://nodejs.org/
2. Restart computer
3. Open a NEW terminal window
4. Try `node --version` again

---

### Problem: "Port 3000 is already in use"

**Cause:** Another application using port 3000

**Solution 1 - Change Port:**
1. Edit `vite.config.js`
2. Change `port: 3000` to `port: 3001`
3. Save and run `npm run dev` again

**Solution 2 - Kill Process:**

**Windows:**
```bash
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F
```

**Mac/Linux:**
```bash
lsof -ti:3000 | xargs kill -9
```

---

### Problem: "Cannot find module 'react'"

**Cause:** Dependencies not installed

**Solution:**
```bash
npm install
```

If still not working:
```bash
rm -rf node_modules package-lock.json
npm install
```

---

### Problem: Installation fails with permission errors

**Mac/Linux Solution:**
```bash
sudo npm install
# OR use nvm (recommended)
```

**Windows Solution:**
- Run Command Prompt as Administrator
- Navigate to project folder
- Run `npm install`

---

### Problem: "npm ERR! ERESOLVE unable to resolve dependency tree"

**Solution:**
```bash
npm install --legacy-peer-deps
```

---

### Problem: Tree doesn't show / Blank screen

**Checks:**
1. Open browser console (F12)
2. Look for JavaScript errors (red text)
3. Check if Canvas is supported:
   ```javascript
   document.createElement('canvas').getContext('2d')
   // Should not return null
   ```

**Solutions:**
- Update browser to latest version
- Try different browser (Chrome recommended)
- Clear browser cache (Ctrl+Shift+Delete)
- Disable browser extensions

---

### Problem: Slow performance

**Solutions:**
1. Close other browser tabs
2. Close other applications
3. Use Chrome/Edge (best performance)
4. Lower animation speed in the app
5. Reduce tree size (use fewer nodes)

---

### Problem: "Vite: Error: listen EACCES: permission denied"

**Mac/Linux Solution:**
```bash
sudo chmod +x node_modules/.bin/vite
npm run dev
```

---

## 💻 System Requirements

### Minimum Requirements
- **OS:** Windows 7+, macOS 10.12+, Ubuntu 18.04+
- **RAM:** 2GB
- **Node.js:** 16.0.0 or higher
- **Browser:** Chrome 90+, Firefox 88+, Safari 14+, Edge 90+

### Recommended
- **RAM:** 4GB or more
- **Node.js:** Latest LTS version
- **Browser:** Latest Chrome/Edge

---

## 📹 Video Tutorials

### Windows Installation
1. Download Node.js from nodejs.org
2. Install Node.js (default options)
3. Extract project zip file
4. Double-click SETUP.bat
5. Double-click RUN.bat

### Mac Installation
1. Download Node.js from nodejs.org
2. Install Node.js (drag to Applications)
3. Extract project zip file
4. Open Terminal in folder
5. Run `./setup.sh`
6. Run `./run.sh`

---

## 🔧 Advanced Configuration

### Changing Port
Edit `vite.config.js`:
```javascript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3001,  // Change this
    open: true
  }
})
```

### Disabling Auto-Open Browser
Edit `vite.config.js`:
```javascript
server: {
  port: 3000,
  open: false  // Change to false
}
```

### Network Access (Access from other devices)
```bash
npm run dev -- --host
```
Then access from other devices using:
```
http://YOUR_LOCAL_IP:3000
```

---

## 📦 What Gets Installed?

When you run `npm install`, these packages are downloaded:

- **react** (18.2.0) - UI library
- **react-dom** (18.2.0) - React DOM rendering
- **lucide-react** (0.263.1) - Icons
- **vite** (4.4.5) - Build tool
- **@vitejs/plugin-react** (4.0.3) - React plugin for Vite

Total size: ~150-200 MB (includes all dependencies)

---

## 🌐 Browser Compatibility

| Browser | Minimum Version | Status |
|---------|----------------|--------|
| Chrome | 90+ | ✅ Fully Supported |
| Firefox | 88+ | ✅ Fully Supported |
| Safari | 14+ | ✅ Fully Supported |
| Edge | 90+ | ✅ Fully Supported |
| Opera | 76+ | ✅ Fully Supported |
| IE 11 | - | ❌ Not Supported |

---

## 🆘 Still Need Help?

### Check These First:
1. ✅ Node.js installed? (`node --version`)
2. ✅ In correct folder? (`ls` or `dir` shows package.json?)
3. ✅ Ran `npm install`?
4. ✅ Port 3000 available?
5. ✅ Browser is modern/updated?

### Error Messages:
- Copy the FULL error message
- Check the Troubleshooting section above
- Look for the error in browser console (F12)

### Common Issues Checklist:
- [ ] Restarted computer after installing Node.js
- [ ] Opened a NEW terminal window
- [ ] Running commands in project folder (where package.json is)
- [ ] Not using old/outdated Node.js version
- [ ] No firewall blocking port 3000

---

## 🎓 Next Steps After Installation

Once you have the app running:

1. **Try the Tutorial** - Use QUICKSTART.md
2. **Explore the Code** - Check src/BSTVisualizer.jsx
3. **Customize** - Change colors, speeds, add features
4. **Learn** - Understand BST algorithms

---

## 📝 Notes

- First install is slower (downloading packages)
- Subsequent runs are instant
- No internet needed after installation
- All data stays on your computer
- Free and open source!

---

**Enjoy visualizing Binary Search Trees! 🌳**
