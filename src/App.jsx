import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Delete, RotateCcw, Equal, Percent, Divide, X, Minus, Plus } from 'lucide-react';
import './App.css';

const Calculator = () => {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');
  const [isFinished, setIsFinished] = useState(false);

  const handleClear = () => {
    setDisplay('0');
    setEquation('');
    setIsFinished(false);
  };

  const handleDelete = () => {
    if (isFinished) {
      handleClear();
      return;
    }
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
    }
  };

  const handleNumber = (num) => {
    if (isFinished) {
      setDisplay(num);
      setEquation('');
      setIsFinished(false);
      return;
    }
    if (display === '0' && num !== '.') {
      setDisplay(num);
    } else {
      if (num === '.' && display.includes('.')) return;
      setDisplay(display + num);
    }
  };

  const handleOperator = (op) => {
    if (isFinished) {
      setEquation(display + ' ' + op + ' ');
      setIsFinished(false);
      setDisplay('0');
      return;
    }
    setEquation(equation + display + ' ' + op + ' ');
    setDisplay('0');
  };

  const calculate = () => {
    try {
      const fullEquation = equation + display;
      // Using Function constructor for a simple evaluator (safe enough for a calculator demo)
      const result = new Function('return ' + fullEquation.replace(/×/g, '*').replace(/÷/g, '/'))();
      setDisplay(String(Number(result.toFixed(8))));
      setEquation(fullEquation + ' =');
      setIsFinished(true);
    } catch (error) {
      setDisplay('Error');
      setEquation('');
      setIsFinished(true);
    }
  };

  const buttons = [
    { label: 'AC', type: 'function', action: handleClear, icon: <RotateCcw size={20} /> },
    { label: 'DEL', type: 'function', action: handleDelete, icon: <Delete size={20} /> },
    { label: '%', type: 'operator', action: () => handleOperator('/ 100'), icon: <Percent size={20} /> },
    { label: '÷', type: 'operator', action: () => handleOperator('/'), icon: <Divide size={20} /> },
    { label: '7', type: 'number', action: () => handleNumber('7') },
    { label: '8', type: 'number', action: () => handleNumber('8') },
    { label: '9', type: 'number', action: () => handleNumber('9') },
    { label: '×', type: 'operator', action: () => handleOperator('*'), icon: <X size={20} /> },
    { label: '4', type: 'number', action: () => handleNumber('4') },
    { label: '5', type: 'number', action: () => handleNumber('5') },
    { label: '6', type: 'number', action: () => handleNumber('6') },
    { label: '-', type: 'operator', action: () => handleOperator('-'), icon: <Minus size={20} /> },
    { label: '1', type: 'number', action: () => handleNumber('1') },
    { label: '2', type: 'number', action: () => handleNumber('2') },
    { label: '3', type: 'number', action: () => handleNumber('3') },
    { label: '+', type: 'operator', action: () => handleOperator('+'), icon: <Plus size={20} /> },
    { label: '.', type: 'number', action: () => handleNumber('.') },
    { label: '0', type: 'number', action: () => handleNumber('0') },
    { label: '=', type: 'equal', action: calculate, icon: <Equal size={24} /> },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="calculator-container glass"
    >
      <div className="display-area">
        <motion.div 
          key={equation}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="equation"
        >
          {equation}
        </motion.div>
        <motion.div 
          key={display}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="current-value"
        >
          {display}
        </motion.div>
      </div>

      <div className="keypad">
        {buttons.map((btn, index) => (
          <motion.button
            key={index}
            whileHover={{ scale: 1.05, filter: "brightness(1.2)" }}
            whileTap={{ scale: 0.95 }}
            onClick={btn.action}
            className={`calc-btn ${btn.type} ${btn.label === '=' ? 'span-two' : ''}`}
          >
            {btn.icon ? btn.icon : btn.label}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};

function App() {
  return (
    <div className="app-main">
      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>
      <div className="bg-blob blob-3"></div>
      <Calculator />
    </div>
  );
}

export default App;
