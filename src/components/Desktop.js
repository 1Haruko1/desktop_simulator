import React, { useState } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import Icon from './Icon';
import NotepadWindow from './NotepadWindow';
import GameWindow from './GameWindow';
import Clock from './Clock';

const Desktop = () => {
  const [windows, setWindows] = useState([]);
  const [icons, setIcons] = useState([
    { id: 1, name: 'Документы', type: 'folder', x: 50, y: 50 },
    { id: 2, name: 'Фото', type: 'folder', x: 150, y: 50 },
    { id: 3, name: 'Игра', type: 'game', x: 50, y: 150 },
    { id: 4, name: 'Блокнот', type: 'app', x: 250, y: 50 },
  ]);

  const openWindow = (icon) => {
    const WINDOW_WIDTH = 400;
    const WINDOW_HEIGHT = 300;

    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;

    let x = icon.x + 50;
    let y = icon.y + 50;

    // Ограничиваем позицию окна в видимой области
    x = Math.max(10, Math.min(x, screenWidth - WINDOW_WIDTH - 10));
    y = Math.max(10, Math.min(y, screenHeight - WINDOW_HEIGHT - 10));

    let newWindow;

    if (icon.name === 'Блокнот') {
      newWindow = {
        id: Date.now(),
        title: 'Блокнот',
        type: 'notepad',
        x,
        y,
        setX: (newX) => {
          setWindows((prev) =>
            prev.map((win) =>
              win.id === newWindow.id ? { ...win, x: newX } : win
            )
          );
        },
        setY: (newY) => {
          setWindows((prev) =>
            prev.map((win) =>
              win.id === newWindow.id ? { ...win, y: newY } : win
            )
          );
        },
      };
    } else if (icon.type === 'game') {
      newWindow = {
        id: Date.now(),
        title: 'Игра: Угадай число',
        type: 'game',
        x,
        y,
        setX: (newX) => {
          setWindows((prev) =>
            prev.map((win) =>
              win.id === newWindow.id ? { ...win, x: newX } : win
            )
          );
        },
        setY: (newY) => {
          setWindows((prev) =>
            prev.map((win) =>
              win.id === newWindow.id ? { ...win, y: newY } : win
            )
          );
        },
      };
    } else {
      newWindow = {
        id: Date.now(),
        title: icon.name,
        content: `Содержимое ${icon.name}`,
        x,
        y,
        setX: (newX) => {
          setWindows((prev) =>
            prev.map((win) =>
              win.id === newWindow.id ? { ...win, x: newX } : win
            )
          );
        },
        setY: (newY) => {
          setWindows((prev) =>
            prev.map((win) =>
              win.id === newWindow.id ? { ...win, y: newY } : win
            )
          );
        },
      };
    }

    setWindows([...windows, newWindow]);
  };

  return (
    <DndProvider backend={HTML5Backend}>

      <div className="desktop">
        <div className="background" />
        {icons.map((icon) => (
          <Icon
            key={icon.id}
            icon={icon}
            onClick={() => openWindow(icon)}
          />
        ))}
        {windows.map((window) => {
          if (window.type === 'notepad') {
            return (
              <NotepadWindow
                key={window.id}
                title={window.title}
                x={window.x}
                y={window.y}
                setX={window.setX}
                setY={window.setY}
                onClose={() =>
                  setWindows(windows.filter((w) => w.id !== window.id))
                }
              />
            );
          } else if (window.type === 'game') {
            return (
              <GameWindow
                key={window.id}
                x={window.x}
                y={window.y}
                setX={window.setX}
                setY={window.setY}
                onClose={() =>
                  setWindows(windows.filter((w) => w.id !== window.id))
                }
              />
            );
          } else {
            // Общий тип окна (папка/файл)
            return (
              <div
                key={window.id}
                style={{
                  position: 'absolute',
                  left: `${window.x}px`,
                  top: `${window.y}px`,
                  width: '300px',
                  height: '200px',
                  border: '1px solid #ddd',
                  backgroundColor: 'white',
                  boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
                  borderRadius: '8px',
                }}
              >
                <div
                  style={{
                    padding: '10px',
                    backgroundColor: '#f0f0f0',
                    borderBottom: '1px solid #ddd',
                    fontWeight: 'bold',
                  }}
                >
                  {window.title}
                </div>
                <div style={{ padding: '15px' }}>{window.content}</div>
              </div>
            );
          }
        })}
        <Clock />
      </div>
    </DndProvider>
  )
}
export default Desktop;