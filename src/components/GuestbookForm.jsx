import React, { useState } from 'react'
import CharacterAvatar from './CharacterAvatar'
import CHARACTERS from './CharacterData.js'
import styles from './GuestbookForm.module.scss'

const EMOJIS = ['😀', '😊', '🥰', '😂', '😮', '😢', '😭', '😴', '🤔', '😎', '🥳']

const GuestbookForm = ({ onAddPost, isLoggedIn, currentUserName }) => {
  const [nickname, setNickname] = useState('')
  const [message, setMessage] = useState('')
  const [character, setCharacter] = useState('') // setcharacter → setCharacter로 수정

  const addE = (emoji) => {
    if (!isLoggedIn) return
    setMessage((msg) => msg + emoji)
  }

  const submitFnc = async (e) => {
    e.preventDefault()
    if (!isLoggedIn) return

    const newPost = {
      nickname: nickname.trim() || currentUserName || '비키니시티 주민',
      message: message.trim(),
      character,
    }

    try {
      await onAddPost(newPost)
      setNickname('')
      setMessage('')
      setCharacter('')
    } catch (error) {
      console.error('방명록 저장 실패:', error)
    }
  }

  return (
    <div className={styles.wrapper}>
      <form onSubmit={submitFnc} className={styles.card}>
        {/* 이름 + 메시지 (와이어프레임 순서: 맨 위) */}
        <div className={styles.inputRow}>
          <label className={styles.field}>
            비키니시티 이름
            <input type='text' value={nickname} onChange={(e) => setNickname(e.target.value)} placeholder='이름을 알려주세요' maxLength='20' required disabled={!isLoggedIn} />
          </label>
          <label className={styles.field}>
            메시지
            <input type='text' value={message} onChange={(e) => setMessage(e.target.value)} placeholder='오늘 있었던 일' maxLength='500' required disabled={!isLoggedIn} />
          </label>
        </div>

        {/* 오늘의 기분 선택 */}
        <div className={styles.section}>
          <p className={styles.label}>오늘의 기분 선택</p>
          <div className={styles.emojiRow}>
            {EMOJIS.map((item) => (
              <button key={item} type='button' className={styles.emojiBtn} onClick={() => addE(item)} disabled={!isLoggedIn}>
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* 비키니시티 주민 선택 (캐릭터) */}
        <div className={styles.section}>
          <p className={styles.label}>비키니시티 주민 선택</p>
          <div className={styles.characterGrid}>
            {CHARACTERS.map((item) => (
              <button
                key={item.id}
                type='button'
                className={`${styles.characterBtn} ${character === item.id ? styles.selected : ''}`}
                onClick={() => setCharacter(item.id)}
                disabled={!isLoggedIn}
              >
                <CharacterAvatar character={item.id} />
              </button>
            ))}
          </div>
        </div>

        {!isLoggedIn && <p className={styles.notice}>로그인한 주민만 방명록을 남길 수 있어요.</p>}

        <button type='submit' className={styles.submitBtn} disabled={!isLoggedIn}>
          {isLoggedIn ? '방명록 남기기' : '로그인 후 작성 가능'}
        </button>
      </form>
    </div>
  )
}

export default GuestbookForm