// src/App.jsx

import React, { useEffect } from 'react'
import Home from './pages/Home'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Guestbook from './pages/Guestbook'
import Login from './pages/Login'
import Signup from './pages/Signup'
import About from './pages/About'
import Header from './components/Header'
import useAuthStore from './store/useAuthStore'
import PatrickGame from './pages/PatrickGame' 
import CursorFollower from './components/CursorFollower' 

const AppContent = () => {
  const location = useLocation();

  useEffect(() => {
    const isAboutPage = location.pathname === '/about';
    const isGuestbookPage = location.pathname === '/guestbook';
    
    // 모바일 화면 너비 기준 (576px 이하)
    const isMobile = window.innerWidth <= 576;

    // 1. 'about' 페이지이거나, 모바일 환경에서의 'guestbook' 페이지일 때는 스크롤 정상 허용!
    if (isAboutPage || (isGuestbookPage && isMobile)) {
      document.body.style.overflow = 'unset';
    } else {
      // 2. 그 외의 상황(PC 버전 guestbook, 홈, 로그인, 게임 등)은 화면에 맞게 스크롤 봉쇄!
      document.body.style.overflow = 'hidden';
    }

    // 모바일에서 창 크기 조절(화면 회전 등) 시에도 실시간 대응할 수 있도록 이벤트 리스너가 필요하다면 추가해 주면 좋습니다.
    const handleResize = () => {
      const currentMobile = window.innerWidth <= 576;
      if (isAboutPage || (isGuestbookPage && currentMobile)) {
        document.body.style.overflow = 'unset';
      } else {
        document.body.style.overflow = 'hidden';
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('resize', handleResize);
    };
  }, [location.pathname]); // 주소가 바뀔 때마다 실행

  return (
    <div>
      <CursorFollower currentPath={location.pathname} /> 
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/guestbook' element={<Guestbook />} />
        <Route path='/about' element={<About />} />
        <Route path='/patrick-game' element={<PatrickGame />} /> 
        <Route path='*' element={<Navigate to='/' replace />} />
      </Routes>
    </div>
  )
}

const App = () => {
  const initializeAuth = useAuthStore((state) => state.initializeAuth)

  useEffect(() => {
    initializeAuth()
  }, [initializeAuth])

  return <AppContent />
}

export default App