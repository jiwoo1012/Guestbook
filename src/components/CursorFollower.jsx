// src/components/CursorFollower.jsx

import React, { useState, useEffect } from 'react';
import styles from './CursorFollower.module.scss';

const CursorFollower = ({ currentPath }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      if (e.target.closest('a') || e.target.closest('button')) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  // props로 안전하게 받아온 currentPath 정보가 '/' 인지 대조합니다.
  const isMainPage = currentPath === '/';

  return (
    <div 
      className={`${styles.follower} ${isHovered ? styles.hovered : ''}`}
      style={{ 
        left: `${position.x}px`, 
        top: `${position.y}px` 
      }}
    >
      {isMainPage ? (
        <img src="/img/cursor.png" alt="그물망" /> 
      ) : (
        <img src="/img/cursor01.png" alt="해파리" /> 
      )}
    </div>
  );
};

export default CursorFollower;