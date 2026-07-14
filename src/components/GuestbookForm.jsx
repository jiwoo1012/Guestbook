import React, { useState } from 'react'
import CharacterAvatar from './CharacterAvatar'
import CHARACTERS from './CharacterData.js'
import styles from './GuestbookForm.module.scss'

const EMOJIS = ['😀', '😊', '🥰', '😂', '😮', '😢', '😭', '😴', '🤔', '😎', '🥳']

const GuestbookForm = ({ onAddPost, isLoggedIn, currentUserName }) => {
  const [nickname, setNickname] = useState('')
  const [message, setMessage] = useState('')
  const [character, setcharacter] = useState('')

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
      // Firebase에 저장한 뒤 폼을 초기화합니다.
      await onAddPost(newPost)
      setNickname('')
      setMessage('')
      setcharacter('')
    } catch (error) {
      console.error('방명록 저장 실패:', error)
    }
  }

  return (
    <div className={styles.wrapper}>
      <form onSubmit={submitFnc} className={styles.card}>
        <h2 className={styles.title}>비키니시티에서의 이야기를 들려주세요!</h2>
        <div>
          <p className={styles.label}>오늘의 기분 선택</p>
          <div className={styles.emojiRow}>
            {EMOJIS.map((item) => (
              <button key={item} type='button' className={styles.emojiBtn} onClick={() => addE(item)} disabled={!isLoggedIn}>
                {item}
              </button>
            ))}
          </div>
          <label className={styles.field}>
            비키니시티 이름
            <input type='text' value={nickname} onChange={(e) => setNickname(e.target.value)} placeholder='어떤 이름으로 불러드릴까요?' maxLength='20' required disabled={!isLoggedIn} />
          </label>
          <label className={styles.field}>
            메시지
            <input type='text' value={message} onChange={(e) => setMessage(e.target.value)} placeholder='오늘은 어떤 일이 있었나요?' maxLength='500' required disabled={!isLoggedIn} />
          </label>
          {character && (
            <div className={styles.preview}>
              <p className={styles.label}>오늘의 친구를 선택해 보세요!</p>
              <CharacterAvatar character={character} />
            </div>
          )}
          <div className={styles.characterBox}>
            <strong className={styles.label}>캐릭터</strong>
            <div className={styles.characterGrid}>
                {CHARACTERS.map((item) => (
                    <button key={item.id} type='button' className={`${styles.characterBtn} ${character === item.id ? styles.selected : ''}`} onClick={() => setcharacter(item.id)} disabled={!isLoggedIn}>
                  <CharacterAvatar character={item.id} />
                </button>
              ))}
            </div>
          </div>
          {!isLoggedIn && <p className={styles.notice}>로그인한 주민만 방명록을 남길 수 있어요. 로그인 후 이야기를 들려주세요.</p>}
          <button type='submit' className={styles.submitBtn} disabled={!isLoggedIn}>
            {isLoggedIn ? '방명록 남기기' : '로그인 후 작성 가능'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default GuestbookForm
