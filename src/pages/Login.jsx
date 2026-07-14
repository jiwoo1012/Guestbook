import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import styles from './Auth.module.scss'
import useAuthStore from '../store/useAuthStore'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate()
  const user = useAuthStore((state) => state.user)
  const login = useAuthStore((state) => state.login)

  useEffect(() => {
    if (user) {
      navigate('/guestbook')
    }
  }, [user, navigate])

  const submitFun = async (e) => {
    e.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      await login(email, password)
      navigate('/guestbook')
    } catch (err) {
      setError(err.message || '로그인에 실패했습니다.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className={styles.auth}>
      <form onSubmit={submitFun} className={styles.card}>
        <p>비키니시티에 놀러 온 걸 환영해요!</p>
        <h1>로그인</h1>
        <label className={styles.field}>
          이메일
          <input type='email' value={email} onChange={(e) => setEmail(e.target.value)} placeholder='example@email.com' required />
        </label>
        <label className={styles.field}>
          비밀번호
          <input type='password' value={password} onChange={(e) => setPassword(e.target.value)} placeholder='비밀번호는 6자 이상이어야 해요!' required />
        </label>
        {error && <p>{error}</p>}
        <button type='submit' className={styles.submitBtn} disabled={isSubmitting}>
          {isSubmitting ? '로그인 중...' : '로그인'}
        </button>

        <p>
          아직 비키니시티 주민이 아니신가요? <Link to='/signup'>회원 가입</Link>
        </p>
      </form>
    </section>
  )
}

export default Login
