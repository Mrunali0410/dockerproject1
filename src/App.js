import React, { useState, useEffect, useCallback } from 'react';

const App = () => {
  const [targetColor, setTargetColor] = useState('');
  const [options, setOptions] = useState([]);
  const [score, setScore] = useState(0);
  const [status, setStatus] = useState('Guess the color!');

  // Generate a random hex color
  const generateColor = () => {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  };

  const initGame = useCallback(() => {
    const actualColor = generateColor();
    setTargetColor(actualColor);
    // Create 3 options, one being the correct one
    const choices = [actualColor, generateColor(), generateColor()]
      .sort(() => 0.5 - Math.random());
    setOptions(choices);
  }, []);

  useEffect(() => {
    initGame();
  }, [initGame]);

  const handleGuess = (guess) => {
    if (guess === targetColor) {
      setScore(prev => prev + 1);
      setStatus('Correct! Generating new color...');
      setTimeout(() => {
        setStatus('Guess the color!');
        initGame();
      }, 1000);
    } else {
      setStatus('Wrong! Try again.');
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Color Master</h1>
      <p style={styles.score}>Score: {score}</p>
      
      <div 
        style={{ ...styles.colorBox, backgroundColor: targetColor }} 
        data-testid="color-display"
      />

      <p style={styles.status}>{status}</p>

      <div style={styles.buttonContainer}>
        {options.map((color, index) => (
          <button
            key={index}
            style={{ ...styles.button, backgroundColor: color }}
            onClick={() => handleGuess(color)}
          />
        ))}
      </div>

      <button style={styles.reset} onClick={() => { setScore(0); initGame(); }}>
        Reset Game
      </button>

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
      `}</style>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    backgroundColor: '#282c34',
    color: 'white',
    fontFamily: 'Arial, sans-serif',
  },
  title: { fontSize: '2.5rem', marginBottom: '10px' },
  score: { fontSize: '1.2rem', color: '#61dafb' },
  colorBox: {
    width: '200px',
    height: '200px',
    borderRadius: '15px',
    border: '4px solid white',
    margin: '20px 0',
    transition: 'background-color 0.3s ease',
  },
  status: { height: '24px', fontWeight: 'bold' },
  buttonContainer: { display: 'flex', gap: '15px', marginTop: '20px' },
  button: {
    width: '80px',
    height: '80px',
    border: '2px solid white',
    borderRadius: '10px',
    cursor: 'pointer',
    transition: 'transform 0.1s',
  },
  reset: {
    marginTop: '40px',
    padding: '10px 20px',
    fontSize: '1rem',
    cursor: 'pointer',
    borderRadius: '5px',
    border: 'none',
    backgroundColor: '#61dafb',
    color: '#282c34',
    fontWeight: 'bold',
  }
};

export default App;