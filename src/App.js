import React, { useState, useEffect } from 'react';
import ScoreDisplay from './components/ScoreDisplay/ScoreDisplay';
import ProgressBar from './components/ProgressBar/ProgressBar';
import ClickButton from './components/ClickButton/ClickButton';
import GameStats from './components/GameStats/GameStats';
import styles from './App.module.css';

function App() {
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [clicks, setClicks] = useState(0);
  const [levelHistory, setLevelHistory] = useState([]);

  // Функция для расчета необходимых очков для уровня
  const calculateRequiredScore = (currentLevel) => {
    return Math.floor(100 * Math.pow(1.5, currentLevel - 1));
  };

  const requiredScore = calculateRequiredScore(level);

  // Эффект для проверки перехода на новый уровень
  useEffect(() => {
    if (score >= requiredScore) {
      const newLevel = level + 1;
      setLevelHistory(prev => [...prev, {
        level: level,
        score: score,
        clicks: clicks,
        timestamp: new Date().toLocaleTimeString()
      }]);
      setLevel(newLevel);
    }
  }, [score, level, requiredScore, clicks]);

  // Обработчик клика
  const handleClick = () => {
    setScore(prevScore => prevScore + 1);
    setClicks(prevClicks => prevClicks + 1);
  };

  // Сброс игры
  const handleReset = () => {
    setScore(0);
    setLevel(1);
    setClicks(0);
    setLevelHistory([]);
  };

  // Расчет прогресса до следующего уровня
  const progress = level > 1 ? 
    ((score - calculateRequiredScore(level - 1)) / (requiredScore - calculateRequiredScore(level - 1))) * 100 : 
    (score / requiredScore) * 100;

  return (
    <div className={styles.app}>
      <div className={styles.gameContainer}>
        <h1 className={styles.title}>🚀 Кликер-Игра</h1>
        
        <ScoreDisplay 
          score={score} 
          level={level} 
          requiredScore={requiredScore}
        />
        
        <ProgressBar progress={progress} />
        
        <ClickButton 
          onClick={handleClick}
          level={level}
        />
        
        <GameStats 
          clicks={clicks}
          levelHistory={levelHistory}
          onReset={handleReset}
        />
      </div>
    </div>
  );
}

export default App;