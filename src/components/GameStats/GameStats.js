import React, { useState } from 'react';
import styles from './GameStats.module.css';

const GameStats = ({ clicks, levelHistory, onReset }) => {
  const [showHistory, setShowHistory] = useState(false);

  const efficiency = clicks > 0 ? ((clicks - levelHistory.length) / clicks * 100).toFixed(1) : 0;

  return (
    <div className={styles.statsContainer}>
      <div className={styles.basicStats}>
        <div className={styles.statItem}>
          <span className={styles.statLabel}>Всего кликов:</span>
          <span className={styles.statValue}>{clicks}</span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statLabel}>Эффективность:</span>
          <span className={styles.statValue}>{efficiency}%</span>
        </div>
      </div>

      <div className={styles.actions}>
        <button 
          className={styles.toggleButton}
          onClick={() => setShowHistory(!showHistory)}
        >
          {showHistory ? 'Скрыть историю' : 'Показать историю'}
        </button>
        
        <button 
          className={styles.resetButton}
          onClick={onReset}
        >
          🔄 Сбросить игру
        </button>
      </div>

      {showHistory && levelHistory.length > 0 && (
        <div className={styles.historySection}>
          <h3 className={styles.historyTitle}>История уровней</h3>
          <div className={styles.historyList}>
            {levelHistory.slice().reverse().map((record, index) => (
              <div key={index} className={styles.historyItem}>
                <span>Уровень {record.level}</span>
                <span>{record.score} очков</span>
                <span>{record.clicks} кликов</span>
                <span>{record.timestamp}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {showHistory && levelHistory.length === 0 && (
        <div className={styles.emptyHistory}>
          История уровней пуста. Повышайте уровень, чтобы увидеть историю!
        </div>
      )}
    </div>
  );
};

export default GameStats;