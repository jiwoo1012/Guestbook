import React from 'react'
import styles from './Header.module.scss'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import logoImg from '../assets/guestbookLogo-01.png'
import useAuthStore from '../store/useAuthStore'

const Header = () => {
  const user = useAuthStore((state) => state.user)
  const logout = useAuthStore((state) => state.logout)
  const navigate = useNavigate()

  const handleLogout = async () => {
    // 로그인한 사용자를 안전하게 로그아웃합니다.
    await logout()
    navigate('/')
  }

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to='/' className={styles.logo}>
          <img src={logoImg} alt='GUESTBOOK 로고' />
        </Link>
        <nav className={styles.nav}>
          <NavLink to='/' className={({ isActive }) => (isActive ? styles.active : '')}>
            Bikini Bottom
          </NavLink>
          <NavLink to='/guestbook' className={({ isActive }) => (isActive ? styles.active : '')}>
            Memories
          </NavLink>
          <NavLink to='/about' className={({isActive}) => isActive ? styles.active : ''}>
              UNDER THE SEA
          </NavLink>
        </nav>
        <div className={styles.auth}>
          {user ? (
            <>
              <span className={styles.login}>{user.displayName || user.email}</span>
              <button type='button' className={styles.signup} onClick={handleLogout}>
                로그아웃
              </button>
            </>
          ) : (
            <>
              <Link to='/login' className={styles.login}>
                로그인
              </Link>
              <Link to='/signup' className={styles.signup}>
                회원 가입
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header
