import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import styles from './Auth.module.scss'
import useAuthStore from '../store/useAuthStore'

const Signup = () => {
  const [nickname, setNickname] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate()
  const user = useAuthStore((state) => state.user)
  const signup = useAuthStore((state) => state.signup)

  useEffect(() => {
    if (user) {
      navigate('/guestbook')
    }
  }, [user, navigate])

  const submitFun = async (e) => {
    e.preventDefault()
    setError('')

    if (password.length < 6) {
      setError('비밀번호는 6자 이상이어야 해요.')
      return
    }

    setIsSubmitting(true)

    try {
      await signup(email, password, nickname)
      navigate('/guestbook')
    } catch (err) {
      setError(err.message || '회원가입에 실패했습니다.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className={styles.auth}>
      <form onSubmit={submitFun} className={styles.card}>
        <h2>회원 가입</h2>
        <label className={styles.field}>
          닉네임
          <input type='text' value={nickname} onChange={(e) => setNickname(e.target.value)} placeholder='어떤 이름으로 불러드릴까요?' maxLength='20' required />
        </label>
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
          {isSubmitting ? '가입 중...' : '비키니시티 주민 되기'}
        </button>
        <p>
          이미 비키니시티 주민이신가요? <Link to='/login'>바닷속으로 입장!</Link>
        </p>
      </form>
    </section>
  )
}

export default Signup
