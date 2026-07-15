import React, { useEffect } from 'react'
import Home from './pages/Home'
import { Navigate, Route, Routes } from 'react-router-dom'
import Guestbook from './pages/Guestbook'
import Login from './pages/Login'
import Signup from './pages/Signup'
import About from './pages/About'
import Header from './components/Header'
import useAuthStore from './store/useAuthStore'
// [추가] 패트릭 게임 페이지 컴포넌트를 가져옵니다.
import PatrickGame from './pages/PatrickGame' 

const App = () => {
  const initializeAuth = useAuthStore((state) => state.initializeAuth)

  useEffect(() => {
    // 로그인 상태를 앱 시작 시점에 초기화합니다.
    initializeAuth()
  }, [initializeAuth])

  return (
    <div>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/guestbook' element={<Guestbook />} />
        <Route path='/about' element={<About />} />
        {/* [추가] 뚱이의 'Food Catch' 게임 주소를 라우터에 연결합니다. */}
        <Route path='/patrick-game' element={<PatrickGame />} /> 
        
        {/* 만들지 않은 주소 접근을 할 때, HOME으로 이동시킴 */}
        <Route path='*' element={<Navigate to='/' replace />} />
        {/* *: 주소가 없을 때 어디어디로 가라~ 라는 뜻, replace:엉터리 주소를 지워주는 거 */}
      </Routes>
    </div>
  )
}

export default App

/*
GuestBook 만들기
프론트 - 서버 연결(firebase)

폴더 구조 (업데이트 완료!)
src
├─ main.jsx(BrowserRouter 생성)
├─ App.jsx(Routes, Route)
├─ components
    ├─ Header.jsx(Link, NavLink)
    ├─ Header.module.scss
    ├─ CharacterAvatar.jsx (캐릭터 관리)
    ├─ CharacterAvatar.module.scss
    ├─ CharacterData.js (캐릭터 데이터)
    ├─ FoodData.js (게임 음식 데이터) [추가]
    ├─ GuestbookForm.jsx (글 입력, 캐릭터 선택, 이모티콘 선택 등을 담당)
    ├─ GuestbookForm.module.scss
├─ pages(nav 메뉴, 어디든지 호출할 수 있는 애들)
    ├─ Home.jsx(동영상 3개 무한 반복)
    ├─ Home.module.scss
    ├─ Guestbook.jsx(GuestbookForm.jsx import)
    ├─ Guestbook.module.scss
    ├─ Login.jsx
    ├─ Signup.jsx
    ├─ Auth.module.scss(Login + Signup 같이 관리)
    ├─ About.jsx (비키니시티 주민 명단 및 모달 구현)
    ├─ About.module.scss
    ├─ PatrickGame.jsx (뚱이의 Food Catch 게임) [추가]
    ├─ PatrickGame.module.scss [추가]
  */