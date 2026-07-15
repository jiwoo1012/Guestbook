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
            /* [로그인 후] 이미지 버튼이 왼쪽, 이메일이 오른쪽에 나란히 오도록 배치 */
            <div className={styles.userProfile} onClick={handleLogout} title="클릭 시 로그아웃">
              <button type='button' className={styles.imageBtn}>
                <img src="/img/login-23.png" alt="로그아웃" />
              </button>
              <span className={styles.userEmail}>
                {user.email}
              </span>
            </div>
          ) : (
            /* [로그인 전] 로그인 버튼과 회원가입 버튼 */
            <>
              <Link to='/login' className={styles.imageBtn} title="로그인">
                <img src="/img/login-22.png" alt="로그인" />
              </Link>
              <Link to='/signup' className={styles.imageBtn} title="회원가입">
                <img src="/img/signup.png" alt="회원가입" />
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header