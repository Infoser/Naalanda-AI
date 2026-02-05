#!/bin/bash

echo "========================================"
echo "   BST Visualizer - Starting..."
echo "========================================"
echo ""

if [ ! -d "node_modules" ]; then
    echo "ERROR: Dependencies not installed!"
    echo "Please run ./setup.sh first."
    echo ""
    exit 1
fi

echo "Starting development server..."
echo "Your browser will open automatically."
echo ""
echo "Press Ctrl+C to stop the server."
echo "========================================"
echo ""

npm run dev
