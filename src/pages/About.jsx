import React, { useEffect, useRef, useState } from 'react'
import styles from './About.module.scss'
import CharacterAvatar from '../components/CharacterAvatar'
import CHARACTERS from '../components/CharacterData.js'

// ==========================================
// 1. [독립된 컴포넌트] 캐릭터 모달창
// ==========================================
const CharacterModal = ({ character, onClose }) => {
  const modalRef = useRef();

  const handleOverlayClick = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      onClose();
    }
  };

  // 모달 전용 useEffect: 모달 켜질 때 스크롤 방지
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []); // 모달이 켜질 때 딱 한 번만 실행

  return (
    <div className={styles.modalOverlay} onClick={handleOverlayClick}>
      <div ref={modalRef} className={styles.modalContent}>
        <button className={styles.closeButton} onClick={onClose}>
          &times;
        </button>
        <div className={styles.modalHeader}>
          <div className={styles.modalPhoto}>
            <img src={character.src} alt={character.label} />
          </div>
          <h3 className={styles.modalName}>{character.label}</h3>
          <p className={styles.modalStatus}>{character.Status}</p>
          <p className={styles.modalCatch}>{character.CatchPhrase}</p>
        </div>
        <div className={styles.modalBody}>
          <p 
            className={styles.modalDesc}
            dangerouslySetInnerHTML={{ __html: character.Desc }}
          />
        </div>
      </div>
    </div>
  );
}; // <-- CharacterModal 컴포넌트가 여기서 확실하게 끝납니다!


// ==========================================
// 2. [메인 컴포넌트] About 페이지
// ==========================================
const About = () => {
  const [activeSections, setActiveSections] = useState({
    hero: false,
    guide: false,
    resident: false,
  });

  const [selectedCharacter, setSelectedCharacter] = useState(null);

  const heroRef = useRef(null);
  const guideRef = useRef(null);
  const residentRef = useRef(null);

  // About 페이지 전용 useEffect: 스크롤 영역 감지
  useEffect(() => {
    const observerOptions = {
      root: null,
      threshold: 0.4,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        const sectionId = entry.target.dataset.section;
        if (entry.isIntersecting) {
          setActiveSections((prev) => ({ ...prev, [sectionId]: true }));
        } else {
          setActiveSections((prev) => ({ ...prev, [sectionId]: false }));
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    if (heroRef.current) observer.observe(heroRef.current);
    if (guideRef.current) observer.observe(guideRef.current);
    if (residentRef.current) observer.observe(residentRef.current);

    return () => observer.disconnect();
  }, []); // 페이지 로드 시 딱 한 번 실행

  const handleCharacterClick = (character) => {
    setSelectedCharacter(character);
  };

  const handleCloseModal = () => {
    setSelectedCharacter(null);
  };

  return (
    <section className={styles.page}>
      {/* SECTION 1: HERO (타이틀) */}
      <div 
        ref={heroRef} 
        data-section="hero" 
        className={`${styles.snapSection} ${activeSections.hero ? styles.active : ''}`}
      >
        <div className={styles.hero}>
          <p className={styles.heroSub}>About This Place</p>
          <h1 className={styles.heroTitle}>UNDER THE SEA</h1>
          <p className={styles.heroDesc}>
            비키니시티에 온 모든 친구들이
            <br />
            자신의 추억을 남기는 작은 바닷속 공간이에요.
          </p>
        </div>
      </div>

      {/* SECTION 2: 이용 안내 */}
      <div 
        ref={guideRef} 
        data-section="guide" 
        className={`${styles.snapSection} ${activeSections.guide ? styles.active : ''}`}
      >
        <div className={styles.guideContainer}>
          <div className={styles.guideBox}>
            <h2 className={styles.sectionTitle}>이용 안내</h2>
            <div className={styles.guideGrid}>
              <div className={styles.guideCard}>
                <span className={styles.guideNumber}>01</span>
                <p className={styles.guideText}>
                  회원가입하고
                  <br />
                  비키니시티 주민이
                  <br/>
                  되어보세요.
                </p>
              </div>
              <div className={styles.guideCard}>
                <span className={styles.guideNumber}>02</span>
                <p className={styles.guideText}>
                  오늘의 기분과
                  <br />
                  캐릭터를 선택해요.
                </p>
              </div>
              <div className={styles.guideCard}>
                <span className={styles.guideNumber}>03</span>
                <p className={styles.guideText}>
                  메시지를 남기고
                  <br />
                  추억을 기록해요.
                </p>
              </div>
              <div className={styles.guideCard}>
                <span className={styles.guideNumber}>04</span>
                <p className={styles.guideText}>
                  다른 주민들의
                  <br />
                  이야기도 구경해요.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 3: 주민 명단 */}
      <div 
        ref={residentRef} 
        data-section="resident" 
        className={`${styles.snapSection} ${activeSections.resident ? styles.active : ''}`}
      >
        <div className={styles.residentContainer}>
          <div className={styles.residentBox}>
            <h2 className={styles.sectionTitle}>비키니시티 주민 명단</h2>
            <p className={styles.residentSub}>방명록을 남길 때 선택할 수 있는 친구들이에요.</p>

            <div className={styles.residentGrid}>
              {CHARACTERS.map((item, index) => (
                <div 
                  key={item.id} 
                  className={styles.residentCard}
                  onClick={() => handleCharacterClick(item)}
                >
                  <span className={styles.residentNo}>NO.{String(index + 1).padStart(2, '0')}</span>
                  <div className={styles.residentPhoto}>
                    <img src={item.src} alt={item.label} />
                  </div>
                  <p className={styles.residentName}>{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 모달 활성화 시 렌더링 */}
      {selectedCharacter && (
        <CharacterModal character={selectedCharacter} onClose={handleCloseModal} />
      )}
    </section>
  )
}

export default About