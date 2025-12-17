// Interface.jsx
import { useKeyboardControls } from "@react-three/drei";
import { useEffect, useState } from "react";

export const Interface = ({ score, bestScore, start, setStart, onMobileMove }) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Простая проверка на мобильное устройство
    setIsMobile('ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, []);

  return (
    <div className="interface">
      {/* Счётчик сверху */}
      <div className="score-container">
        <div className="current-score">Кругов: {Math.floor(score)}</div>
        <div className="best-score">Лучший результат: {bestScore}</div>
      </div>

      {/* Подсказка в начале */}
      {!start && (
        <div className="start-hint" onClick={() => setStart(true)}>
          {isMobile ? "Нажми сюда или на куб, чтобы начать" : "Кликни по кубу, чтобы начать игру"}
        </div>
      )}

      {/* Нижняя часть: Десктоп vs Мобилки */}
      <div className="controls-hint">
        {!isMobile ? (
          <div className="desktop-hint">Передвижение: WASD / Стрелки | Прыжок: Пробел</div>
        ) : (
          <div className="mobile-controls">
            <div className="joystick">
              <button className="ctrl-btn up" onPointerDown={() => onMobileMove('forward', true)} onPointerUp={() => onMobileMove('forward', false)}>↑</button>
              <div className="side-btns">
                <button className="ctrl-btn" onPointerDown={() => onMobileMove('left', true)} onPointerUp={() => onMobileMove('left', false)}>←</button>
                <button className="ctrl-btn" onPointerDown={() => onMobileMove('right', true)} onPointerUp={() => onMobileMove('right', false)}>→</button>
              </div>
              <button className="ctrl-btn down" onPointerDown={() => onMobileMove('back', true)} onPointerUp={() => onMobileMove('back', false)}>↓</button>
            </div>
            <button className="jump-btn" onPointerDown={() => onMobileMove('jump', true)} onPointerUp={() => onMobileMove('jump', false)}>JUMP</button>
          </div>
        )}
      </div>
    </div>
  );
};