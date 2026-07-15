// src/pages/PatrickGame/PatrickGame.jsx

import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './PatrickGame.module.scss';
import FOOD_ITEMS from '../components/FoodData';
import useAuthStore from '../store/useAuthStore'; // [추가] 로그인 상태 가져오기

const PatrickGame = () => {
  const user = useAuthStore((state) => state.user); // [추가] 로그인한 유저 정보
  const navigate = useNavigate();

  // --- 게임 상태 관리 ---
  const [gameStage, setGameStage] = useState('ready'); 
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30); 
  const [foods, setFoods] = useState([]); 
  const [isEating, setIsEating] = useState(false);
  const [patrickX, setPatrickX] = useState(40); 
  const [isPaused, setIsPaused] = useState(false); 

  // [추가] 최고 점수 상태 관리
  const [highScore, setHighScore] = useState(0);

  const gameAreaRef = useRef(null);

  // --- [추가] 로그인 여부 및 최고 점수 불러오기 ---
  useEffect(() => {
    // 1. 로그인하지 않은 경우 로그인 페이지로 리다이렉트
    if (!user) {
      alert('뚱이 게임은 로그인한 사람만 이용할 수 있어요! 뚱이 보러 로그인하러 가볼까요? 🐠');
      navigate('/login');
      return;
    }

    // 2. 로그인된 사용자(이메일 기준)의 최고 점수를 로컬 스토리지에서 로드
    const savedHighScore = localStorage.getItem(`highScore_${user.email}`);
    if (savedHighScore) {
      setHighScore(parseInt(savedHighScore, 10));
    } else {
      setHighScore(0); // 기록이 없으면 0점부터 시작
    }
  }, [user, navigate]);

  // --- 1. 게임 타이머 (30초 제한 시간) ---
  useEffect(() => {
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

  // --- 2. 게임 오버 시 최고 점수 갱신 및 저장 ---
  useEffect(() => {
    if (gameStage === 'gameOver' && user) {
      // 현재 점수가 기존 최고 점수보다 높으면 저장 및 상태 갱신
      if (score > highScore) {
        setHighScore(score);
        localStorage.setItem(`highScore_${user.email}`, score.toString());
      }
    }
  }, [gameStage, score, highScore, user]);

  // --- 3. 키보드 조작 이벤트 ---
  useEffect(() => {
    if (gameStage !== 'playing' || isPaused) return;

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        setPatrickX((prev) => Math.max(0, prev - 7)); 
      } else if (e.key === 'ArrowRight') {
        setPatrickX((prev) => Math.min(80, prev + 7)); 
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameStage, isPaused]);

  // --- 4. 마우스 조작 ---
  const handleMouseMove = (e) => {
    if (gameStage !== 'playing' || isPaused || !gameAreaRef.current) return;
    
    const rect = gameAreaRef.current.getBoundingClientRect();
    const relativeX = (e.clientX - rect.left) / rect.width;
    
    let percentX = relativeX * 100 - 10; 
    percentX = Math.max(0, Math.min(80, percentX));
    
    setPatrickX(percentX);
  };

  // --- 5. 무한 폭포식 낙하 & 정밀 충돌 판정 ENGINE ---
  useEffect(() => {
    if (gameStage !== 'playing' || isPaused) return;

    const gameLoop = setInterval(() => {
      setFoods((prevFoods) => {
        const updatedFoods = [];

        for (let food of prevFoods) {
          const nextY = food.y + food.speed;

          if (nextY > 100) continue;

          if (nextY > 75 && nextY < 92) {
            const foodWidth = 8; 
            const patrickWidth = 18; 

            const isHit = (
              food.x + foodWidth > patrickX && 
              food.x < patrickX + patrickWidth
            );

            if (isHit) {
              setScore((prev) => prev + food.score);
              setIsEating(true);
              const timer = setTimeout(() => setIsEating(false), 300); 
              continue; 
            }
          }

          updatedFoods.push({ ...food, y: nextY });
        }

        return updatedFoods;
      });
    }, 16); 

    // 무한 스폰 루프
    const spawnLoop = setInterval(() => {
      const randomFoodItem = FOOD_ITEMS[Math.floor(Math.random() * FOOD_ITEMS.length)];
      const randomX = Math.random() * 90; 

      const newFood = {
        ...randomFoodItem,
        instanceId: Date.now() + Math.random(),
        x: randomX,
        y: -10, 
        speed: 1.0 + Math.random() * 1.5, 
      };

      setFoods((prev) => [...prev, newFood]);
    }, 200); 

    return () => {
      clearInterval(gameLoop);
      clearInterval(spawnLoop);
    };
  }, [gameStage, isPaused, patrickX]); 


  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setFoods([]);
    setPatrickX(40);
    setIsPaused(false); 
    setGameStage('playing');
  };

  const togglePause = () => {
    setIsPaused((prev) => !prev);
  };

  // 비로그인 상태일 때는 렌더링하지 않고 리다이렉트 처리 대기
  if (!user) return null;

  // 닉네임처럼 보여줄 이메일 아이디 추출 (ex: spongbob@gmail.com -> spongbob)
  const userNickname = user.email.split('@')[0];

  return (
    <section className={styles.page}>
      <div className={styles.gameHeader}>
        <h1 className={styles.title}>Food Catch</h1>
        
        {/* [추가] 닉네임과 최고 점수 영역 */}
        <div className={styles.highScoreBoard}>
          🏆 {userNickname}님의 최고 점수: <span className={styles.goldText}>{highScore}</span>점
        </div>

        <div className={styles.stats}>
          <span className={styles.score}>현재 점수: {score}</span>
          <span className={styles.timer}>남은 시간: {timeLeft}s</span>
          
          {gameStage === 'playing' && (
            <button className={styles.pauseBtn} onClick={togglePause}>
              {isPaused ? '계속하기 ▶' : '일시정지 ⏸'}
            </button>
          )}
        </div>
      </div>

      <div 
        ref={gameAreaRef} 
        className={styles.gameArea}
        onMouseMove={handleMouseMove}
      >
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

        {gameStage === 'playing' && isPaused && (
          <div className={styles.overlay}>
            <div className={styles.messageBox}>
              <h2>일시 정지됨</h2>
              <p>뚱이가 잠시 쉬고 있습니다...💤</p>
              <button onClick={togglePause} className={styles.startBtn}>계속하기</button>
            </div>
          </div>
        )}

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
                
                {/* [최고 기록 달성 알림 조건식 추가] */}
                {score >= highScore && score > 0 ? (
                  <h3 className={styles.newRecord}>🎉 신기록 달성! 🎉</h3>
                ) : null}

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