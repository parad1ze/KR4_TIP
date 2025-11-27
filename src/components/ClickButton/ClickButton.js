import React, { useState } from 'react';
import styles from './ClickButton.module.css';

const ClickButton = ({ onClick, level }) => {
  const [isAnimating, setIsAnimating] = useState(false);

  const handleClick = () => {
    setIsAnimating(true);
    onClick();
    
    // Сбрасываем анимацию после завершения
    setTimeout(() => setIsAnimating(false), 300);
  };

  // Разные стили кнопки в зависимости от уровня
  const getButtonClass = () => {
    if (level >= 10) return styles.buttonLevel10;
    if (level >= 7) return styles.buttonLevel7;
    if (level >= 4) return styles.buttonLevel4;
    return styles.button;
  };

  const getButtonText = () => {
    if (level >= 10) return '🔥 КЛИКНИ! 🔥';
    if (level >= 7) return '⚡ Кликни! ⚡';
    if (level >= 4) return '✨ Кликни! ✨';
    return 'Кликни!';
  };

  return (
    <div className={styles.buttonContainer}>
      <button 
        className={`${getButtonClass()} ${isAnimating ? styles.clickAnimation : ''}`}
        onClick={handleClick}
      >
        {getButtonText()}
      </button>
      <div className={styles.clickEffect}></div>
    </div>
  );
};

export default ClickButton;