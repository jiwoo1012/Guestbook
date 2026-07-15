// src/components/Header.jsx

import React, { useState, useEffect } from 'react'
import styles from './Header.module.scss'
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom'
import logoImg from '../assets/guestbookLogo-01.png'
import useAuthStore from '../store/useAuthStore'

const Header = () => {
  const user = useAuthStore((state) => state.user)
  const logout = useAuthStore((state) => state.logout)
  const navigate = useNavigate()
  const location = useLocation()

  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  // 페이지 이동 시 모바일 메뉴 자동 닫기
  useEffect(() => {
    setIsMenuOpen(false)
  }, [location.pathname])

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev)
  }

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        <Link to='/' className={styles.logo}>
          <img src={logoImg} alt='GUESTBOOK 로고' />
        </Link>

        {/* 네비게이션 바 */}
        <nav className={`${styles.nav} ${isMenuOpen ? styles.menuOpen : ''}`}>
          <NavLink to='/' className={({ isActive }) => (isActive ? styles.active : '')}>
            Bikini Bottom
          </NavLink>
          <NavLink to='/about' className={({isActive}) => isActive ? styles.active : ''}>
            UNDER THE SEA
          </NavLink>
          <NavLink to='/guestbook' className={({ isActive }) => (isActive ? styles.active : '')}>
            Memories
          </NavLink>
          <NavLink to='/patrick-game' className={({isActive}) => isActive ? styles.active : ''}>
            Food Catch
          </NavLink>
        </nav>

        <div className={styles.auth}>
          {user ? (
            <div className={styles.userProfile} onClick={handleLogout} title="클릭 시 로그아웃">
              <button type='button' className={styles.imageBtn}>
                <img src="/img/login-23.png" alt="로그아웃" />
              </button>
              <span className={styles.userEmail}>
                {user.email}
              </span>
            </div>
          ) : (
            <>
              <Link to='/login' className={styles.imageBtn} title="로그인">
                <img src="/img/login-22.png" alt="로그인" />
              </Link>
              <Link to='/signup' className={styles.imageBtn} title="회원가입">
                <img src="/img/signup.png" alt="회원가입" />
              </Link>
            </>
          )}

          {/* 햄버거 바 버튼 (클릭하면 열림/닫힘) */}
          <button 
            type="button" 
            className={`${styles.hamburger} ${isMenuOpen ? styles.hamburgerActive : ''}`} 
            onClick={toggleMenu}
            aria-label="메뉴 열기"
          >
            <span className={styles.bar}></span>
            <span className={styles.bar}></span>
            <span className={styles.bar}></span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header