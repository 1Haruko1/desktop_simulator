import React, { useState, useRef, useEffect } from 'react';
import { useDrag } from 'react-dnd';

const GameWindow = ({ x, y, onClose, setX, setY }) => {
  // Состояние игры
  const [secretNumber, setSecretNumber] = useState(null);
  const [guess, setGuess] = useState('');
  const [attempts, setAttempts] = useState(3);
  const [message, setMessage] = useState('');
  const [gameOver, setGameOver] = useState(false);

  const inputRef = useRef(null);

  // Хук для drag-and-drop
  const [{ isDragging }, setDragRef] = useDrag({
    type: 'box',
    item: { x, y },
    canDrag: true,
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
    end: (draggedItem, monitor) => {
      const delta = monitor.getDifferenceFromInitialOffset();
      if (delta) {
        const newX = x + delta.x;
        const newY = y + delta.y;
        setX(newX);
        setY(newY);
      }
    },
  });

  // Инициализация при открытии окна
  useEffect(() => {
    setSecretNumber(Math.floor(Math.random() * 10) + 1);
    setAttempts(3);
    setMessage('Угадай число от 1 до 10. У тебя 3 попытки!');
    setGameOver(false);
  }, [x, y]);

  // Фокусируем поле ввода после ререндера (когда игра не окончена)
  useEffect(() => {
    if (!gameOver && inputRef.current) {
      inputRef.current.focus();
    }
  }, [gameOver]);

  // Обработка попытки угадать число
  const handleGuess = () => {
    if (gameOver) return;

    const num = parseInt(guess);

    // Проверка ввода
    if (isNaN(num) || num < 1 || num > 10) {
      setMessage('Введи число от 1 до 10!');
      return;
    }

    // Победа
    if (num === secretNumber) {
      setMessage('🎉 Правильно! Ты выиграл!');
      setGameOver(true);
    } 
    // Не угадал, но есть попытки
    else if (attempts > 1) {
      setAttempts(attempts - 1);
      setMessage(`Неверно! Осталось попыток: ${attempts - 1}.`);
    }
    // Последняя попытка
    else {
      setMessage(`❌ Проиграл! Загаданное число: ${secretNumber}.`);
      setGameOver(true);
    }

    setGuess(''); // Очищаем поле
  };

  // Обработка нажатия Enter
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleGuess();
    }
  };

  return (
    <div
      ref={setDragRef} // Привязываем ref к хуку drag
      className="window game"
      style={{
        position: 'absolute',
        width: '400px',
        height: '300px',
        zIndex: 1000,
        left: `${x}px`,
        top: `${y}px`,
        border: '1px solid #ddd',
        backgroundColor: 'white',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
        borderRadius: '8px',
        fontFamily: 'Arial, sans-serif',
        cursor: isDragging ? 'grabbing' : 'default',
        opacity: isDragging ? 0.8 : 1,
      }}
    >
      {/* Шапка окна (ручка для drag) */}
      <div
        className="window-header"
        style={{
          padding: '10px 15px',
          backgroundColor: '#f0f0f0',
          borderBottom: '1px solid #ddd',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontWeight: 'bold',
          cursor: 'move',
        }}
      >
        <span>Игра: Угадай число</span>
        <button
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            fontSize: '18px',
            fontWeight: 'bold',
            cursor: 'pointer',
            color: '#666',
          }}
        >
          ×
        </button>
      </div>

      {/* Тело окна */}
      <div
        className="window-content"
        style={{
          padding: '20px',
          textAlign: 'center',
          color: '#333',
        }}
      >
        <h3 style={{ margin: '10px 0' }}>{message}</h3>

        {/* Поле ввода и кнопка "Проверить" */}
        {!gameOver && (
          <div>
            <input
              ref={inputRef}
              type="number"
              value={guess}
              onChange={(e) => setGuess(e.target.value)}
              onKeyDown={handleKeyDown}
              style={{
                width: '80px',
                padding: '8px',
                margin: '15px 5px',
                fontSize: '16px',
                border: '1px solid #ccc',
                borderRadius: '4px',
              }}
              placeholder="Число"
            />
            <button
              onClick={handleGuess}
              disabled={!guess}
              style={{
                padding: '8px 16px',
                backgroundColor: '#007bff',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                marginLeft: '10px',
              }}
            >
              Проверить
            </button>
          </div>
        )}

        {/* Кнопка "Играть снова" */}
        {gameOver && (
          <button
            onClick={() => {
              setGameOver(false);
              setAttempts(3);
              setMessage('Новая игра! Угадай число от 1 до 10.');
              setSecretNumber(Math.floor(Math.random() * 10) + 1);
              setGuess('');
            }}
            style={{
              padding: '10px 20px',
              backgroundColor: '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              marginTop: '15px',
            }}
          >
            Играть снова
          </button>
        )}
      </div>
    </div>
  );
};

export default GameWindow;
