import React from 'react'
import CHARACTERS from './CharacterData.js'
import styles from './CharacterAvatar.module.scss'

// ({}): 구조할당분해
const CharacterAvatar = ({character}) => {
  // 찾은 걸 나한테 돌려줌
  const characterData=CHARACTERS.find((item)=>item.id===character)

  // 못 찾았을 때 에러 대비
  if(!characterData) return null

  return (
    <img src={characterData.src} alt={characterData.label} />
  )
}

export default CharacterAvatar
