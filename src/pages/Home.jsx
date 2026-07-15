import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './Home.module.scss'

const videos=[
    {title:"비키니시티에 오신 걸 환영해요!", label:"Welcome to Bikini Bottom", src:'/mp4/guestbookVideo01.mp4'},
    {title:"친구들과 즐거운 추억을 만들어보세요!", label:"Make Memories Together", src:'/mp4/guestbookVideo02.mp4'},
    {title:"소중한 추억을 남겨보세요!", label:"Leave Your Memories", src:'/mp4/guestbookVideo03.mp4'}
]

const Home = () => {
    // 현재 보여줄 영상 번호
    const [activeIndex, setActiveIndex]=useState(0)

    // 현재 보여줄 영상 객체
    // 만약 사용하지 않는다면 src={activeVideo.src} 대신 videos[activeIndex].src
    const activeVideo=videos[activeIndex]

    // 페이지 이동을 위한 navigate 함수
    const navigate = useNavigate()

    //4초마다 다음 영상으로 전환
    useEffect(()=>{
        const timer=setInterval(()=>{
            setActiveIndex((idx)=>{
                // 마지막 영상이면 첫 번째 영상으로
                if(idx===videos.length-1){
                    return 0
                }
                // 마지막 영상이 아니면 다음 영상으로 이동
                return idx+1
            })
        },4000)

        return()=>{
            clearInterval(timer)
        }
    },[])

    return (
    <section className={styles.home}>
        <div className={styles.slide}>
            <video key={activeVideo.src} autoPlay muted loop playsInline>
                {/* 동영상 파일을 두 개 만들어놓고 파일이 안 열릴 시 다른 파일이 열리게 대비
                    최신 동영상 파일 하나, mp4 하나를 보통 넣음 */}
                <source src={activeVideo.src} type='video/mp4'/>
            </video>
        </div>
        <div className={styles.copy}>
            <h1>{activeVideo.label}</h1>
            <h2>{activeVideo.title}</h2>
        </div>

        {/* 클릭하면 방명록 쓰는 페이지로 이동하는 비눗방울 */}
        <button
            className={styles.bubble}
            onClick={()=>navigate('/guestbook')}
            aria-label="방명록으로 이동"
        >
            <img src="/img/moveICON.png" alt="" className={styles.bubbleImg} />
            <span className={styles.bubbleText}>방명록<br/>쓰기</span>
        </button>

        <div className={styles.dots}>
            {videos.map((item, index)=>{
                return(
                    <button key={item.label} 
                        className={index===activeIndex ? styles.activeDot:""}
                        onClick={()=>{
                            setActiveIndex(index)
                        }}/>
                )
            })}
        </div>
    </section>
  )
}

export default Home