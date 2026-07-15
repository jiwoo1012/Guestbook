// src/pages/PatrickGame/PatrickGame.jsx

import React, { useState, useEffect, useRef, useCallback } from 'react';
import styles from './PatrickGame.module.scss';
import FOOD_ITEMS from '../components/FoodData';

const PatrickGame = () => {
  // --- 게임 상태 관리 ---
  const [gameStage, setGameStage] = useState('ready'); // ready, playing, gameOver
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30); 
  const [foods, setFoods] = useState([]); 
  const [isEating, setIsEating] = useState(false);
  const [patrickX, setPatrickX] = useState(40); // 뚱이 X 좌표 (%)

  // [추가] 일시 정지 상태 관리 (true면 일시 정지)
  const [isPaused, setIsPaused] = useState(false); 

  const gameAreaRef = useRef(null);

  // --- 1. 게임 타이머 (30초 제한 시간) ---
  useEffect(() => {
    // [수정] 게임 중이면서 + 일시 정지 상태가 아닐 때만 타이머가 작동합니다.
    if (gameStage !== 'playing' || isPaused) return;

    const timerInterval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerInterval);
          setGameStage('gameOver');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerInterval);
  }, [gameStage, isPaused]);

  // --- 2. 키보드 조작 이벤트 (좌우 방향키) ---
  useEffect(() => {
    // [수정] 일시 정지 상태일 때는 키보드 조작을 막습니다.
    if (gameStage !== 'playing' || isPaused) return;

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        setPatrickX((prev) => Math.max(0, prev - 6));
      } else if (e.key === 'ArrowRight') {
        setPatrickX((prev) => Math.min(80, prev + 6)); 
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameStage, isPaused]);

  // --- 3. 마우스 움직임으로 뚱이 조작 ---
  const handleMouseMove = (e) => {
    // [수정] 일시 정지 상태일 때는 마우스 조작을 막습니다.
    if (gameStage !== 'playing' || isPaused || !gameAreaRef.current) return;
    
    const rect = gameAreaRef.current.getBoundingClientRect();
    const relativeX = (e.clientX - rect.left) / rect.width;
    
    let percentX = relativeX * 100 - 10; 
    percentX = Math.max(0, Math.min(80, percentX));
    
    setPatrickX(percentX);
  };

  // --- 4. 낙하 및 물리 충돌 판정 엔진 ---
  useEffect(() => {
    // [수정] 일시 정지 상태일 때는 음식 낙하와 생성을 모두 멈춥니다.
    if (gameStage !== 'playing' || isPaused) return;

    // 30ms 마다 프레임 업데이트
    const gameLoop = setInterval(() => {
      setFoods((prevFoods) => {
        const updatedFoods = [];

        for (let food of prevFoods) {
          const nextY = food.y + food.speed;

          if (nextY > 100) continue;

          if (nextY > 75 && nextY < 90) {
            const foodWidth = 8; 
            const patrickWidth = 18; 

            const isHit = (
              food.x + foodWidth > patrickX && 
              food.x < patrickX + patrickWidth
            );

            if (isHit) {
              setScore((prev) => prev + food.score);
              setIsEating(true);
              setTimeout(() => setIsEating(false), 500); 
              continue; 
            }
          }

          updatedFoods.push({ ...food, y: nextY });
        }

        return updatedFoods;
      });
    }, 30);

    // 1.2초마다 음식 스폰
    const spawnLoop = setInterval(() => {
      const randomFoodItem = FOOD_ITEMS[Math.floor(Math.random() * FOOD_ITEMS.length)];
      const randomX = Math.random() * 90; 

      const newFood = {
        ...randomFoodItem,
        instanceId: Date.now() + Math.random(),
        x: randomX,
        y: -5, 
        speed: 1.5 + Math.random() * 2.5, 
      };

      setFoods((prev) => [...prev, newFood]);
    }, 1200);

    return () => {
      clearInterval(gameLoop);
      clearInterval(spawnLoop);
    };
  }, [gameStage, isPaused, patrickX]); 


  // --- 5. 게임 제어 함수 ---
  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setFoods([]);
    setPatrickX(40);
    setIsPaused(false); // [추가] 시작 시 일시 정지 해제
    setGameStage('playing');
  };

  // [추가] 일시 정지 토글 함수
  const togglePause = () => {
    setIsPaused((prev) => !prev);
  };

  return (
    <section className={styles.page}>
      <div className={styles.gameHeader}>
        <h1 className={styles.title}>Food Catch</h1>
        <div className={styles.stats}>
          <span className={styles.score}>점수: {score}</span>
          <span className={styles.timer}>남은 시간: {timeLeft}s</span>
          
          {/* [추가] 게임 플레이 중일 때만 노출되는 일시 정지 버튼 */}
          {gameStage === 'playing' && (
            <button className={styles.pauseBtn} onClick={togglePause}>
              {isPaused ? '계속하기 ▶' : '일시정지 ⏸'}
            </button>
          )}
        </div>
      </div>

      {/* 게임 화면 영역 */}
      <div 
        ref={gameAreaRef} 
        className={styles.gameArea}
        onMouseMove={handleMouseMove}
      >
        {/* 바닥에서 좌우로 미끄러지는 뚱이 */}
        <div 
          className={styles.patrickCharacter}
          style={{ left: `${patrickX}%` }} 
        >
          {isEating ? (
            <img 
              src="/img/game-21.png"  
              alt="행복한 뚱이" 
              className={styles.happy} 
            />
          ) : (
            <img 
              src="/img/game-20.png"  
              alt="배고픈 뚱이" 
            />
          )}
        </div>

        {/* 하늘에서 떨어지는 음식들 */}
        {foods.map((food) => (
          <div
            key={food.instanceId}
            className={styles.foodItem}
            style={{ 
              left: `${food.x}%`, 
              top: `${food.y}%`, 
            }}
          >
            <img src={food.src} alt={food.name} />
          </div>
        ))}

        {/* [추가] 일시 정지 전용 화면 오버레이 */}
        {gameStage === 'playing' && isPaused && (
          <div className={styles.overlay}>
            <div className={styles.messageBox}>
              <h2>일시 정지됨</h2>
              <p>뚱이가 잠시 쉬고 있습니다...💤</p>
              <button onClick={togglePause} className={styles.startBtn}>계속하기</button>
            </div>
          </div>
        )}

        {/* 게임 상태 오버레이 (대기/게임오버) */}
        {(gameStage === 'ready' || gameStage === 'gameOver') && (
          <div className={styles.overlay}>
            {gameStage === 'ready' && (
              <div className={styles.messageBox}>
                <h2>뚱이의 배를 채워줘!</h2>
                <p>마우스를 좌우로 움직이거나 키보드 방향키를 눌러<br/>하늘에서 떨어지는 음식을 받아먹으세요!</p>
                <p className={styles.tip}>Tip: 상한 음식을 먹으면 뚱이 병원가야 해요!</p>
                <button onClick={startGame} className={styles.startBtn}>게임 시작!</button>
              </div>
            )}
            {gameStage === 'gameOver' && (
              <div className={styles.messageBox}>
                <h2>게임 종료!</h2>
                <p className={styles.finalScore}>최종 점수: <span>{score}</span>점</p>
                {score > 100 ? (
                  <p className={styles.comment}>뚱이가 아주 배불러해요! 따하하!</p>
                ) : (
                  <p className={styles.comment}>뚱이가 아직 배고픈가봐요... ㅜㅜ</p>
                )}
                <button onClick={startGame} className={styles.startBtn}>다시 하기</button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default PatrickGame;