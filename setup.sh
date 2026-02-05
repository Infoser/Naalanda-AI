#!/bin/bash

echo "========================================"
echo "   BST Visualizer - Setup Script"
echo "========================================"
echo ""

echo "Checking Node.js installation..."
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed!"
    echo "Please download and install Node.js from https://nodejs.org/"
    echo "Then run this script again."
    exit 1
fi

echo "Node.js found!"
node --version
echo ""

echo "Installing dependencies..."
echo "This may take 1-3 minutes..."
echo ""
npm install

if [ $? -ne 0 ]; then
    echo ""
    echo "ERROR: Installation failed!"
    echo "Please check the error messages above."
    exit 1
fi

echo ""
echo "========================================"
echo "   Installation Complete!"
echo "========================================"
echo ""
echo "To start the application, run:"
echo "   npm run dev"
echo ""
echo "Or run: ./run.sh"
echo ""
