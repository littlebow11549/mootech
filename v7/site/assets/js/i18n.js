/* v7 四語字典（data-i18n 方案 A）。示意資料沿用 v6 既有內容。 */
(function () {
  var S = {
    'brand.name': { zh: 'Bet100', en: 'Bet100', ko: 'Bet100', th: 'Bet100' },
    'nav.main': { zh: '主選單', en: 'Main menu', ko: '메인 메뉴', th: 'เมนูหลัก' },
    'nav.home': { zh: '首頁', en: 'Home', ko: '홈', th: 'หน้าแรก' },
    'nav.hot': { zh: '熱門遊戲', en: 'Hot Games', ko: '인기 게임', th: 'เกมยอดนิยม' },
    'nav.deposit': { zh: '儲值', en: 'Deposit', ko: '충전', th: 'เติมเงิน' },
    'nav.withdraw': { zh: '提款', en: 'Withdraw', ko: '출금', th: 'ถอนเงิน' },
    'nav.account': { zh: '會員中心', en: 'Account', ko: '회원 센터', th: 'ศูนย์สมาชิก' },
    'nav.menu': { zh: '選單', en: 'Menu', ko: '메뉴', th: 'เมนู' },
    'nav.openMenu': { zh: '開啟選單', en: 'Open menu', ko: '메뉴 열기', th: 'เปิดเมนู' },
    'nav.later': { zh: '下一輪開放', en: 'Opening next round', ko: '다음 단계 오픈', th: 'เปิดในรอบถัดไป' },
    'nav.laterShort': { zh: '即將開放', en: 'Soon', ko: '곧 오픈', th: 'เร็วๆ นี้' },

    'cat.all': { zh: '全部', en: 'All', ko: '전체', th: 'ทั้งหมด' },
    'cat.hot': { zh: '熱門', en: 'Hot', ko: '인기', th: 'ยอดนิยม' },
    'cat.slot': { zh: '老虎機', en: 'Slots', ko: '슬롯', th: 'สล็อต' },
    'cat.live': { zh: '真人娛樂', en: 'Live Casino', ko: '라이브 카지노', th: 'คาสิโนสด' },
    'cat.sport': { zh: '體育', en: 'Sports', ko: '스포츠', th: 'กีฬา' },
    'cat.fish': { zh: '捕魚達人', en: 'Fishing Master', ko: '낚시의 달인', th: 'เซียนยิงปลา' },
    'cat.mini': { zh: '小遊戲', en: 'Mini Games', ko: '미니 게임', th: 'มินิเกม' },
    'cat.promo': { zh: '優惠活動', en: 'Promotions', ko: '프로모션', th: 'โปรโมชั่น' },
    'cat.event': { zh: '活動', en: 'Events', ko: '이벤트', th: 'กิจกรรม' },

    'auth.login': { zh: '登入', en: 'Log in', ko: '로그인', th: 'เข้าสู่ระบบ' },
    'auth.register': { zh: '註冊', en: 'Sign up', ko: '회원가입', th: 'สมัครสมาชิก' },
    'auth.logout': { zh: '登出', en: 'Log out', ko: '로그아웃', th: 'ออกจากระบบ' },
    'auth.username': { zh: '帳號', en: 'Username', ko: '아이디', th: 'ชื่อผู้ใช้' },
    'auth.password': { zh: '密碼', en: 'Password', ko: '비밀번호', th: 'รหัสผ่าน' },
    'auth.cancel': { zh: '取消', en: 'Cancel', ko: '취소', th: 'ยกเลิก' },
    'auth.mockNote': { zh: '預覽站：輸入任意帳號與密碼即可登入，資料不會送到任何伺服器。', en: 'Preview site: any username and password will log you in. Nothing is sent to a server.', ko: '미리보기 사이트: 아무 아이디와 비밀번호로 로그인되며 서버로 전송되지 않습니다.', th: 'เว็บตัวอย่าง: ใช้ชื่อผู้ใช้และรหัสผ่านใดก็ได้ ข้อมูลจะไม่ถูกส่งไปยังเซิร์ฟเวอร์' },
    'auth.errUser': { zh: '請輸入帳號。', en: 'Enter your username.', ko: '아이디를 입력하세요.', th: 'กรุณากรอกชื่อผู้ใช้' },
    'auth.errPass': { zh: '請輸入密碼。', en: 'Enter your password.', ko: '비밀번호를 입력하세요.', th: 'กรุณากรอกรหัสผ่าน' },
    'auth.gateTitle': { zh: '登入後才能使用這一頁', en: 'Log in to use this page', ko: '로그인 후 이용할 수 있습니다', th: 'เข้าสู่ระบบเพื่อใช้หน้านี้' },
    'auth.gateBody': { zh: '儲值與會員資料只對已登入的會員顯示。', en: 'Deposits and member details are only shown to logged-in members.', ko: '충전과 회원 정보는 로그인한 회원에게만 표시됩니다.', th: 'การเติมเงินและข้อมูลสมาชิกจะแสดงเฉพาะสมาชิกที่เข้าสู่ระบบแล้ว' },

    'wallet.balance': { zh: '目前餘額', en: 'Current Balance', ko: '현재 잔액', th: 'ยอดเงินปัจจุบัน' },
    'ui.search': { zh: '搜尋遊戲', en: 'Search games', ko: '게임 검색', th: 'ค้นหาเกม' },
    'ui.lang': { zh: '語言', en: 'Language', ko: '언어', th: 'ภาษา' },
    'ui.skin': { zh: '換膚', en: 'Theme', ko: '테마', th: 'ธีม' },
    'skin.amber': { zh: '琥珀', en: 'Amber', ko: '앰버', th: 'อำพัน' },
    'skin.jade': { zh: '翡翠', en: 'Jade', ko: '비취', th: 'หยก' },
    'ui.skip': { zh: '跳到主要內容', en: 'Skip to content', ko: '본문으로 건너뛰기', th: 'ข้ามไปยังเนื้อหาหลัก' },
    'ui.close': { zh: '關閉', en: 'Close', ko: '닫기', th: 'ปิด' },
    'ui.pause': { zh: '暫停跑馬燈', en: 'Pause ticker', ko: '티커 일시정지', th: 'หยุดแถบข่าว' },
    'ui.resume': { zh: '繼續跑馬燈', en: 'Resume ticker', ko: '티커 재생', th: 'เล่นแถบข่าวต่อ' },
    'ui.viewAll': { zh: '查看全部', en: 'View all', ko: '전체 보기', th: 'ดูทั้งหมด' },
    'ui.play': { zh: '開始遊戲', en: 'Play', ko: '게임 시작', th: 'เริ่มเล่น' },
    'ui.fav': { zh: '加入收藏', en: 'Add to favourites', ko: '즐겨찾기 추가', th: 'เพิ่มในรายการโปรด' },
    'ui.unfav': { zh: '取消收藏', en: 'Remove from favourites', ko: '즐겨찾기 해제', th: 'นำออกจากรายการโปรด' },
    'ui.prev': { zh: '上一組', en: 'Previous', ko: '이전', th: 'ก่อนหน้า' },
    'ui.next': { zh: '下一組', en: 'Next', ko: '다음', th: 'ถัดไป' },

    'footer.rg': { zh: '博彩可能造成成癮，請理性遊玩。如需支援資訊，請前往責任博彩協助頁面。', en: 'Gambling can be addictive. Please play responsibly. For support, visit the responsible gaming help page.', ko: '도박은 중독될 수 있습니다. 책임감 있게 즐기세요. 지원 정보는 책임 있는 게임 도움말 페이지를 참고하세요.', th: 'การพนันอาจทำให้เสพติด โปรดเล่นอย่างมีสติ หากต้องการความช่วยเหลือ โปรดไปที่หน้าการพนันอย่างรับผิดชอบ' },
    'footer.copy': { zh: '© 2026 Bet100 版權所有。本站僅供介面展示，所有金額與紀錄皆為示意資料，不涉及任何實際投注行為。', en: '© 2026 Bet100. All rights reserved. This site is an interface preview; all amounts and records are sample data and no real betting takes place.', ko: '© 2026 Bet100. 모든 권리 보유. 이 사이트는 인터페이스 미리보기이며 모든 금액과 기록은 예시 데이터로, 실제 베팅은 이루어지지 않습니다.', th: '© 2026 Bet100 สงวนลิขสิทธิ์ เว็บไซต์นี้เป็นตัวอย่างอินเทอร์เฟซ ยอดเงินและบันทึกทั้งหมดเป็นข้อมูลตัวอย่าง ไม่มีการเดิมพันจริง' },
    'footer.hub': { zh: '回到 CMS 統一預覽', en: 'Back to CMS preview hub', ko: 'CMS 통합 미리보기로 돌아가기', th: 'กลับไปหน้ารวมตัวอย่าง CMS' },

    'home.payoutLabel': { zh: '近期最高派彩', en: 'Top recent payout', ko: '최근 최고 당첨금', th: 'ยอดจ่ายสูงสุดล่าสุด' },
    'home.heroTitle': { zh: '今晚的好運，寫在這張票上', en: "Tonight's luck is printed on this ticket", ko: '오늘 밤의 행운은 이 티켓에 적혀 있습니다', th: 'โชคของคืนนี้ พิมพ์อยู่บนตั๋วใบนี้' },
    'home.heroSub': { zh: '新會員首存加碼 50%，儲值後即可開始遊戲。', en: 'New members get a 50% first-deposit bonus. Start playing as soon as you deposit.', ko: '신규 회원 첫 충전 50% 보너스, 충전 후 바로 게임을 시작하세요.', th: 'สมาชิกใหม่รับโบนัสฝากครั้งแรก 50% เริ่มเล่นได้ทันทีหลังเติมเงิน' },
    'home.depositNow': { zh: '立即儲值', en: 'Deposit now', ko: '지금 충전', th: 'เติมเงินตอนนี้' },
    'home.browseHot': { zh: '看熱門遊戲', en: 'Browse hot games', ko: '인기 게임 보기', th: 'ดูเกมยอดนิยม' },
    'home.winners': { zh: '最新中獎', en: 'Latest wins', ko: '최근 당첨', th: 'ผู้ชนะล่าสุด' },
    'home.quick': { zh: '快速前往', en: 'Quick links', ko: '바로가기', th: 'ลิงก์ด่วน' },
    'home.rewards': { zh: '會員獎勵進度', en: 'Membership Rewards Progress', ko: '멤버십 리워드 진행률', th: 'ความคืบหน้ารางวัลสมาชิก' },
    'home.rewardsGuest': { zh: '登入查看你的會員獎勵進度', en: 'Log in to see your rewards progress', ko: '로그인하고 리워드 진행률을 확인하세요', th: 'เข้าสู่ระบบเพื่อดูความคืบหน้ารางวัล' },
    'home.rewardsGuestBody': { zh: '每次遊戲都會累積等級，升級即解鎖專屬彩金。', en: 'Every game counts toward your level. Level up to unlock exclusive bonuses.', ko: '모든 게임이 레벨에 누적되며, 레벨업 시 전용 보너스가 열립니다.', th: 'ทุกเกมนับรวมเป็นระดับ เลื่อนระดับเพื่อปลดล็อกโบนัสพิเศษ' },
    'home.offerTitle': { zh: '最新優惠', en: 'Latest offers', ko: '최신 혜택', th: 'ข้อเสนอล่าสุด' },
    'home.offerBody': { zh: '週三存款贈10%・週末返水5%', en: 'Wednesday Deposit Bonus 10% · Weekend Rebate 5%', ko: '수요일 충전 보너스 10% · 주말 캐시백 5%', th: 'โบนัสฝากวันพุธ 10% · เงินคืนวันหยุดสุดสัปดาห์ 5%' },
    'home.depositTitle': { zh: '首存加碼', en: 'First deposit bonus', ko: '첫 충전 보너스', th: 'โบนัสฝากครั้งแรก' },
    'home.depositBody': { zh: '最低 ₩ 10,000 起，四種方式即時入帳。', en: 'From ₩ 10,000, four methods, credited instantly.', ko: '최소 ₩ 10,000부터, 네 가지 방법으로 즉시 입금.', th: 'ขั้นต่ำ ₩ 10,000 สี่ช่องทาง เข้าบัญชีทันที' },
    'home.hotTitle': { zh: '本週熱門', en: 'Hot this week', ko: '이번 주 인기', th: 'ยอดนิยมสัปดาห์นี้' },
    'home.topWins': { zh: '高額派彩榜', en: 'Top wins', ko: '고액 당첨', th: 'รางวัลใหญ่' },
    'home.providers': { zh: '合作廠商', en: 'Providers', ko: '제휴사', th: 'ผู้ให้บริการ' },
    'col.game': { zh: '遊戲', en: 'Game', ko: '게임', th: 'เกม' },
    'col.player': { zh: '玩家', en: 'Player', ko: '플레이어', th: 'ผู้เล่น' },
    'col.amount': { zh: '派彩金額', en: 'Payout', ko: '당첨금', th: 'ยอดจ่าย' },

    'hot.kicker': { zh: '現正流行', en: 'Trending now', ko: '지금 인기', th: 'กำลังมาแรง' },
    'hot.sub': { zh: '全站玩家最愛，精選高回饋原創與授權電子遊戲。', en: 'Player favourites across the site: high-return originals and licensed slots.', ko: '전체 플레이어가 사랑하는 고환원 오리지널 및 라이선스 게임.', th: 'เกมโปรดของผู้เล่นทั้งเว็บ คัดสรรเกมต้นฉบับและเกมลิขสิทธิ์ที่ให้ผลตอบแทนสูง' },
    'hot.count': { zh: '共 {n} 款', en: '{n} games', ko: '{n}개 게임', th: '{n} เกม' },
    'hot.emptyTitle': { zh: '找不到符合「{q}」的遊戲', en: 'No games match “{q}”', ko: '“{q}”에 맞는 게임이 없습니다', th: 'ไม่พบเกมที่ตรงกับ “{q}”' },
    'hot.emptyBody': { zh: '換個關鍵字，或切回「全部」看所有遊戲。', en: 'Try another keyword, or switch back to All.', ko: '다른 검색어를 입력하거나 전체로 돌아가세요.', th: 'ลองใช้คำค้นอื่น หรือกลับไปที่ “ทั้งหมด”' },
    'hot.clear': { zh: '清除搜尋', en: 'Clear search', ko: '검색 지우기', th: 'ล้างการค้นหา' },
    'hot.favOnly': { zh: '只看收藏', en: 'Favourites only', ko: '즐겨찾기만', th: 'เฉพาะรายการโปรด' },
    'hot.favEmpty': { zh: '還沒有收藏的遊戲', en: 'No favourites yet', ko: '즐겨찾기한 게임이 없습니다', th: 'ยังไม่มีเกมโปรด' },
    'hot.favEmptyBody': { zh: '在遊戲票券右上角按星號，就會出現在這裡。', en: 'Tap the star on any game ticket and it will show up here.', ko: '게임 티켓 오른쪽 위의 별을 누르면 여기에 표시됩니다.', th: 'แตะดาวที่มุมขวาบนของตั๋วเกม แล้วเกมจะแสดงที่นี่' },
    'hot.mockPlay': { zh: '預覽站不會開啟真實遊戲。', en: 'The preview site does not launch real games.', ko: '미리보기 사이트에서는 실제 게임이 실행되지 않습니다.', th: 'เว็บตัวอย่างจะไม่เปิดเกมจริง' },

    'dep.title': { zh: '儲值', en: 'Deposit', ko: '충전', th: 'เติมเงิน' },
    'dep.step1': { zh: '選擇方式', en: 'Choose a method', ko: '방법 선택', th: 'เลือกช่องทาง' },
    'dep.step2': { zh: '輸入金額', en: 'Enter amount', ko: '금액 입력', th: 'ใส่จำนวนเงิน' },
    'dep.step3': { zh: '選擇優惠', en: 'Choose an offer', ko: '혜택 선택', th: 'เลือกโปรโมชั่น' },
    'dep.channel': { zh: '通道', en: 'Channel', ko: '채널', th: 'ช่องทาง' },
    'dep.bank': { zh: '銀行卡', en: 'Bank card', ko: '은행 카드', th: 'บัตรธนาคาร' },
    'dep.amount': { zh: '儲值金額', en: 'Deposit Amount', ko: '충전 금액', th: 'จำนวนเติมเงิน' },
    'dep.limits': { zh: '最低金額：₩ 10,000；最高金額：₩ 9,000,000', en: 'Minimum: ₩ 10,000; Maximum: ₩ 9,000,000', ko: '최소 금액: ₩ 10,000; 최대 금액: ₩ 9,000,000', th: 'ขั้นต่ำ: ₩ 10,000; สูงสุด: ₩ 9,000,000' },
    'dep.errEmpty': { zh: '請輸入儲值金額。', en: 'Enter a deposit amount.', ko: '충전 금액을 입력하세요.', th: 'กรุณาใส่จำนวนเงินที่จะเติม' },
    'dep.errRange': { zh: '金額需介於 ₩ 10,000 與 ₩ 9,000,000 之間。', en: 'The amount must be between ₩ 10,000 and ₩ 9,000,000.', ko: '금액은 ₩ 10,000 ~ ₩ 9,000,000 사이여야 합니다.', th: 'จำนวนเงินต้องอยู่ระหว่าง ₩ 10,000 ถึง ₩ 9,000,000' },
    'dep.offerFirst': { zh: '新會員首存加碼 50%（不適用於 Evolution Gaming、Pragmatic Play 真人遊戲）', en: 'New member first deposit bonus 50% (not valid for Evolution Gaming or Pragmatic Play live games)', ko: '신규 회원 첫 충전 50% 보너스 (Evolution Gaming, Pragmatic Play 라이브 게임 제외)', th: 'โบนัสฝากครั้งแรกสมาชิกใหม่ 50% (ไม่รวมเกมสด Evolution Gaming และ Pragmatic Play)' },
    'dep.offerNone': { zh: '不使用優惠', en: 'No offer', ko: '혜택 사용 안 함', th: 'ไม่ใช้โปรโมชั่น' },
    'dep.submit': { zh: '確認儲值', en: 'Confirm deposit', ko: '충전 확인', th: 'ยืนยันการเติมเงิน' },
    'dep.stub': { zh: '存根', en: 'Stub', ko: '부본', th: 'ต้นขั้ว' },
    'dep.receipt': { zh: '收據', en: 'Receipt', ko: '영수증', th: 'ใบเสร็จ' },
    'dep.reviewTitle': { zh: '確認這張儲值單', en: 'Review this deposit', ko: '충전 내역 확인', th: 'ตรวจสอบรายการเติมเงิน' },
    'dep.method': { zh: '方式', en: 'Method', ko: '방법', th: 'วิธีการ' },
    'dep.offer': { zh: '優惠', en: 'Offer', ko: '혜택', th: 'โปรโมชั่น' },
    'dep.back': { zh: '返回修改', en: 'Go back and edit', ko: '돌아가서 수정', th: 'กลับไปแก้ไข' },
    'dep.send': { zh: '送出儲值', en: 'Submit deposit', ko: '충전 신청', th: 'ส่งรายการเติมเงิน' },
    'dep.sending': { zh: '送出中…', en: 'Submitting…', ko: '신청 중…', th: 'กำลังส่ง…' },
    'dep.doneTitle': { zh: '儲值單已送出', en: 'Deposit submitted', ko: '충전 신청 완료', th: 'ส่งรายการเติมเงินแล้ว' },
    'dep.doneBody': { zh: '預覽站不會真的扣款或入帳；正式站會在這裡顯示處理狀態。', en: 'The preview site does not charge or credit anything; the live site shows the processing status here.', ko: '미리보기 사이트에서는 실제 결제나 입금이 이루어지지 않으며, 실제 사이트에서는 처리 상태가 여기에 표시됩니다.', th: 'เว็บตัวอย่างไม่มีการตัดเงินหรือเติมเงินจริง เว็บจริงจะแสดงสถานะการดำเนินการที่นี่' },
    'dep.again': { zh: '再儲值一筆', en: 'Make another deposit', ko: '한 번 더 충전', th: 'เติมเงินอีกครั้ง' },

    'acct.vip': { zh: 'VIP1', en: 'VIP1', ko: 'VIP1', th: 'VIP1' },
    'acct.joined': { zh: '加入時間', en: 'Joined', ko: '가입일', th: 'วันที่สมัคร' },
    'acct.joinDateValue': { zh: '2025 年 8 月', en: 'August 2025', ko: '2025년 8월', th: 'สิงหาคม 2025' },
    'acct.turnover': { zh: '剩餘打碼量', en: 'Remaining turnover', ko: '남은 유효 베팅액', th: 'ยอดหมุนคงเหลือ' },
    'acct.progressMeta': { zh: '第 27 天，03:26', en: 'Day 27, 03:26', ko: '27일차, 03:26', th: 'วันที่ 27, 03:26' },
    'acct.current': { zh: '目前', en: 'Current', ko: '현재', th: 'ปัจจุบัน' },
    'acct.unranked': { zh: '未排名', en: 'Unranked', ko: '순위 없음', th: 'ยังไม่จัดอันดับ' },
    'acct.nextLevel': { zh: '下一級', en: 'Next level', ko: '다음 레벨', th: 'ระดับถัดไป' },
    'acct.bronze': { zh: '銅級', en: 'Bronze', ko: '브론즈', th: 'ทองแดง' },
    'acct.progressAria': { zh: '等級進度 62%', en: 'Level progress 62%', ko: '레벨 진행도 62%', th: 'ความคืบหน้าระดับ 62%' },
    'acct.bankAccount': { zh: '銀行帳戶', en: 'Bank account', ko: '은행 계좌', th: 'บัญชีธนาคาร' },
    'acct.kookmin': { zh: '國民銀行', en: 'Kookmin Bank', ko: '국민은행', th: 'ธนาคารคุกมิน' },
    'acct.shortcuts': { zh: '快速捷徑', en: 'Shortcuts', ko: '바로가기', th: 'ทางลัด' },
    'acct.bets': { zh: '投注紀錄', en: 'Betting records', ko: '베팅 기록', th: 'ประวัติการเดิมพัน' },
    'acct.deposits': { zh: '儲值紀錄', en: 'Deposit records', ko: '충전 기록', th: 'ประวัติการเติมเงิน' },
    'acct.security': { zh: '安全中心', en: 'Security center', ko: '보안 센터', th: 'ศูนย์ความปลอดภัย' },
    'acct.recent': { zh: '最近交易', en: 'Recent transactions', ko: '최근 거래', th: 'ธุรกรรมล่าสุด' },
    'acct.withdrawReq': { zh: '申請提款', en: 'Request withdrawal', ko: '출금 신청', th: 'ขอถอนเงิน' },
    'tx.deposit': { zh: '儲值', en: 'Deposit', ko: '충전', th: 'เติมเงิน' },
    'tx.payout': { zh: '派彩', en: 'Payout', ko: '지급', th: 'จ่ายเงิน' },
    'tx.bonus': { zh: '彩金', en: 'Bonus', ko: '보너스', th: 'โบนัส' },
    'tx.withdrawal': { zh: '提款', en: 'Withdrawal', ko: '출금', th: 'ถอนเงิน' },
    'tx.bet': { zh: '投注', en: 'Bet', ko: '베팅', th: 'เดิมพัน' },
    'st.done': { zh: '已完成', en: 'Completed', ko: '완료됨', th: 'เสร็จสมบูรณ์' },
    'st.processing': { zh: '處理中', en: 'Processing', ko: '처리 중', th: 'กำลังดำเนินการ' },
    'remark.firstDepositBonus50': { zh: '首存加碼 50%', en: 'First Deposit Bonus 50%', ko: '첫 충전 보너스 50%', th: 'โบนัสฝากครั้งแรก 50%' }
  };

  var LOCALES = ['zh', 'en', 'ko', 'th'];
  var HTML_LANG = { zh: 'zh-Hant', en: 'en', ko: 'ko', th: 'th' };
  var KEY = 'v7.locale';
  var mem = null;

  function current() {
    var v = mem;
    if (!v) { try { v = localStorage.getItem(KEY); } catch (e) { v = null; } }
    return LOCALES.indexOf(v) >= 0 ? v : 'zh';
  }
  function t(key, vars) {
    var row = S[key];
    var s = row ? (row[current()] || row.zh) : key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(vars[k]); });
    return s;
  }
  function apply(root) {
    root = root || document;
    document.documentElement.lang = HTML_LANG[current()];
    var title = document.querySelector('title[data-i18n-title]');
    if (title) document.title = t(title.getAttribute('data-i18n-title')) + '｜' + t('brand.name');
    root.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    root.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) { el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder'))); });
    root.querySelectorAll('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))); });
  }
  function set(loc) {
    if (LOCALES.indexOf(loc) < 0) return;
    mem = loc;
    try { localStorage.setItem(KEY, loc); } catch (e) { /* 私密模式等情況寫不進去時，只影響本頁 */ }
    apply();
    document.dispatchEvent(new CustomEvent('v7:locale'));
  }
  window.V7I18N = { t: t, apply: apply, set: set, current: current, locales: LOCALES };
})();
