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

  // [추가] 주소에 따라 사이트 전체의 스크롤을 실시간 제어하는 엔진
  useEffect(() => {
    // 현재 접속한 주소가 '/about' (UNDER THE SEA) 인지 확인합니다.
    const isAboutPage = location.pathname === '/about';

    if (isAboutPage) {
      // 1. 'about' 페이지일 때는 스크롤 정상 허용!
      document.body.style.overflow = 'unset';
    } else {
      // 2. 그 외 모든 페이지는 스크롤바를 없애고 고정시킵니다.
      document.body.style.overflow = 'hidden';
    }

    // 컴포넌트 언마운트 시 안전하게 원상복구
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [location.pathname]); // 주소(경로)가 바뀔 때마다 이 효과가 실시간으로 실행됩니다.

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