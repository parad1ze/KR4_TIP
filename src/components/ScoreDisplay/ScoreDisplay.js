import React from 'react';
import styles from './ScoreDisplay.module.css';

const ScoreDisplay = ({ score, level, requiredScore }) => {
  return (
    <div className={styles.scoreDisplay}>
      <div className={styles.scoreSection}>
        <h2 className={styles.scoreTitle}>Очки</h2>
        <div className={styles.scoreValue}>{score}</div>
      </div>
      
      <div className={styles.levelSection}>
        <h2 className={styles.levelTitle}>Уровень</h2>
        <div className={styles.levelValue}>{level}</div>
      </div>
      
      <div className={styles.requiredSection}>
        <h3 className={styles.requiredTitle}>До след. уровня:</h3>
        <div className={styles.requiredValue}>{requiredScore - score}</div>
      </div>
    </div>
  );
};

export default ScoreDisplay;