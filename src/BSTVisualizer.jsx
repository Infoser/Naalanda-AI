import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';

// BST Node class
class TreeNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
    this.x = 0;
    this.y = 0;
  }
}

// BST class with operations
class BST {
  constructor() {
    this.root = null;
    this.size = 0;
    this.height = 0;
  }

  insert(value) {
    const newNode = new TreeNode(value);
    if (!this.root) {
      this.root = newNode;
      this.size = 1;
      this.height = 1;
      return true;
    }

    let current = this.root;
    while (true) {
      if (value === current.value) return false; // Duplicate
      
      if (value < current.value) {
        if (!current.left) {
          current.left = newNode;
          this.size++;
          this.updateHeight();
          return true;
        }
        current = current.left;
      } else {
        if (!current.right) {
          current.right = newNode;
          this.size++;
          this.updateHeight();
          return true;
        }
        current = current.right;
      }
    }
  }

  search(value) {
    let current = this.root;
    const path = [];
    
    while (current) {
      path.push(current.value);
      if (value === current.value) return { found: true, path };
      current = value < current.value ? current.left : current.right;
    }
    return { found: false, path };
  }

  remove(value) {
    this.root = this.removeNode(this.root, value);
    this.updateHeight();
  }

  removeNode(node, value) {
    if (!node) return null;

    if (value < node.value) {
      node.left = this.removeNode(node.left, value);
      return node;
    } else if (value > node.value) {
      node.right = this.removeNode(node.right, value);
      return node;
    } else {
      // Node to delete found
      this.size--;

      // Case 1: No children
      if (!node.left && !node.right) return null;

      // Case 2: One child
      if (!node.left) return node.right;
      if (!node.right) return node.left;

      // Case 3: Two children
      let minRight = node.right;
      while (minRight.left) minRight = minRight.left;
      node.value = minRight.value;
      node.right = this.removeNode(node.right, minRight.value);
      return node;
    }
  }

  preorderTraversal() {
    const result = [];
    const traverse = (node) => {
      if (!node) return;
      result.push(node.value);
      traverse(node.left);
      traverse(node.right);
    };
    traverse(this.root);
    return result;
  }

  inorderTraversal() {
    const result = [];
    const traverse = (node) => {
      if (!node) return;
      traverse(node.left);
      result.push(node.value);
      traverse(node.right);
    };
    traverse(this.root);
    return result;
  }

  postorderTraversal() {
    const result = [];
    const traverse = (node) => {
      if (!node) return;
      traverse(node.left);
      traverse(node.right);
      result.push(node.value);
    };
    traverse(this.root);
    return result;
  }

  updateHeight() {
    const calcHeight = (node) => {
      if (!node) return 0;
      return 1 + Math.max(calcHeight(node.left), calcHeight(node.right));
    };
    this.height = calcHeight(this.root);
  }

  getNodePositions(width, height) {
    if (!this.root) return [];
    
    const positions = [];
    const levelWidth = width / (this.height + 1);
    
    const calculatePositions = (node, x, y, level, minX, maxX) => {
      if (!node) return;
      
      node.x = x;
      node.y = y;
      positions.push({ ...node, level });
      
      const nextY = y + 100;
      const spread = (maxX - minX) / 2;
      
      if (node.left) {
        const leftX = x - spread / 2;
        calculatePositions(node.left, leftX, nextY, level + 1, minX, x);
      }
      
      if (node.right) {
        const rightX = x + spread / 2;
        calculatePositions(node.right, rightX, nextY, level + 1, x, maxX);
      }
    };
    
    calculatePositions(this.root, width / 2, 50, 0, 0, width);
    return positions;
  }
}

const BSTVisualizer = () => {
  const [bst, setBst] = useState(new BST());
  const [inputValue, setInputValue] = useState('');
  const [traversalType, setTraversalType] = useState('preorder');
  const [traversalSequence, setTraversalSequence] = useState([]);
  const [currentTraversalIndex, setCurrentTraversalIndex] = useState(-1);
  const [isTraversing, setIsTraversing] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [highlightedNodes, setHighlightedNodes] = useState(new Set());
  const [searchPath, setSearchPath] = useState([]);
  const [message, setMessage] = useState('');
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  // Initialize with sample tree
  useEffect(() => {
    const initialTree = new BST();
    const values = [36, 5, 98, 2, 14, 49, 83, 24, 37, 72, 93, 20, 28, 61, 78, 97, 26, 33, 77];
    values.forEach(val => initialTree.insert(val));
    setBst(initialTree);
  }, []);

  // Draw the tree
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    
    ctx.clearRect(0, 0, width, height);
    
    const positions = bst.getNodePositions(width, height);
    
    // Draw edges
    positions.forEach(node => {
      if (node.left) {
        const leftNode = positions.find(n => n.value === node.left.value);
        if (leftNode) {
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(leftNode.x, leftNode.y);
          ctx.strokeStyle = '#d11212';
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      }
      if (node.right) {
        const rightNode = positions.find(n => n.value === node.right.value);
        if (rightNode) {
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(rightNode.x, rightNode.y);
          ctx.strokeStyle = '#fb3c3c';
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      }
    });
    
    // Draw nodes
    positions.forEach(node => {
      const isHighlighted = highlightedNodes.has(node.value);
      const isInSearchPath = searchPath.includes(node.value);
      
      ctx.beginPath();
      ctx.arc(node.x, node.y, 20, 0, 2 * Math.PI);
      ctx.fillStyle = isHighlighted ? '#16f925' : isInSearchPath ? '#fbbf24' : '#fb923c';
      ctx.fill();
      ctx.strokeStyle = '#ea0c0c';
      ctx.lineWidth = 2;
      ctx.stroke();
      
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 14px "Space Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(node.value, node.x, node.y);
    });
  }, [bst, highlightedNodes, searchPath]);

  const handleInsert = () => {
    const value = parseInt(inputValue);
    if (isNaN(value)) {
      setMessage('Please enter a valid number');
      return;
    }
    
    const newBst = new BST();
    newBst.root = bst.root;
    newBst.size = bst.size;
    newBst.height = bst.height;
    
    if (newBst.insert(value)) {
      setBst(newBst);
      setMessage(`Inserted ${value}`);
      setInputValue('');
    } else {
      setMessage(`${value} already exists in the tree`);
    }
  };

  const handleRemove = () => {
    const value = parseInt(inputValue);
    if (isNaN(value)) {
      setMessage('Please enter a valid number');
      return;
    }
    
    const newBst = new BST();
    newBst.root = bst.root;
    newBst.size = bst.size;
    newBst.height = bst.height;
    
    newBst.remove(value);
    setBst(newBst);
    setMessage(`Removed ${value}`);
    setInputValue('');
  };

  const handleSearch = () => {
    const value = parseInt(inputValue);
    if (isNaN(value)) {
      setMessage('Please enter a valid number');
      return;
    }
    
    const result = bst.search(value);
    setSearchPath(result.path);
    setMessage(result.found ? `Found ${value}!` : `${value} not found`);
    
    setTimeout(() => setSearchPath([]), 2000);
  };

  const startTraversal = (type) => {
    setTraversalType(type);
    let sequence;
    
    switch(type) {
      case 'preorder':
        sequence = bst.preorderTraversal();
        break;
      case 'inorder':
        sequence = bst.inorderTraversal();
        break;
      case 'postorder':
        sequence = bst.postorderTraversal();
        break;
      default:
        sequence = [];
    }
    
    setTraversalSequence(sequence);
    setCurrentTraversalIndex(0);
    setIsTraversing(true);
    setIsPaused(false);
  };

  useEffect(() => {
    if (isTraversing && !isPaused && currentTraversalIndex < traversalSequence.length) {
      animationRef.current = setTimeout(() => {
        setHighlightedNodes(new Set([traversalSequence[currentTraversalIndex]]));
        setCurrentTraversalIndex(prev => prev + 1);
      }, 1000 / speed);
    } else if (currentTraversalIndex >= traversalSequence.length && isTraversing) {
      setIsTraversing(false);
      setMessage(`${traversalType.charAt(0).toUpperCase() + traversalType.slice(1)} traversal complete!`);
      setTimeout(() => setHighlightedNodes(new Set()), 500);
    }
    
    return () => clearTimeout(animationRef.current);
  }, [isTraversing, isPaused, currentTraversalIndex, traversalSequence, speed, traversalType]);

  const togglePause = () => setIsPaused(!isPaused);
  
  const resetTraversal = () => {
    setIsTraversing(false);
    setIsPaused(false);
    setCurrentTraversalIndex(-1);
    setHighlightedNodes(new Set());
    setTraversalSequence([]);
  };

  const createRandomTree = () => {
    const newBst = new BST();
    const count = 15 + Math.floor(Math.random() * 10);
    const values = new Set();
    
    while (values.size < count) {
      values.add(Math.floor(Math.random() * 100));
    }
    
    Array.from(values).forEach(val => newBst.insert(val));
    setBst(newBst);
    setMessage(`Created random tree with ${count} nodes`);
    resetTraversal();
  };

  const getTraversalCode = () => {
    switch(traversalType) {
      case 'preorder':
        return `if this is null
    return
visit this
Preorder(left)
Preorder(right)`;
      case 'inorder':
        return `if this is null
    return
Inorder(left)
visit this
Inorder(right)`;
      case 'postorder':
        return `if this is null
    return
Postorder(left)
Postorder(right)
visit this`;
      default:
        return '';
    }
  };

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
      display: 'flex',
      fontFamily: '"Space Mono", monospace',
      overflow: 'hidden'
    }}>
      {/* Left Sidebar */}
      <div style={{
        width: '280px',
        background: 'linear-gradient(180deg, #059669 0%, #047857 100%)',
        padding: '24px',
        boxShadow: '4px 0 20px rgba(0,0,0,0.3)',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        overflowY: 'auto'
      }}>
        <h2 style={{
          color: '#fff',
          fontSize: '20px',
          fontWeight: '700',
          marginBottom: '8px',
          letterSpacing: '0.5px'
        }}>BST Operations</h2>
        
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter value"
          style={{
            padding: '12px',
            border: '2px solid #10b981',
            borderRadius: '8px',
            fontSize: '14px',
            fontFamily: 'inherit',
            background: '#fff',
            outline: 'none'
          }}
          onKeyPress={(e) => e.key === 'Enter' && handleInsert()}
        />
        
        <button onClick={createRandomTree} style={buttonStyle}>
          Create Random Tree
        </button>
        
        <button onClick={handleInsert} style={buttonStyle}>
          Insert(v)
        </button>
        
        <button onClick={handleRemove} style={buttonStyle}>
          Remove(v)
        </button>
        
        <button onClick={handleSearch} style={buttonStyle}>
          Search(v)
        </button>
        
        <div style={{
          height: '1px',
          background: 'rgba(255,255,255,0.3)',
          margin: '8px 0'
        }}></div>
        
        <h3 style={{
          color: '#fff',
          fontSize: '16px',
          fontWeight: '600',
          marginTop: '8px'
        }}>Traversals</h3>
        
        <button onClick={() => startTraversal('preorder')} style={buttonStyle}>
          Preorder Traversal
        </button>
        
        <button onClick={() => startTraversal('inorder')} style={buttonStyle}>
          Inorder Traversal
        </button>
        
        <button onClick={() => startTraversal('postorder')} style={buttonStyle}>
          Postorder Traversal
        </button>
        
        {message && (
          <div style={{
            padding: '12px',
            background: 'rgba(255,255,255,0.15)',
            borderRadius: '8px',
            color: '#fff',
            fontSize: '13px',
            marginTop: '8px',
            border: '1px solid rgba(255,255,255,0.25)'
          }}>
            {message}
          </div>
        )}
      </div>

      {/* Main Canvas Area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Header */}
        <div style={{
          padding: '20px 32px',
          background: 'rgba(255,255,255,0.05)',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <h1 style={{
              color: '#fff',
              fontSize: '28px',
              fontWeight: '700',
              margin: 0,
              letterSpacing: '1px'
            }}>Binary Search Tree Visualizer</h1>
            <p style={{
              color: '#94a3b8',
              fontSize: '14px',
              margin: '4px 0 0 0'
            }}>N={bst.size}, h={bst.height}</p>
          </div>
          
          {isTraversing && (
            <div style={{
              display: 'flex',
              gap: '12px',
              alignItems: 'center'
            }}>
              <label style={{ color: '#fff', fontSize: '14px' }}>
                Speed: {speed}x
              </label>
              <input
                type="range"
                min="0.5"
                max="3"
                step="0.5"
                value={speed}
                onChange={(e) => setSpeed(parseFloat(e.target.value))}
                style={{ width: '100px' }}
              />
              
              <button onClick={togglePause} style={iconButtonStyle}>
                {isPaused ? <Play size={20} /> : <Pause size={20} />}
              </button>
              
              <button onClick={resetTraversal} style={iconButtonStyle}>
                <RotateCcw size={20} />
              </button>
            </div>
          )}
        </div>

        {/* Canvas */}
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
          <canvas
            ref={canvasRef}
            width={1500}
            height={800}
            style={{
              width: '100%',
              height: '80%',
              background: 'rgb(255, 255, 255)'
            }}
          />
        </div>

        {/* Traversal Info Panel */}
        {isTraversing && (
          <div style={{
            position: 'absolute',
            bottom: '24px',
            right: '24px',
            width: '400px',
            background: 'linear-gradient(135deg, #0ea5e9 0%, #06b6d4 100%)',
            borderRadius: '12px',
            padding: '20px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
            border: '1px solid rgba(255,255,255,0.2)'
          }}>
            <h3 style={{
              color: '#fff',
              fontSize: '18px',
              fontWeight: '700',
              margin: '0 0 12px 0',
              textTransform: 'capitalize'
            }}>
              {traversalType} Traversal
            </h3>
            
            <p style={{
              color: '#e0f2fe',
              fontSize: '13px',
              margin: '0 0 16px 0',
              lineHeight: '1.6'
            }}>
              {currentTraversalIndex >= traversalSequence.length 
                ? `${traversalType.charAt(0).toUpperCase() + traversalType.slice(1)} traversal of the whole BST is complete.`
                : `Visiting node ${currentTraversalIndex + 1} of ${traversalSequence.length}`
              }
            </p>
            
            <div style={{
              background: 'rgba(0,0,0,0.3)',
              padding: '12px',
              borderRadius: '8px',
              marginBottom: '12px'
            }}>
              <p style={{
                color: '#fff',
                fontSize: '12px',
                margin: '0 0 8px 0',
                fontWeight: '600'
              }}>Visitation sequence:</p>
              <p style={{
                color: '#e0f2fe',
                fontSize: '12px',
                margin: 0,
                wordWrap: 'break-word'
              }}>
                {traversalSequence.slice(0, currentTraversalIndex).join(', ')}
                {currentTraversalIndex < traversalSequence.length && currentTraversalIndex > 0 && '...'}
              </p>
            </div>
            
            <div style={{
              background: '#23165b',
              padding: '16px',
              borderRadius: '8px',
              fontFamily: '"Courier New", monospace'
            }}>
              <pre style={{
                color: '#3b7f55',
                fontSize: '13px',
                margin: 0,
                lineHeight: '1.8',
                fontWeight: '500'
              }}>{getTraversalCode()}</pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const buttonStyle = {
  padding: '12px 16px',
  background: 'rgba(255,255,255,0.95)',
  border: 'none',
  borderRadius: '8px',
  fontSize: '14px',
  fontWeight: '600',
  cursor: 'pointer',
  transition: 'all 0.2s',
  fontFamily: 'inherit',
  color: '#047857',
  boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
};

const iconButtonStyle = {
  padding: '10px',
  background: 'rgba(255,255,255,0.1)',
  border: '1px solid rgba(255,255,255,0.2)',
  borderRadius: '8px',
  color: '#fff',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  transition: 'all 0.2s'
};

export default BSTVisualizer;
