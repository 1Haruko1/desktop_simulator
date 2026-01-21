import React, { useState, useRef } from 'react';

const NotepadWindow = ({ title, x, y, onClose }) => {
  const [text, setText] = useState('');
  const winRef = useRef(null);

  const handleTextChange = (e) => setText(e.target.value);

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
      className="window notepad"
      style={{ left: x, top: y, width: '500px', height: '400px' }}
    >
      <div className="window-header" onMouseDown={handleMouseDown}>
        <span>{title}</span>
        <button onClick={onClose}>×</button>
      </div>
      <div className="window-content">
        <textarea
          value={text}
          onChange={handleTextChange}
          style={{
            width: '100%',
            height: 'calc(100% - 10px)',
            padding: '10px',
            resize: 'none',
            fontFamily: 'monospace',
            fontSize: '16px',
            border: 'none',
            outline: 'none',
            background: '#f9f9f9',
          }}
        />
      </div>
    </div>
  );
};

export default NotepadWindow;
