import React, { useEffect, useState } from 'react'
import styles from './Guestbook.module.scss'
import GuestbookForm from '../components/GuestbookForm'
import CharacterAvatar from '../components/CharacterAvatar'
import CHARACTERS from '../components/CharacterData.js'
import useAuthStore from '../store/useAuthStore'
import useGuestbookStore from '../store/useGuestbookStore'

const POSTS_PER_PAGE = 2 // 한 페이지에 보여줄 개수 (와이어프레임 기준)

const Guestbook = () => {
  const user = useAuthStore((state) => state.user)
  const posts = useGuestbookStore((state) => state.posts)
  const loading = useGuestbookStore((state) => state.loading)
  const error = useGuestbookStore((state) => state.error)
  const subscribeToPosts = useGuestbookStore((state) => state.subscribeToPosts)
  const addPost = useGuestbookStore((state) => state.addPost)
  const updatePost = useGuestbookStore((state) => state.updatePost)
  const deletePost = useGuestbookStore((state) => state.deletePost)
  const [editingId, setEditingId] = useState(null)
  const [editNickname, setEditNickname] = useState('')
  const [editMessage, setEditMessage] = useState('')
  const [editCharacter, setEditCharacter] = useState('')
  const [submitError, setSubmitError] = useState('')
  const [currentPage, setCurrentPage] = useState(1) // 현재 페이지

  useEffect(() => {
    const unsubscribe = subscribeToPosts()
    return () => unsubscribe()
  }, [subscribeToPosts])

  const addPostFnc = async (formData) => {
    if (!user) return
    setSubmitError('')

    try {
      await addPost({
        nickname: formData.nickname,
        message: formData.message,
        character: formData.character,
        uid: user.uid,
        authorEmail: user.email,
        authorName: user.displayName || user.email,
        date: new Date().toLocaleString('ko-KR'),
      })
      setCurrentPage(1) // 새 글 쓰면 첫 페이지로 이동
    } catch (error) {
      setSubmitError(error.message || '방명록 저장에 실패했습니다.')
      throw error
    }
  }

  const startEdit = (post) => {
    setEditingId(post.id)
    setEditNickname(post.nickname || '')
    setEditMessage(post.message || '')
    setEditCharacter(post.character || '')
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditNickname('')
    setEditMessage('')
    setEditCharacter('')
  }

  const saveEdit = async (postId) => {
    if (!editMessage.trim()) return

    await updatePost(postId, {
      nickname: editNickname.trim() || '비키니시티 주민',
      message: editMessage.trim(),
      character: editCharacter,
      updatedAt: new Date().toISOString(),
    })
    cancelEdit()
  }

  const deleteFunc = async (postid) => {
    const delv = window.confirm('정말 삭제하나요?')
    if (!delv) return
    await deletePost(postid)
  }

  // 페이지네이션 계산
  const totalPages = Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE))
  const startIdx = (currentPage - 1) * POSTS_PER_PAGE
  const currentPosts = posts.slice(startIdx, startIdx + POSTS_PER_PAGE)

  const goToPrevPage = () => {
    setCurrentPage((p) => Math.max(1, p - 1))
  }

  const goToNextPage = () => {
    setCurrentPage((p) => Math.min(totalPages, p + 1))
  }

  return (
    <section className={styles.page}>
      <video className={styles.bgVideo} autoPlay muted loop playsInline>
        <source src='/mp4/memoriesBg.mp4' type='video/mp4' />
      </video>

      <div className={styles.content}>
    <div className={styles.formColumn}>
        <div className={styles.hero}>
            <p className={styles.heroSub}>🍍 Welcome to Bikini Bottom!</p>
            <h1 className={styles.heroTitle}>GUESTBOOK</h1>
            <p className={styles.heroSub}>오늘의 추억을 남겨보세요.</p>
            <p className={styles.heroSub}>비키니시티에서의 이야기를 들려주세요! 🫧</p>
        </div>

        <GuestbookForm
            onAddPost={addPostFnc}
            isLoggedIn={Boolean(user)}
            currentUserName={user?.displayName || user?.email || ''}
        />
    </div>

        <div className={styles.listColumn}>
          <div className={styles.listCard}>
            <div className={styles.listHeader}>
              <h2 className={styles.listTitle}>비키니 시티 이야기</h2>
              <p className={styles.listCount}>{posts.length}개의 추억이 바다를 채우고 있어요 🫧</p>
            </div>

            {loading && <p className={styles.status}>방명록을 불러오는 중입니다...</p>}
            {error && <p className={styles.errorMsg}>{error}</p>}
            {submitError && <p className={styles.errorMsg}>{submitError}</p>}

            {posts.length > 0 ? (
              <>
                <div className={styles.postList}>
                  {currentPosts.map((item, index) => (
                    <div key={item.id} className={styles.postCard}>
                      <div className={styles.cardHeader}>
                        <p className={styles.cardTitle}>BIKINI BOTTOM</p>
                        <p className={styles.cardSubtitle}>BIKINI BOTTOM RESIDENT</p>
                      </div>

                      <div className={styles.cardBody}>
                        <div className={styles.photoBox}>
                          {item.character ? (
                            <CharacterAvatar character={item.character} />
                          ) : (
                            <span className={styles.noPhoto}>?</span>
                          )}
                        </div>

                        <div className={styles.infoBox}>
                          <div className={styles.idRow}>
                            <span className={styles.idNumber}>
                              NO. {String(posts.length - (startIdx + index)).padStart(2, '0')}
                            </span>
                            <span className={styles.classTag}>CLASS: GUEST</span>
                          </div>

                          {editingId === item.id ? (
                            <div className={styles.editBox}>
                              <input
                                className={styles.editInput}
                                value={editNickname}
                                onChange={(e) => setEditNickname(e.target.value)}
                                placeholder='이름'
                              />
                              <input
                                className={styles.editInput}
                                value={editMessage}
                                onChange={(e) => setEditMessage(e.target.value)}
                                placeholder='메시지'
                              />
                              <div className={styles.editCharacterRow}>
                                {CHARACTERS.map((characterItem) => (
                                  <button
                                    key={characterItem.id}
                                    type='button'
                                    className={`${styles.editCharacterBtn} ${editCharacter === characterItem.id ? styles.selected : ''}`}
                                    onClick={() => setEditCharacter(characterItem.id)}
                                  >
                                    <CharacterAvatar character={characterItem.id} />
                                  </button>
                                ))}
                              </div>
                              <div className={styles.editActions}>
                                <button type='button' className={styles.saveBtn} onClick={() => saveEdit(item.id)}>
                                  저장
                                </button>
                                <button type='button' className={styles.cancelBtn} onClick={cancelEdit}>
                                  취소
                                </button>
                              </div>
                            </div>
                          ) : (
                            <>
                              <p className={styles.fieldLabel}>NAME</p>
                              <p className={styles.fieldValue}>{item.nickname}</p>

                              <p className={styles.fieldLabel}>MESSAGE</p>
                              <p className={styles.messageValue}>{item.message}</p>

                              <p className={styles.fieldLabel}>DATE</p>
                              <p className={styles.fieldValueSmall}>{item.date || item.createdAt}</p>

                              <p className={styles.signature}>{item.nickname}</p>

                              {user?.uid && user.uid === item.uid && (
                                <div className={styles.postActions}>
                                  <button type='button' className={styles.editBtn} onClick={() => startEdit(item)}>
                                    수정
                                  </button>
                                  <button type='button' className={styles.deleteBtn} onClick={() => deleteFunc(item.id)}>
                                    삭제
                                  </button>
                                </div>
                              )}
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* 페이지네이션 */}
                <div className={styles.pagination}>
                  <button
                    type='button'
                    className={styles.pageArrow}
                    onClick={goToPrevPage}
                    disabled={currentPage === 1}
                  >
                    ◀
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                    <button
                      key={pageNum}
                      type='button'
                      className={`${styles.pageNum} ${currentPage === pageNum ? styles.activePage : ''}`}
                      onClick={() => setCurrentPage(pageNum)}
                    >
                      {pageNum}
                    </button>
                  ))}

                  <button
                    type='button'
                    className={styles.pageArrow}
                    onClick={goToNextPage}
                    disabled={currentPage === totalPages}
                  >
                    ▶
                  </button>
                </div>
              </>
            ) : (
              <p className={styles.empty}>기록이 없습니다.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Guestbook