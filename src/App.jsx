// src/App.jsx

import React, { useEffect } from 'react'
import Home from './pages/Home'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom' // useLocation 추가!
import Guestbook from './pages/Guestbook'
import Login from './pages/Login'
import Signup from './pages/Signup'
import About from './pages/About'
import Header from './components/Header'
import useAuthStore from './store/useAuthStore'
import PatrickGame from './pages/PatrickGame' 
import CursorFollower from './components/CursorFollower' 

const AppContent = () => {
  const location = useLocation(); // 이제 라우터 내부라서 에러 없이 정상 작동합니다!

  return (
    <div>
      {/* 주소를 props로 전달해 주는 방식으로 안정성을 높입니다. */}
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