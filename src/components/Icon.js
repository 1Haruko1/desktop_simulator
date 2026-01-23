import React, { useRef } from 'react';
import { useDrag } from 'react-dnd';


const Icon = ({ icon, onClick }) => {
  const ref = useRef(null);


  // Настройка drag-and-drop
  const [{ isDragging }, drag] = useDrag({
    type: 'ICON',
    item: { id: icon.id, name: icon.name, type: icon.type },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  drag(ref); // Привязываем drag к ref

  return (
    <div
      ref={ref}
      className={`icon ${isDragging ? 'dragging' : ''}`}
      onClick={onClick} // Ключевой обработчик клика!
      onKeyDown={(e) => { // Для доступности (клавиатура)
        if (e.key === 'Enter') onClick();
      }}
      role="button" // Доступность
      tabIndex={0} // Фокус
      style={{
        opacity: isDragging ? 0.5 : 1,
        cursor: 'pointer',
        left: `${icon.x}px`,
        top: `${icon.y}px`,
        zIndex: 10, // Важно: выше фона!
        position: 'absolute', // Обязательно!
      }}
    >
      <div className="icon-image">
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
