// v4 embeds the game in an iframe. Apply locale changes to the current run
// without reloading WebGL, restarting a round, or writing to the CMS settings.
window.SharkText=(()=>{
  const columns=['zh','en','ko','th']
  const tags=['zh-Hant','en','ko','th']
  const dictionary={
  title: ["巨鯊狂襲","Shark Rush","샤크 러시","ชาร์ก รัช"],
  menu: ["主選單","Menu","메인 메뉴","เมนูหลัก"],
  toMenu: ["返回主選單","Back to menu","메인 메뉴로","กลับเมนูหลัก"],
  gameMenu: ["遊戲選單","Game menu","게임 메뉴","เมนูเกม"],
  select: ["請選擇遊戲模式","Choose your mode","게임 모드 선택","เลือกโหมดเกม"],
  chase: ["追逐模式","Chase","추격 모드","โหมดไล่ล่า"],
  bonus: ["獎金模式","Bonus","보너스 모드","โหมดโบนัส"],
  bonusHint: ["設定倍率，適時兌現","Set a target and cash out","목표 배율을 정하고 정산하세요","ตั้งตัวคูณแล้วรับแต้ม"],
  resumeHint: ["繼續上次航程","Resume your run","이전 항해 계속하기","เล่นรอบเดิมต่อ"],
  guide: ["遊戲說明","How to play","게임 방법","วิธีเล่น"],
  log: ["我的紀錄","My records","내 기록","สถิติของฉัน"],
  close: ["關閉","Close","닫기","ปิด"],
  back: ["返回","Back","돌아가기","กลับ"],
  gotIt: ["知道了","Got it","확인","เข้าใจแล้ว"],
  sound: ["配音與音效","Voice and effects","음성 및 효과음","เสียงพากย์และเอฟเฟกต์"],
  mute: ["關閉配音與音效","Mute voice and effects","음성 및 효과음 끄기","ปิดเสียงพากย์และเอฟเฟกต์"],
  unmute: ["開啟配音與音效","Unmute voice and effects","음성 및 효과음 켜기","เปิดเสียงพากย์และเอฟเฟกต์"],
  score: ["{0} 分","{0} pts","{0}점","{0} คะแนน"],
  loading: ["載入中","Loading…","불러오는 중","กำลังโหลด"],
  guideChase: ["看準提示往安全的一側閃。正面突襲兩側都能躲。可滑動、按按鈕或使用方向鍵。","Dodge to the safe side when the cue appears. Either side works against a head-on bite. Swipe, tap a button or use the arrow keys.","신호가 뜨면 안전한 쪽으로 피하세요. 정면 공격은 양쪽 모두 안전해요. 화면을 밀거나 버튼 또는 방향키를 누르세요.","เมื่อเห็นสัญญาณให้หลบไปทางที่ปลอดภัย ถ้าฉลามพุ่งตรงมาจะหลบได้ทั้งสองข้าง ใช้วิธีปัด แตะปุ่ม หรือกดปุ่มลูกศร"],
  guideBoost: ["閃躲能蓄力，滿格按加速或空白鍵可無敵衝刺 3 秒。補給出現時，往道具那側開就能收集。","Dodge to charge your boost. When full, tap Boost or press Space for 3 seconds of invincibility. Steer toward a pickup to collect it.","피할 때마다 에너지가 차요. 가득 차면 가속 버튼이나 스페이스바로 3초 동안 무적 질주를 하세요. 아이템 쪽으로 움직이면 획득해요.","หลบเพื่อสะสมพลัง เมื่อเต็มให้แตะเร่งหรือกดสเปซบาร์เพื่อพุ่งแบบไร้เทียมทาน 3 วินาที บังคับเรือไปทางไอเทมเพื่อเก็บ"],
  bestChase: ["追逐模式 · 今日最佳","Chase · Today’s best","추격 · 오늘의 최고 기록","ไล่ล่า · สถิติสูงสุดวันนี้"],
  noChase: ["今天還沒有追逐紀錄。","No runs yet today.","오늘 추격 기록이 없습니다.","วันนี้ยังไม่มีสถิติการไล่ล่า"],
  noBonus: ["還沒有完成的航程。","No completed runs yet.","완료한 항해가 없습니다.","ยังไม่มีรอบที่จบแล้ว"],
  chaseHint: ["閃過鯊 B，賺取金幣","Dodge the shark to earn coins","상어를 피하고 코인 획득","หลบฉลามเพื่อรับเหรียญ"],
  balance: ["剩餘金幣","Coins left","남은 코인","เหรียญคงเหลือ"],
  pts: ["{0} 枚金幣","{0} coins","코인 {0}개","{0} เหรียญ"],
  bonusBalance: ["金幣餘額","Coin balance","보유 코인","ยอดเหรียญ"],
  savedWhere: ["金幣及追逐成績保存在此裝置，航程紀錄保留在本分頁。","Coins and Chase scores are saved on this device. Voyage history stays in this tab.","코인과 추격 점수는 이 기기에, 항해 기록은 이 탭에 저장됩니다.","เหรียญและคะแนนไล่ล่าอยู่ในอุปกรณ์นี้ ประวัติการเดินเรืออยู่ในแท็บนี้"],
  lockedHint: ["先在追逐模式閃躲一次","Dodge once in Chase to unlock","추격 모드에서 한 번 피하면 열려요","หลบหนึ่งครั้งในโหมดไล่ล่าเพื่อปลดล็อก"],
  earnCoins: ["去追逐模式賺金幣","Earn coins in Chase","추격 모드에서 코인 얻기","รับเหรียญในโหมดไล่ล่า"],
  notSaved: ["無法儲存金幣，請允許網站儲存資料。","Allow site storage to save coins.","코인을 저장하려면 사이트 저장을 허용하세요.","เปิดให้เว็บไซต์จัดเก็บข้อมูลเพื่อบันทึกเหรียญ"],
  guideCoins: ["每次成功閃躲獲得 10 枚金幣，寶箱再送 20 枚。預覽不計入。","Earn 10 coins per successful dodge and 20 per chest. Previews don’t earn coins.","회피할 때마다 코인 10개를, 보물상자에서 20개를 받아요. 미리보기에는 보상이 없어요.","หลบสำเร็จรับ 10 เหรียญต่อครั้ง เก็บหีบรับเพิ่ม 20 เหรียญ ดูตัวอย่างจะไม่ได้เหรียญ"],
  guideBonus: ["先在追逐模式賺滿 10 枚金幣，再設定投入金幣和目標倍率。可提前兌現，達標時會自動兌現。被追上就會失去本局投入。","Earn 10 coins in Chase, then choose a stake and target multiplier. Cash out early or wait for the target. If caught, you lose your stake.","추격 모드에서 코인 10개를 모은 뒤 사용할 코인과 목표 배율을 정하세요. 목표에 도달하면 자동 정산되고 미리 정산할 수도 있어요. 잡히면 이번에 사용한 코인을 잃어요.","เก็บ 10 เหรียญในโหมดไล่ล่า แล้วกำหนดเหรียญและตัวคูณ รับก่อนหรือรอรับอัตโนมัติเมื่อถึงเป้า หากโดนจับจะเสียเหรียญที่ลงไว้"],
  loadingRun: ["正在準備航程","Preparing your boat","출항 준비 중","กำลังเตรียมเรือ"],
  earned: ["本局金幣","Coins earned","이번 판 코인","เหรียญรอบนี้"],
  unlocked: ["獎金模式已解鎖","Bonus unlocked","보너스 모드 잠금 해제","ปลดล็อกโหมดโบนัสแล้ว"]
  }
  function read(value){
    return columns.indexOf(String(value||'').toLowerCase().split(/[-_]/)[0])
  }
  function initial(){
    let n=read(new URLSearchParams(location.search).get('lang'))
    try{
      if(n<0)n=read(sessionStorage.getItem('cms-zh-preview')==='1'?'zh':localStorage.getItem('v7.locale'))
    }catch{}
    return Math.max(0,n)
  }
  let index=initial()
  const t=(key,...args)=>{
    const text=dictionary[key]?.[index]
    if(typeof text!=='string')throw Error('Unknown Shark Rush message '+key)
    return text.replace(/\{(\d+)\}/g,(_,i)=>String(args[i]))
  }
  const api={
    t,get lang(){return columns[index]},get locale(){return tags[index]},
    add(rows){Object.assign(dictionary,rows)},
    number(n){return Number(n).toLocaleString(tags[index])},
    paint(){
      document.documentElement.lang=tags[index]
      document.title=(document.querySelector('#race')?t('chase')+' · ':'')+t('title')
      document.querySelector('meta[property="og:title"]')?.setAttribute('content',t('title'))
      for(const el of document.querySelectorAll('[data-text]')){
        const node=[...el.childNodes].find(n=>n.nodeType===3&&n.nodeValue.trim())
        if(node)node.nodeValue=t(el.dataset.text)
        else el.append(document.createTextNode(t(el.dataset.text)))
      }
      for(const el of document.querySelectorAll('[data-label]'))el.setAttribute('aria-label',t(el.dataset.label))
      for(const el of document.querySelectorAll('img.brand')){
        el.alt=t('title')
        if(el.getAttribute('src')!==EVENT_CONFIG.logos[api.lang])el.src=EVENT_CONFIG.logos[api.lang]
      }
      try{if(window.frameElement)window.frameElement.title=t('title')}catch{}
    }
  }
  window.EventI18n={applyLocale(requested){
    let next=read(requested)
    if(next<0)try{next=read(window.parent.V7I18N?.current())}catch{}
    if(next<0||next===index)return
    index=next
    const url=new URL(location.href)
    url.searchParams.set('lang',api.lang)
    try{history.replaceState(history.state,'',url)}catch{}
    api.paint()
    window.dispatchEvent(new Event('shark:locale'))
  }}
  return api
})()
