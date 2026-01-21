import React, { useRef } from 'react';
import { useDrag } from 'react-dnd';

const Icon = ({ icon, onClick }) => {
  const ref = useRef(null);
  
  // Настройка drag-and-drop для иконки
  const [{ isDragging }, drag] = useDrag({
    type: 'ICON',
    item: { id: icon.id, name: icon.name, type: icon.type },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  drag(ref); // Привязываем drag к DOM-элементу

  return (
    <div
      ref={ref}
      className={`icon ${isDragging ? 'dragging' : ''}`}
      onClick={onClick}
      style={{
        opacity: isDragging ? 0.5 : 1,
        cursor: 'pointer',
        left: `${icon.x}px`,
        top: `${icon.y}px`,
      }}
    >
      <div className="icon-image">
        {/* 
          Логика выбора иконки:
          - Если название "Блокнот" → ручка (📝)
          - Если тип "folder" → папка (📁)
          - Если тип "game" → джойстик (🕹️)
          - Иначе → лупа (🔍)
        */}
        {icon.name === 'Блокнот'
          ? '📝'
          : icon.type === 'folder'
            ? '📁'
            : icon.type === 'game'
              ? '🕹️'
              : '🔍'}
      </div>
      <div className="icon-text">{icon.name}</div>
    </div>
  );
};

export default Icon;
