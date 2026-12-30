// Art review is isolated from both game entry points and the Three.js scene.
;(() => {
  const {t} = SharkText
  SharkText.add({
  asImage:["設計圖","Concept","시안","ภาพร่าง","デザイン"],
  asModel:["3D 預覽","3D view","3D 보기","ดู 3D","3D 表示"],
  openReel:["逐區回放與錄影 ↗","Replay & record ↗","구간 재생 및 녹화 ↗","ดูย้อนหลังและบันทึก ↗","区間再生・録画 ↗"],
  asLap:["環島一圈","Full lap","한 바퀴","ครบรอบ","一周する"],
  hold:["暫停","Pause","일시 정지","หยุด","一時停止"],
  resumeFilm:["繼續","Resume","재생","เล่นต่อ","再生"],
  tryArt:["試玩新版 ↗","Try the build ↗","체험하기 ↗","ทดลองเล่น ↗","試遊する ↗"],
  waitScene:["正在準備 3D 場景","Loading 3D scene","3D 장면 준비 중","กำลังโหลดฉาก 3D","3D シーンの準備中"],
  noScene:["無法顯示 3D。請開啟 WebGL 2 後重新整理，或先看設計圖。","3D unavailable. Enable WebGL 2 and reload, or switch to Concept.","WebGL 2를 켜고 새로 고침하거나 시안을 확인하세요.","เปิด WebGL 2 แล้วโหลดใหม่ หรือดูภาพร่าง","WebGL 2 を有効にして再読み込みするか、デザインをご覧ください。"],
  loopDone:["已繞行 30 個海域，回到陽光島","All 30 seas, back at Sunshine Island","30개 구역을 돌아 출발지에 도착했습니다","ครบทั้ง 30 เขต กลับสู่จุดเริ่มต้นแล้ว","30 海域を通り出発地に戻りました"],
  "book": [
    "美術預覽",
    "Art book",
    "아트북",
    "สมุดภาพ",
    "アートブック"
  ],
  "bookLang": [
    "語言",
    "Language",
    "언어",
    "ภาษา",
    "言語"
  ],
  "bookPlay": [
    "進入遊戲",
    "Play",
    "플레이",
    "เล่นเกม",
    "プレイ"
  ],
  "bookPrev": [
    "上一張",
    "Previous",
    "이전 그림",
    "ภาพก่อนหน้า",
    "前の絵"
  ],
  "bookNext": [
    "下一張",
    "Next",
    "다음 그림",
    "ภาพถัดไป",
    "次の絵"
  ],
  "bookOpen": [
    "放大圖片",
    "Enlarge",
    "크게 보기",
    "ขยายรูป",
    "拡大表示"
  ],
  "bookDownload": [
    "下載圖片",
    "Save image",
    "이미지 저장",
    "บันทึกรูป",
    "画像を保存"
  ],
  "bookError": [
    "圖片載入失敗",
    "Image unavailable",
    "그림을 불러올 수 없습니다",
    "โหลดรูปไม่สำเร็จ",
    "画像を読み込めません"
  ],
  "bookOcean": [
    "海域",
    "Waters",
    "해역",
    "เขตทะเล",
    "海域"
  ],
  "bookItems": [
    "道具",
    "Pickups",
    "아이템",
    "ไอเทม",
    "アイテム"
  ],
  "bookMoves": [
    "攻擊",
    "Attacks",
    "공격",
    "ท่าโจมตี",
    "攻撃"
  ],
  "bookEvents": [
    "事件",
    "Events",
    "이벤트",
    "เหตุการณ์",
    "イベント"
  ],
  "bookAction": [
    "演出",
    "Staging",
    "연출",
    "การแสดงผล",
    "演出"
  ],
  "bookSketch": [
    "美術概念圖",
    "Concept art",
    "콘셉트 아트",
    "ภาพต้นแบบ",
    "コンセプトアート"
  ],
  "bookFrame": [
    "V2 模型分鏡",
    "V2 pose study",
    "V2 모델 콘티",
    "ภาพท่าทางโมเดล V2",
    "V2 モデルの絵コンテ"
  ],
  "bookSeaInfo": [
    "依環島順序排列，每區航程 750 公尺。",
    "Shown in lap order. Each area covers 750 m.",
    "한 바퀴의 순서대로 각 해역은 750m입니다.",
    "เรียงตามเส้นทางรอบเกาะ แต่ละเขตยาว 750 ม.",
    "周回する順番に並んでいます。各海域は750mです。"
  ],
  "bookMoveInfo": [
    "從左到右看鯊 B 出招和快艇閃避。水面與光線僅供比對動作。",
    "Read left to right. Follow Shark B and the boat through each move. Study lighting and water.",
    "왼쪽부터 샤크 B의 공격과 보트의 회피입니다. 조명과 물은 동작 확인용입니다.",
    "ดูชาร์กบีออกท่าและเรือหลบจากซ้ายไปขวา แสงและน้ำใช้เพื่อดูท่าทาง",
    "左から順にビーの攻撃とボートの回避を確認できます。海面と照明は動作確認用です。"
  ],
  "bookBoost": [
    "加速・放射速度線",
    "Boost · Speed lines",
    "가속 · 속도선",
    "เร่ง · เส้นความเร็ว",
    "ブースト・集中線"
  ],
  "bookBoat": [
    "快艇・左右壓彎",
    "Boat · Banking turns",
    "보트 · 좌우 선회",
    "เรือ · เอียงเข้าโค้ง",
    "ボート・左右の旋回"
  ],
  "bookFace": [
    "鯊 B・追游與撲空",
    "Shark B · Pursuit and recovery",
    "샤크 B · 추격과 회복",
    "ชาร์กบี · ไล่ล่าและฟื้นตัว",
    "ビー・追跡と空振り"
  ],
  "bookMenu": [
    "主選單・環島追逐",
    "Menu · Island chase",
    "메뉴 · 섬 추격",
    "เมนู · ไล่ล่ารอบเกาะ",
    "メニュー・島を巡るチェイス"
  ],
  "bookTitle": [
    "地區登場・航海名牌",
    "Landfall · Location banner",
    "해역 진입 · 이름표",
    "เข้าสู่เขต · ป้ายชื่อ",
    "海域到着・ネームプレート"
  ],
  "bookFin": [
    "獎金模式・背鰭待機",
    "Bonus · Fin patrol",
    "보너스 · 등지느러미",
    "โบนัส · ครีบหลัง",
    "ボーナス・待機中の背びれ"
  ],
  "bookBoostInfo": [
    "加速時，白色線條從畫面四周往外飛，中央保留快艇和方向提示。",
    "Speed lines streak outward at the edges, leaving the boat and cues clear.",
    "가속할 때 가장자리에 속도선이 나타나고 보트와 방향 표시는 그대로 보입니다.",
    "เส้นพุ่งออกที่ขอบภาพเมื่อเร่ง ตรงกลางยังมองเห็นเรือและคำใบ้",
    "加速中は画面の縁に集中線が走り、中央のボートや合図を隠しません。"
  ],
  "bookBoatInfo": [
    "左壓、回正、右壓，留意雙白條和船底的傾角。",
    "Left bank, center, right bank. Watch the stripes and the angle of the hull.",
    "왼쪽, 중앙, 오른쪽 순으로 선체와 줄무늬의 각도를 확인하세요.",
    "เอียงซ้าย ตั้งตรง เอียงขวา สังเกตแถบคู่และท้องเรือ",
    "左旋回、直進、右旋回。白いラインと船底の角度に注目。"
  ],
  "bookFaceInfo": [
    "追游、張口前撲、撲空回復，三格都來自同一套骨架。",
    "Swimming, lunging and recovering, sampled from one rig.",
    "한 리그의 추격, 돌진, 회복 동작입니다.",
    "ว่ายไล่ พุ่งงับ ฟื้นตัว จากโครงกระดูกเดียวกัน",
    "同じ骨格で追跡、かみつき、空振りの動きを確認。"
  ],
  "bookMenuInfo": [
    "選單中的追逐循環。這裡只看角色走位，地景另見海域。",
    "Looping menu chase. This study shows actor placement. See Waters for the landscapes.",
    "메뉴의 추격 루프입니다. 여기에서는 위치를, 해역에서는 배경을 확인하세요.",
    "การไล่ล่าในเมนู ภาพนี้แสดงตำแหน่งตัวละคร ดูฉากได้ในเขตทะเล",
    "メニューで繰り返す追跡の動きです。背景は海域の項目をご覧ください。"
  ],
  "bookTitleInfo": [
    "羅盤嵌入當區地標，搭配海域編號與當前語言的地名。",
    "A landmark in the compass, the area number and a localized name.",
    "나침반 속 명소, 해역 번호와 번역된 지명.",
    "เข็มทิศพร้อมจุดเด่น หมายเลขเขต และชื่อในภาษาที่เลือก",
    "コンパスに名所をあしらい、海域番号と選択中の言語で地名を表示。"
  ],
  "bookFinInfo": [
    "開局前，鯊 B 只露出背鰭，在快艇後方劃出一道水痕。",
    "Before a round, only Shark B’s fin traces a wake behind the boat.",
    "라운드 전에는 등지느러미만 보트 뒤에서 물살을 가릅니다.",
    "ก่อนเริ่มรอบ เห็นเพียงครีบหลังของชาร์กบีแหวกน้ำตามเรือ",
    "開始前はビーの背びれだけがボートの後ろに波を立てます。"
  ]
})
  const chapters = [
    ["bookOcean",[["sun","sun"],["reef","reef"],["volcano","volcano"],["storm","storm"],["stars","stars"],["ice","ice"],["whale","whale"],["fjord","fjord"],["falls","falls"],["shrine","shrine"],["sakura","sakura"],["lantern","lantern"],["junk","junk"],["dragon","dragon"],["mills","mills"],["aegean","aegean"],["dunes","dunes"],["mesa","mesa"],["rail","rail"],["ruins","ruins"],["temple","temple"],["pirate","pirate"],["skull","skull"],["foundry","foundry"],["docks","docks"],["city","city"],["wheel","wheel"],["balloon","balloon"],["prism","prism"],["regatta","regatta"]]],
    ["bookItems",[["item-turbo","turbo"],["item-fuel","fuel"],["item-shield","shield"],["item-magnet","magnet"],["item-clock","clock"],["item-treasure","treasure"],["item-bait","bait"],["item-reverse","reverse"]]],
    ["bookMoves",[["move-side","side"],["move-front","front"],["move-dive","dive"],["move-wave","wave"],["move-fake","fake"],["move-breach","breach"],["move-tail","tail"],["move-double","double"],["move-spiral","spiral"],["move-jaw","jaw"],["move-cross","cross"],["move-ram","ram"]]],
    ["bookEvents",[["event-shoal","shoal"],["event-pod","pod"],["event-maelstrom","maelstrom"],["event-wreck","wreck"],["event-jet","jet"],["event-meteor","meteor"]]],
    ["bookAction",[["menu-run","bookMenu"],["landfall","bookTitle"],["fin-only","bookFin"],["boost","bookBoost"],["boat-turn","bookBoat"],["expressions","bookFace"]]]
  ]
  const el = id => document.getElementById(id)
  const viewer = el('light')
  const board = el('board')
  const gallery = el('grid')
  const index = new Map()
  let target='sun',mode='asImage',stage,loading=false,failed=false,paused=false
  const status = el('studyStatus')
  function note(id='') {
    status.hidden=!id
    status.textContent=id?t(id):''
  }
  function pause(value) {
    paused=value
    el('hold').textContent=t(value?'resumeFilm':'hold')
    stage?.pause(value)
  }
  function problem(){
    failed=true
    note('noScene')
    el('hold').hidden=true
  }
  function display(next=mode) {
    mode=next
    const flat=next==='asImage'
    el('zoom').hidden=!flat
    el('study').hidden=flat
    board.dataset.live=String(!flat)
    el('hold').hidden=flat||failed||loading
    for(const id of ['asImage','asModel','asLap'])el(id).setAttribute('aria-pressed',String(id===next))
    if(flat){stage?.stop();return}
    if(failed){problem();return}
    if(stage){
      paused=false
      el('hold').textContent=t('hold')
      el('hold').hidden=true
      note('waitScene')
      const canvas=el('realtime')
      canvas.style.visibility='hidden'
      stage.start(next==='asLap'?'lap':target,()=>{
        canvas.style.visibility=''
        el('hold').hidden=false
        note()
      })
    }else if(!loading){
      loading=true
      el('hold').hidden=true
      note('waitScene')
      import('./free/study.js?v=sr35').then(mod=>mod.openStudy(el('realtime'),problem,()=>{
        note('loopDone');pause(true)
      },next==='asLap'?'lap':target)).then(ready=>{loading=false;stage=ready;display()}).catch(problem)
    }
  }
  for(const id of ['asImage','asModel','asLap'])el(id).onclick=()=>display(id)
  el('hold').onclick=()=>pause(!paused)
  el('realtime').addEventListener('webglcontextlost',problem)
  document.addEventListener('visibilitychange',()=>{
    if(mode!=='asImage'&&stage)stage.pause(document.hidden||paused)
  })
  addEventListener('pagehide',()=>stage?.pause(true))
  addEventListener('pageshow',()=>{if(mode!=='asImage')stage?.pause(paused)})
  let section = -1, selected = -1
  chapters.forEach(([,rows],i)=>rows.forEach(([slug],j)=>index.set(slug,[i,j])))
  const num = n => String(n).padStart(2,'0')
  const reduce = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  function select(chapter, i, write = true) {
    const [title, list] = chapters[chapter]
    const n = (i + list.length) % list.length
    const [slug, label] = list[n]
    const strip = chapter === 2 || (chapter === 4 && !['landfall','fin-only'].includes(slug))
    if (chapter !== section) {
      section = chapter
      gallery.replaceChildren()
      for (let j = 0; j < chapters.length; j++) {
        const on = chapter === j
        const button = el('tabs').children[j]
        button.setAttribute('aria-current', String(on))
        if (on) {
          const nav = el('tabs')
          nav.scrollLeft = Math.max(0,button.offsetLeft - nav.offsetLeft - (nav.clientWidth-button.offsetWidth)/2)
        }
      }
      list.forEach(([key, name], j) => {
        const link = document.createElement('a')
        link.href = '#' + key
        const img = document.createElement('img')
        img.alt = ''
        img.loading = 'lazy'
        img.decoding = 'async'
        img.src = EVENT_CONFIG.thumbs[key]
        const rank = document.createElement('span')
        rank.textContent = num(j+1)
        link.append(img,rank,document.createTextNode(t(name)))
        link.addEventListener('click', e => {
          if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
          e.preventDefault()
          select(chapter,j)
          board.scrollIntoView({block:'start',behavior:reduce()?'instant':'smooth'})
          el('zoom').focus({preventScroll:true})
        })
        gallery.append(link)
      })
    }
    selected = n
    target=slug
    if(mode!=='asImage')display('asModel')
    const image = el('focusArt')
    const source = EVENT_CONFIG.lookbook[slug]
    board.dataset.strip = String(strip)
    el('missing').hidden = true
    el('plate').textContent = t(title) + '  ' + num(n+1) + ' / ' + num(list.length)
    el('mediaKind').textContent = t(strip?'bookFrame':'bookSketch')
    el('name').textContent = t(label)
    const info = ['bookSeaInfo',label+'Hint','bookMoveInfo','eventHint',label+'Info'][chapter]
    el('caption').textContent = t(info)
    for (let j = 0; j < list.length; j++) gallery.children[j].setAttribute('aria-current',String(n === j))
    image.alt = t(label)
    if (image.getAttribute('src') !== source) {
      image.classList.remove('show')
      image.src = source
    }
    if (viewer.open) large()
    el('save').href = source
    document.title = t(label)+' · '+t('book')+' · '+t('title')
    if (write && location.hash !== '#'+slug) {
      try { history.replaceState(history.state,'','#'+slug) } catch {}
    }
  }
  function large() {
    viewer.classList.remove('enlarge')
    const img = el('detailArt')
    img.alt = el('focusArt').alt
    img.src = el('focusArt').src
    viewer.scrollLeft = viewer.scrollTop = 0
  }
  function step(n) { select(section, selected+n) }
  function paint() {
    const current = section < 0 ? index.get(location.hash.slice(1)) || [0,0] : [section, selected]
    SharkText.paint()
    el('play').href = SharkText.gameLink('play.html')
    el('openReel').href='replay.html?lang='+SharkText.lang
    el('tryArt').href = 'play.html?art=1&standalone=1&lang='+SharkText.lang
    el('lang').value = SharkText.lang
    el('tabs').replaceChildren()
    chapters.forEach(([label,rows], i) => {
      const btn = document.createElement('button')
      const count = document.createElement('small')
      count.textContent = String(rows.length)
      btn.append(document.createTextNode(t(label)), count)
      btn.addEventListener('click', () => select(i, 0))
      el('tabs').append(btn)
    })
    section = -1
    select(...current,false)
  }
  el('focusArt').addEventListener('load', () => { el('missing').hidden=true; el('focusArt').classList.add('show') })
  el('focusArt').addEventListener('error', () => { el('missing').hidden=false })
  el('lang').addEventListener('change', e => window.EventI18n.applyLocale(e.target.value))
  window.addEventListener('shark:locale',paint)
  window.addEventListener('hashchange', () => select(...(index.get(location.hash.slice(1)) || [0,0]),false))
  for (const button of document.querySelectorAll('[data-shift]')) button.addEventListener('click',()=>step(Number(button.dataset.shift)))
  el('zoom').addEventListener('click', () => {
    if (!viewer.showModal) { window.open(el('focusArt').src,'_blank','noopener'); return }
    large()
    viewer.showModal()
  })
  el('close').addEventListener('click', () => viewer.close())
  el('detailArt').addEventListener('click', () => {
    if (viewer.classList.toggle('enlarge')) {
      viewer.scrollLeft = (viewer.scrollWidth - viewer.clientWidth) / 2
      viewer.scrollTop = (viewer.scrollHeight - viewer.clientHeight) / 2
    }
  })
  viewer.addEventListener('close', () => viewer.classList.remove('enlarge'))
  window.addEventListener('keydown', e => {
    if (e.defaultPrevented || e.altKey || e.metaKey || e.ctrlKey || e.target === el('lang')) return
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault()
      step(e.key === 'ArrowLeft' ? -1 : 1)
    }
  })
  for (const region of [viewer,board]) {
    let start
    region.addEventListener('touchstart', e => {
      start = e.touches.length === 1 && !region.classList.contains('enlarge') ? e.touches[0] : null
    }, {passive:true})
    region.addEventListener('touchend', e => {
      if (!start || !e.changedTouches.length) return
      const finger = e.changedTouches[0]
      const dx = finger.clientX - start.clientX
      const dy = finger.clientY - start.clientY
      start = null
      if (Math.abs(dx) > Math.max(46, Math.abs(dy)*1.8)) {
        if (e.cancelable) e.preventDefault()
        step(dx < 0 ? 1 : -1)
      }
    }, {passive:false})
    region.addEventListener('touchcancel', () => { start = null })
  }
  paint()
  const view=new URLSearchParams(location.search).get('view')
  if(view==='3d'||view==='lap')display(view==='lap'?'asLap':'asModel')
})()
