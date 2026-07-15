const CHARACTERS = [
{ 
    id: 'SpongeBob SquarePants', 
    label: '스폰지밥', 
    src: '/img/character-01.png', 
    Status:'😊 언제나 준비 완료!',
    CatchPhrase:'"오늘은 내 인생 최고의 날이 될 거야! 따하하하!!!"',
    Desc:'비키니시티의 활기 넘치는 네모바지 스폰지!<br/>집게리아에서 맛있는 게살버거를 만드는 요리사입니다.<br/>특기는 징징이 괴롭히기(?)와 뚱이와 놀기!'
},
{ 
    id: 'PatrickStar', 
    label: '뚱이', 
    src: '/img/character-02.png',
    Status:'😴 최고의 삶을 살기',
    CatchPhrase:'"아뇨, 뚱인데요~?"',
    Desc:'비키니시티에서 가장 느긋한 불가사리이자<br/> 스폰지밥의 단짝 친구!<br/>엉뚱하고 순수한 매력으로 언제나 웃음을 선사합니다.<br/>오늘도 스폰지밥을 만나러 간대요~'
 },
{ 
    id: 'SquidwardTentacles', 
    label: '징징이', 
    src: '/img/character-03.png',
    Status:'😠 즐겁지 않음',
    CatchPhrase:'"아마 비키니시티에서 내가 제일 불행할 거야!"',
    Desc:'비키니시티의 가장 까칠한 예술가!<br/>클라리넷 연주를 사랑하지만, <br/>언제나 스폰지밥의 방해를 받습니다.<br/>특기는 클라리넷 연주와 그림 그리기!<br/>하지만, 까칠한 댓글은 사양합니다!'
},
{ 
    id: 'Mr.Krabs', 
    label: '집게사장', 
    src: '/img/character-04.png',
    Status:'💰 돈이 최고!',
    CatchPhrase:'"돈은 항상 옳다!"',
    Desc:'집게리아를 운영하는 비키니시티 최고의 사업가!<br/>돈을 위해 모든 것을 포기할 준비가 되어 있습니다.<br/>특기는 돈을 모으기(?)와 집게리아에서 일하기!'
},
{ 
    id: 'SandyCheeks', 
    label: '다람이', 
    src: '/img/character-05.png',
    Status:'🦸‍♀️모험 준비 완료!',
    CatchPhrase:'"Yee-haw!"',
    Desc:'텍사스에서 온 과학자!<br/>발명 실력은 인정하지만,<br/> 언제나 폭발 사고로 시끄럽게 만듭니다.<br/>툭하면 운동하자고 덤비는 용감한 친구(?)라기보단,<br/> 그냥 힘만 센 다람쥐입니다.'
},
{ 
    id: 'Sheldon J. Plankton', 
    label: '핑크 플랑크톤', 
    src: '/img/character-06.png',
    Status:'👾 게살버거 비법 훔치는 중!',
    CatchPhrase:'"나 대학 나왔다고!"',
    Desc:'맞은편 텅 빈 식당 주인, 아주 작은 핑크색 플랑크톤!<br/>매일 요란법석을 떨며 비법을 노리지만, 매번 실패하죠.<br/>지긋지긋한 집념 하나는 인정합니다. <br/>뭐, 그래봤자 밟히겠지만요.'
},
{ 
    id: 'PatchyThePirate', 
    label: '해적 패치', 
    src: '/img/character-07.png',
    Status:'🏴‍☠️ 스폰지밥의 유일한(!) 열혈 팬',
    CatchPhrase:'"아이, 이건 내 보물이야!"',
    Desc:'스폰지밥에 미쳐있는, 아주 시끄럽고 유쾌한(?) 해적!<br/>매일 쓸데없는 모험을 하며<br/> 스폰지밥 이야기를 떠벌리고 다니죠.<br/>그 넘치는 긍정 에너지, <br/>제발 저한테는 안 선사했으면 좋겠네요.'
},
{ 
    id: 'BubbleBass', 
    label: '버블배스', 
    src: '/img/character-08.png',
    Status:'🐟 아직도 배고파!',
    CatchPhrase:'"내 피클 어디 갔어?!"',
    Desc:'집게리아의 가장 악명 높고 까다로운 진상 손님!<br/>먹고도 억지를 부리며 <br/>사장님을 곤란하게 만드는 게 주특기죠.<br/>도대체 누가 얘를 사랑한다는 건지,<br/> 전 절대 이해할 수 없네요.'
},
{ 
    id: 'Hornie', 
    label: '뿔뿔이', 
    src: '/img/character-09.png',
    Status:'🦄 나쁜 짓 꾸미는 중!',
    CatchPhrase:'"히히... 잡을 수 있으면 잡아봐!"',
    Desc:'비키니시티를 휘젓고 다니는 골치 아픈 꼬마 몬스터!<br/>매일 시끄럽게 장난만 쳐대는데, <br/>도대체 어디가 귀엽다는 건지.<br/>제발 오늘은 제 눈앞에서 알랑거리지 말았으면 좋겠네요.'
},
{ 
    id: 'PearlKrabs', 
    label: '진주집게', 
    src: '/img/character-10.png',
    Status:'👸 패션이 제일 중요해!',
    CatchPhrase:'"아 정말! 아빠!!"',
    Desc:'집게 사장님의 유난스러운 딸!<br/>툭하면 아빠한테 징징거리며 <br/>가게를 난장판으로 만들기 일쑤죠.<br/>가족을 아낀다는데... 글쎄요,<br/> 제가 보기엔 아빠 지갑을 아끼는 것 같네요.'
},
]

export default CHARACTERS 