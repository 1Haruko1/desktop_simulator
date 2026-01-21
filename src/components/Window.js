import React, { useRef } from 'react';

const Window = ({ title, content, x, y, onClose }) => {
  const winRef = useRef(null);

  const handleMouseDown = (e) => {
    const win = winRef.current;
    const startX = e.clientX - win.offsetLeft;
    const startY = e.clientY - win.offsetTop;

    const move = (e) => {
      win.style.left = `${e.clientX - startX}px`;
      win.style.top = `${e.clientY - startY}px`;
    };

    const stop = () => {
      document.removeEventListener('mousemove', move);
      document.removeEventListener('mouseup', stop);
    };

    document.addEventListener('mousemove', move);
    document.addEventListener('mouseup', stop);
  };

  return (
    <div
      ref={winRef}
      className="window"
      style={{ left: x, top: y }}
    >
      <div className="window-header" onMouseDown={handleMouseDown}>
        <span>{title}</span>
        <button onClick={onClose}>×</button>
      </div>
      <div className="window-content">{content}</div>
    </div>
  );
};

export default Window;
