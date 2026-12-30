/* v2 獨立手機版 i18n：data-i18n 屬性宣告式作法（比照 v1.5/v3/v4/v5/v6，
   不沿用 v2/site 那套「精確字串比對換字」——那套屬性覆蓋容易漏、複合
   文字節點容易斷，稽核成本高，詳見 .claude/skills/cms-scaffold）。

   語言狀態跟桌機版共用同一把 localStorage key(win100-locale)，同源
   自動同步。翻譯「內容」是獨立的一份字典（STRINGS）：nav/auth/skin 這類
   跟桌機版概念重疊的詞，ko/th 譯文直接對齊 v2/site/assets/js/data.js
   的 I18N 表（同一批詞彙，不要各講各話）；tabbar/promo/page.* 這些是
   手機版獨有的新畫面（截圖參考的 Lucky Star 版型桌機版沒有），沒有
   既有譯文可搬，自己翻。 */
(function () {
  'use strict';
  var LOCALE_KEY = 'win100-locale';
  var DEFAULT_LOCALE = 'en';

  var STRINGS = {
    'banner.0.title': { zh: '全站累積獎池', en: 'Site-wide jackpot', ko: '전체 누적 잭팟', th: 'แจ็กพอตสะสมทั้งเว็บ' },
    'banner.0.cta': { zh: '立即遊戲', en: 'Play now', ko: '지금 플레이', th: 'เล่นเลย' },
    'banner.1.title': { zh: '聖誕星願：每天 3 次免費許願', en: 'Christmas Star: 3 free wishes every day', ko: '크리스마스 스타: 매일 무료 소원 3회', th: 'คริสต์มาส\u00A0ส\u2060ตาร์: อธิษฐานฟรีวันละ 3 ครั้ง' },
    'banner.1.sub': { zh: '集滿星光開出 EPIC 以上的隱藏獎品。', en: 'Collect starlight to unlock hidden prizes of EPIC and above.', ko: '별빛을 모아 EPIC 이상의 숨은 상품을 여세요.', th: 'สะสมแสงดาวเพื่อเปิดรางวัลลับระดับ EPIC ขึ้นไป' },
    'banner.1.cta': { zh: '參加活動', en: 'Join event', ko: '이벤트 참여', th: 'เข้าร่วมกิจกรรม' },
    'banner.2.title': { zh: '每週加碼優惠', en: 'Weekly bonus offers', ko: '주간 보너스 혜택', th: 'โบนัส\u200Bประจำสัปดาห์' },
    'banner.2.sub': { zh: '儲值紅利、返水與免費旋轉', en: 'Deposit bonuses, cashback and free spins', ko: '충전 보너스, 캐시백, 무료 스핀', th: 'โบนัสเติมเงิน เงินคืน และฟรีสปิน' },
    'banner.2.cta': { zh: '查看獎勵', en: 'View Bonuses', ko: '보너스 보기', th: 'ดูโบนัส' },
    'banner.3.title': { zh: '點數商城：加購抽獎', en: 'Points Mall: extra draws', ko: '포인트 몰: 추가 뽑기', th: 'ร้านแต้ม: ซื้อสิทธิ์สุ่มเพิ่ม' },
    'banner.3.sub': { zh: '用點數換抽獎次數，加購越多送越多', en: 'Trade points for draws. The more you buy, the more you get.', ko: '포인트로 뽑기 횟수를 교환하세요. 많이 살수록 더 드려요.', th: 'แลกแต้มเป็นสิทธิ์จับรางวัล ซื้อมากยิ่งได้มาก' },
    'banner.3.cta': { zh: '進入商城', en: 'Go to mall', ko: '몰 입장', th: 'เข้าร้านค้า' },
    'nav.home': { zh: '首頁', en: 'Home', ko: '홈', th: 'หน้าแรก' },
    'nav.sport': { zh: '體育', en: 'Sports', ko: '스포츠', th: 'กีฬา' },
    'nav.casino': { zh: '娛樂城', en: 'Casino', ko: '카지노', th: 'คาสิโน' },
    'nav.live': { zh: '真人視訊', en: 'Live games', ko: '라이브 카지노', th: 'คาสิโนสด' },
    'catnav.hotGames': { zh: '熱門遊戲', en: 'Hot Games', ko: '인기 게임', th: 'เกมยอดนิยม' },
    'catnav.sports': { zh: '體育', en: 'Sports', ko: '스포츠', th: 'กีฬา' },
    'catnav.live': { zh: '真人娛樂', en: 'Live', ko: '카지노', th: 'ไลฟ์' },
    'catnav.slots': { zh: '老虎機', en: 'Slots', ko: '슬롯', th: 'สล็อต' },
    'catnav.fish': { zh: '捕魚', en: 'Fish', ko: '낚시 게임', th: 'เกมยิงปลา' },
    'catnav.miniGames': { zh: '迷你遊戲', en: 'Mini Games', ko: '미니게임', th: 'เกมมินิเกม' },
    'nav.mainNav': { zh: '主導覽', en: 'Main navigation', ko: '메인 내비게이션', th: 'เมนูหลัก' },
    'game.placeholder': { zh: '遊戲名稱', en: 'Game Name', ko: '게임명', th: 'ชื่อเกม' },

    'auth.login': { zh: '登入', en: 'Login', ko: '로그인', th: 'เข้าสู่ระบบ' },
    'auth.register': { zh: '註冊', en: 'Registration', ko: '회원가입', th: 'สมัครสมาชิก' },
    'auth.signInTab': { zh: '登入', en: 'Sign in', ko: '로그인', th: 'เข้าสู่ระบบ' },
    'auth.registerTab': { zh: '註冊', en: 'Register', ko: '회원가입', th: 'สมัครสมาชิก' },
    'auth.usernamePh': { zh: '請輸入帳號', en: 'Enter your username', ko: '아이디를 입력하세요', th: 'กรอกชื่อผู้ใช้ของคุณ' },
    'auth.password': { zh: '密碼', en: 'Password', ko: '비밀번호', th: 'รหัสผ่าน' },
    'auth.passwordPh': { zh: '請輸入密碼', en: 'Enter your password', ko: '비밀번호를 입력하세요', th: 'กรอกรหัสผ่านของคุณ' },
    'auth.confirmPassword': { zh: '確認密碼', en: 'Confirm Password', ko: '비밀번호 확인', th: 'ยืนยันรหัสผ่าน' },
    'auth.confirmPasswordPh': { zh: '請再輸入一次密碼', en: 'Confirm your password', ko: '비밀번호를 다시 입력하세요', th: 'กรอกรหัสผ่านอีกครั้ง' },
    'auth.email': { zh: '電子郵件', en: 'Email', ko: '이메일', th: 'อีเมล' },
    'auth.emailPh': { zh: '請輸入電子郵件', en: 'Enter your email', ko: '이메일을 입력하세요', th: 'กรอกอีเมลของคุณ' },
    'auth.realNamePh': { zh: '請輸入真實姓名', en: 'Enter your real name', ko: '실명을 입력하세요', th: 'กรอกชื่อจริงของคุณ' },
    'auth.mobilePh': { zh: '請輸入手機號碼', en: 'Enter your mobile number', ko: '휴대폰 번호를 입력하세요', th: 'กรอกหมายเลขโทรศัพท์ของคุณ' },
    'auth.noAccount': { zh: '還沒有帳號？', en: "Don't have an account?", ko: '계정이 없으신가요?', th: 'ยังไม่มีบัญชี?' },
    'auth.haveAccount': { zh: '已經有帳號？', en: 'Already have an account?', ko: '이미 계정이 있으신가요?', th: 'มีบัญชีอยู่แล้ว?' },
    'auth.rememberMe': { zh: '記住我', en: 'Remember me', ko: '로그인 정보 저장', th: 'จดจำฉัน' },
    'auth.forgotLink': { zh: '忘記密碼?', en: 'Forgot Password?', ko: '비밀번호를 잊으셨나요?', th: 'ลืมรหัสผ่าน?' },
    'auth.forgotTitle': { zh: '忘記密碼', en: 'Forgot Password', ko: '비밀번호 찾기', th: 'ลืมรหัสผ่าน' },
    'auth.sendReset': { zh: '寄送重設連結', en: 'Send Reset Link', ko: '재설정 링크 전송', th: 'ส่งลิงก์รีเซ็ต' },
    'auth.rememberPassword': { zh: '想起密碼了？', en: 'Remember your password?', ko: '비밀번호가 기억나셨나요?', th: 'จำรหัสผ่านได้แล้ว?' },
    'auth.backToLogin': { zh: '回到登入', en: 'Back to Login', ko: '로그인으로 돌아가기', th: 'กลับไปหน้าเข้าสู่ระบบ' },
    'auth.resetSentTitle': { zh: '重設連結已寄出', en: 'Reset link sent', ko: '재설정 링크 전송 완료', th: 'ส่งลิงก์รีเซ็ตรหัสผ่านแล้ว' },
    'auth.resetSentDesc': { zh: '若帳號存在,密碼重設說明已寄到你的信箱。', en: 'If the account exists, password reset instructions have been sent to your email.', ko: '해당 계정이 존재할 경우, 비밀번호 재설정 안내가 이메일로 발송되었습니다.', th: 'หากมีบัญชีนี้อยู่ในระบบ คำแนะนำในการรีเซ็ตรหัสผ่านจะถูกส่งไปยังอีเมลของคุณ' },
    'auth.showPassword': { zh: '顯示密碼', en: 'Show password', ko: '비밀번호 표시', th: 'แสดงรหัสผ่าน' },
    'rec.status': { zh: '狀態', en: 'Status', ko: '상태', th: 'สถานะ' },
    'rec.statusAll': { zh: '全部', en: 'All', ko: '전체', th: 'ทั้งหมด' },
    'rec.statusPending': { zh: '處理中', en: 'Pending', ko: '대기중', th: 'รอดำเนินการ' },
    'rec.statusApproved': { zh: '已通過', en: 'Approved', ko: '승인됨', th: 'อนุมัติแล้ว' },
    'rec.statusRejected': { zh: '已拒絕', en: 'Rejected', ko: '거절됨', th: 'ถูกปฏิเสธ' },
    'rec.confirm': { zh: '確認', en: 'Confirm', ko: '확인', th: 'ยืนยัน' },
    'rec.chooseDate': { zh: '選擇日期', en: 'Choose Date', ko: '날짜 선택', th: 'เลือกวันที่' },
    'drawer.myAccount': { zh: '我的帳戶', en: 'My Account', ko: '내 계정', th: 'บัญชีของฉัน' },
    'home.showAll': { zh: '查看全部', en: 'Show all', ko: '전체보기', th: 'แสดงทั้งหมด' },
    'search.game': { zh: '搜尋遊戲', en: 'Search Game', ko: '게임 검색', th: 'ค้นหาเกม' },
    'search.action': { zh: '搜尋', en: 'Search', ko: '검색', th: 'ค้นหา' },
    'search.noResults': { zh: '找不到符合的遊戲', en: 'No matching games found', ko: '일치하는 게임이 없습니다', th: 'ไม่พบเกมที่ตรงกัน' },
    'search.recent': { zh: '最近搜尋', en: 'Recent searches', ko: '최근 검색', th: 'การค้นหาล่าสุด' },
    'search.clearAll': { zh: '清除全部', en: 'Clear all', ko: '전체 삭제', th: 'ล้างทั้งหมด' },
    'search.noRecent': { zh: '尚無最近搜尋紀錄', en: 'No recent searches', ko: '최근 검색 기록이 없습니다', th: 'ยังไม่มีประวัติการค้นหา' },
    'search.remove': { zh: '移除', en: 'Remove', ko: '삭제', th: 'ลบ' },
    'auth.logout': { zh: '登出', en: 'Logout', ko: '로그아웃', th: 'ออกจากระบบ' },
    'auth.err.username': { zh: '帳號需為 3-16 個字元', en: 'Username must be 3-16 characters.', ko: '아이디는 3~16자로 입력하세요.', th: 'ชื่อผู้ใช้ต้องมี 3-16 ตัวอักษร' },
    'auth.err.password': { zh: '密碼需為 5-16 個字元', en: 'Length must be 5-16 characters.', ko: '비밀번호는 5~16자여야 합니다.', th: 'รหัสผ่านต้องมี 5-16 ตัวอักษร' },
    'auth.err.confirm': { zh: '兩次密碼輸入不一致', en: 'The two passwords do not match.', ko: '비밀번호가 일치하지 않습니다.', th: 'รหัสผ่านทั้งสองไม่ตรงกัน' },
    'auth.err.email': { zh: '請輸入有效的電子郵件', en: 'Please enter a valid email address.', ko: '유효한 이메일을 입력하세요.', th: 'กรุณากรอกอีเมลที่ถูกต้อง' },
    'auth.err.realname': { zh: '請輸入真實姓名', en: 'Please enter your real name.', ko: '실명을 입력하세요.', th: 'กรุณากรอกชื่อจริง' },
    'auth.err.mobile': { zh: '請輸入有效的手機號碼', en: 'Please enter a valid mobile number.', ko: '유효한 휴대폰 번호를 입력하세요.', th: 'กรุณากรอกหมายเลขโทรศัพท์ที่ถูกต้อง' },

    'skin.label': { zh: '外觀', en: 'Skin', ko: '스킨', th: 'ธีม' },

    'tabbar.home': { zh: '首頁', en: 'Home', ko: '홈', th: 'หน้าแรก' },
    'tabbar.freeMoney': { zh: '免費金', en: 'Free Money', ko: '무료 캐시', th: 'เงินฟรี' },
    'tabbar.casino': { zh: '娛樂城', en: 'Casino', ko: '카지노', th: 'คาสิโน' },
    'tabbar.live': { zh: '真人視訊', en: 'Live games', ko: '라이브 카지노', th: 'คาสิโนสด' },
    'tabbar.member': { zh: '會員', en: 'Member', ko: '회원', th: 'สมาชิก' },
    'tabbar.menu': { zh: '選單', en: 'Menu', ko: '메뉴', th: 'เมนู' },

    'action.loadMore': { zh: '載入更多', en: 'Load More', ko: '더보기', th: 'โหลดเพิ่มเติม' },
    'home.depositSub': { zh: '快速儲值', en: 'Quick deposit', ko: '빠른 입금', th: 'ฝากเงินรวดเร็ว' },
    'home.withdrawSub': { zh: '快速出款', en: 'Fast withdrawals', ko: '빠른 출금', th: 'ถอนเงินรวดเร็ว' },
    'promo.freeMoneyTitle': { zh: '免費現金', en: 'Free money', ko: '무료 캐시', th: 'เงินสดฟรี' },
    'promo.freeMoneySub': { zh: '免費彩金！', en: 'Free cash!', ko: '무료 보너스!', th: 'โบนัสฟรี!' },
    'promo.bonusTitle': { zh: '優惠活動', en: 'Promotions', ko: '프로모션', th: 'โปรโมชัน' },
    'promo.bonusSub': { zh: '與獎金', en: 'and bonuses', ko: '및 보너스', th: 'และโบนัส' },
    'promo.viewDetails': { zh: '查看詳情', en: 'View Details', ko: '자세히 보기', th: 'ดูรายละเอียด' },

    'section.bestGames': { zh: '精選遊戲', en: 'Best games', ko: '베스트 게임', th: 'เกมยอดนิยม' },
    'section.casino': { zh: '娛樂城', en: 'Casino', ko: '카지노', th: 'คาสิโน' },
    'section.all': { zh: '全部', en: 'All', ko: '전체보기', th: 'ทั้งหมด' },

    'nav.favorites': { zh: '收藏', en: 'Favorites', ko: '즐겨찾기', th: 'รายการโปรด' },
    'favorites.empty': { zh: '尚無收藏的遊戲', en: 'No favorites yet', ko: '즐겨찾기한 게임이 없습니다', th: 'ยังไม่มีเกมที่ถูกใจ' },

    'page.hotGames': { zh: '熱門遊戲', en: 'Hot Games', ko: '인기 게임', th: 'เกมยอดนิยม' },
    'page.slots': { zh: '老虎機', en: 'Slots', ko: '슬롯', th: 'สล็อต' },
    'page.fish': { zh: '捕魚機', en: 'Fish', ko: '낚시 게임', th: 'เกมยิงปลา' },
    'page.miniGames': { zh: '小遊戲', en: 'Mini Games', ko: '미니게임', th: 'เกมมินิเกม' },
    'page.sport': { zh: '體育賽事', en: 'Sports', ko: '스포츠', th: 'กีฬา' },

    'page.accountOverview': { zh: '會員總覽', en: 'Account Overview', ko: '계정 개요', th: 'ภาพรวมบัญชี' },
    'page.deposit': { zh: '儲值', en: 'Deposit', ko: '입금', th: 'ฝากเงิน' },
    'page.withdrawal': { zh: '提款', en: 'Withdrawal', ko: '출금', th: 'ถอนเงิน' },
    'page.depositRecord': { zh: '儲值紀錄', en: 'Deposit Record', ko: '입금 내역', th: 'ประวัติการฝาก' },
    'page.withdrawalRecord': { zh: '提款紀錄', en: 'Withdrawal Record', ko: '출금 내역', th: 'ประวัติการถอน' },
    'page.withdrawalDetail': { zh: '提款明細', en: 'Withdrawal Detail', ko: '출금 상세', th: 'รายละเอียดการถอนเงิน' },
    'page.accountRecord': { zh: '帳戶紀錄', en: 'Account Record', ko: '계정 내역', th: 'ประวัติบัญชี' },
    'page.bettingRecord': { zh: '投注紀錄', en: 'Betting Record', ko: '베팅 내역', th: 'ประวัติการเดิมพัน' },
    'page.profitLoss': { zh: '損益報表', en: 'Profit And Loss', ko: '손익 보고서', th: 'รายงานกำไรขาดทุน' },
    'page.personalInfo': { zh: '個人資料', en: 'Personal Info', ko: '개인 정보', th: 'ข้อมูลส่วนตัว' },
    'checkin.totalDays': { zh: '總簽到天數', en: 'Total Check-in Days', ko: '총 출석 일수', th: 'จำนวนวันเช็คอินทั้งหมด' },
    'checkin.streak': { zh: '目前連續簽到天數', en: 'Current Streak', ko: '현재 연속 출석', th: 'เช็คอินต่อเนื่องปัจจุบัน' },
    'checkin.totalRewards': { zh: '總簽到獎勵', en: 'Total Check-in Rewards', ko: '총 출석 보상', th: 'รางวัลเช็คอินทั้งหมด' },
    'checkin.days': { zh: '{n} 天', en: '{n} days', ko: '{n}일', th: '{n} วัน' },
    'checkin.points': { zh: '{n} 積分', en: '{n} Points', ko: '{n} 포인트', th: '{n} คะแนน' },
    'checkin.prevMonth': { zh: '上個月', en: 'Previous month', ko: '이전 달', th: 'เดือนก่อนหน้า' },
    'checkin.nextMonth': { zh: '下個月', en: 'Next month', ko: '다음 달', th: 'เดือนถัดไป' },
    'checkin.stamp': { zh: '已簽到', en: 'Done', ko: '완료', th: 'สำเร็จ' },
    'checkin.stampLabel': { zh: '已完成簽到', en: 'Completed Attendance', ko: '출석 완료', th: 'เช็คอินสำเร็จ' },
    'checkin.rule': { zh: '若漏簽一天，連續簽到天數將重置，下一次完成簽到時重新從 Day 1 開始。', en: 'Missing a day resets your streak — your next check-in starts again from Day 1.', ko: '하루라도 출석하지 않으면 연속 출석이 초기화되며, 다음 출석은 Day 1부터 다시 시작됩니다.', th: 'หากขาดเช็คอินหนึ่งวัน จำนวนวันต่อเนื่องจะถูกรีเซ็ต และการเช็คอินครั้งถัดไปจะเริ่มนับใหม่จาก Day 1' },
    'checkin.records': { zh: '簽到紀錄', en: 'Check-in Records', ko: '출석 기록', th: 'ประวัติการเช็คอิน' },
    'checkin.colDate': { zh: '日期', en: 'Date', ko: '날짜', th: 'วันที่' },
    'checkin.colLevel': { zh: '會員等級', en: 'Member Level', ko: '회원 등급', th: 'ระดับสมาชิก' },
    'checkin.colReward': { zh: '獎勵項目', en: 'Reward', ko: '보상', th: 'รางวัล' },
    'checkin.colRemark': { zh: '備註', en: 'Remark', ko: '비고', th: 'หมายเหตุ' },
    'checkin.noRecords': { zh: '本月尚無簽到紀錄。', en: 'No check-in records this month.', ko: '이번 달 출석 기록이 없습니다.', th: 'ยังไม่มีประวัติการเช็คอินในเดือนนี้' },
    'checkin.remarkStreak': { zh: '連續簽到第 {n} 天', en: 'Streak Day {n}', ko: '연속 출석 {n}일차', th: 'เช็คอินต่อเนื่องวันที่ {n}' },
    'checkin.remarkReset': { zh: '漏簽後重新計算 · Day 1', en: 'Streak reset after a missed day · Day 1', ko: '출석 누락으로 초기화 · Day 1', th: 'รีเซ็ตหลังขาดเช็คอิน · Day 1' },
    'checkin.remarkBonus': { zh: '連續 7 天加碼獎勵', en: '7-day streak bonus', ko: '7일 연속 보너스', th: 'โบนัสต่อเนื่อง 7 วัน' },
    'checkin.tierUnranked': { zh: '未排名', en: 'Unranked', ko: '순위 없음', th: 'ยังไม่จัดอันดับ' },
    'referral.settings': { zh: '推薦碼設定', en: 'Referral Code Settings', ko: '추천 코드 설정', th: 'ตั้งค่ารหัสแนะนำ' },
    'referral.code': { zh: '推薦碼', en: 'Referral Code', ko: '추천 코드', th: 'รหัสแนะนำ' },
    'referral.link': { zh: '推薦連結', en: 'Referral Link', ko: '추천 링크', th: 'ลิงก์แนะนำ' },
    'referral.save': { zh: '儲存', en: 'Save', ko: '저장', th: 'บันทึก' },
    'referral.saved': { zh: '已儲存', en: 'Saved', ko: '저장됨', th: 'บันทึกแล้ว' },
    'referral.copy': { zh: '複製', en: 'Copy', ko: '복사', th: 'คัดลอก' },
    'referral.copied': { zh: '已複製', en: 'Copied', ko: '복사됨', th: 'คัดลอกแล้ว' },
    'referral.codeRule': { zh: '推薦碼需為 4–12 位英文或數字。', en: 'Referral code must be 4–12 letters or numbers.', ko: '추천 코드는 영문 또는 숫자 4–12자여야 합니다.', th: 'รหัสแนะนำต้องเป็นตัวอักษรภาษาอังกฤษหรือตัวเลข 4–12 ตัว' },
    'referral.friends': { zh: '推薦好友列表', en: 'Referred Friends', ko: '추천 친구 목록', th: 'รายชื่อเพื่อนที่แนะนำ' },
    'referral.colReg': { zh: '註冊日期', en: 'Registration Date', ko: '가입일', th: 'วันที่สมัคร' },
    'referral.colAccount': { zh: '好友帳號', en: 'Friend Account', ko: '친구 계정', th: 'บัญชีเพื่อน' },
    'referral.colLogin': { zh: '最後登入日期', en: 'Last Login Date', ko: '최근 로그인일', th: 'วันที่เข้าสู่ระบบล่าสุด' },
    'referral.colStatus': { zh: '狀態', en: 'Status', ko: '상태', th: 'สถานะ' },
    'referral.colReward': { zh: '推薦獎勵', en: 'Referral Reward', ko: '추천 보상', th: 'รางวัลการแนะนำ' },
    'referral.statusDone': { zh: '完成推薦', en: 'Completed', ko: '추천 완료', th: 'แนะนำสำเร็จ' },
    'referral.statusPending': { zh: '尚未完成', en: 'Not completed', ko: '미완료', th: 'ยังไม่สำเร็จ' },
    'nav.Event': { zh: '活動', en: 'Event', ko: '이벤트', th: 'กิจกรรม' },
    'nav.Mall': { zh: '商城', en: 'Mall', ko: '상점', th: 'ร้านค้า' },
    'mall.nav': { zh: '商城', en: 'Mall', ko: '상점', th: 'ร้านค้า' },
    'mall.subtitle': { zh: '購買抽獎次數，開啟你的幸運抽獎。單次購買數量越多，額外獎勵越豐厚。', en: 'Buy draws and start your lucky draw. The more you buy at once, the richer the extra rewards.', ko: '뽑기 횟수를 구매하고 행운의 뽑기를 시작하세요. 한 번에 많이 구매할수록 추가 보상이 커집니다.', th: 'ซื้อสิทธิ์ลุ้นรางวัลแล้วเริ่มลุ้นรางวัล ยิ่งซื้อครั้งละมาก ยิ่งได้รางวัลพิเศษมากขึ้น' },
    'mall.remainingDraws': { zh: '剩餘抽獎次數', en: 'Remaining Draws', ko: '남은 뽑기 횟수', th: 'จำนวนลุ้นที่เหลือ' },
    'mall.bonusBalance': { zh: '紅利餘額', en: 'Bonus Balance', ko: '보너스 잔액', th: 'ยอดโบนัส' },
    'mall.myRewards': { zh: '我的獎勵', en: 'My Rewards', ko: '내 보상', th: 'รางวัลของฉัน' },
    'mall.viewRecords': { zh: '查看紀錄與報表', en: 'View records and reports', ko: '기록 및 리포트 보기', th: 'ดูบันทึกและรายงาน' },
    'mall.recordsLabel': { zh: '查看紀錄', en: 'View Records', ko: '기록 보기', th: 'ดูบันทึก' },
    'mall.viewDrawRecords': { zh: '查看抽獎紀錄', en: 'View draw records', ko: '추첨 기록 보기', th: 'ดูบันทึกการจับรางวัล' },
    'mall.prizeList': { zh: '獎項清單', en: 'Prize List', ko: '상품 목록', th: 'รายการรางวัล' },
    'mall.prizeEmpty': { zh: '目前沒有獎項', en: 'No prizes available', ko: '현재 상품이 없습니다', th: 'ยังไม่มีรางวัล' },
    'mall.close': { zh: '關閉', en: 'Close', ko: '닫기', th: 'ปิด' },
    'mall.rarity.common': { zh: '普通', en: 'Common', ko: '일반', th: 'ธรรมดา' },
    'mall.rarity.rare': { zh: '稀有', en: 'Rare', ko: '레어', th: 'หายาก' },
    'mall.rarity.epic': { zh: '超稀有', en: 'Super Rare', ko: '슈퍼 레어', th: 'หายากมาก' },
    'mall.rarity.legendary': { zh: '傳說', en: 'Legendary', ko: '레전더리', th: 'ตำนาน' },
    'page.mallRecord': { zh: '商城紀錄', en: 'Mall Record', ko: '상점 기록', th: 'บันทึกร้านค้า' },
    'mall.sectionTitle': { zh: '抽獎方案', en: 'Draw Packages', ko: '뽑기 패키지', th: 'แพ็กเกจลุ้นรางวัล' },
    'mall.badge.single': { zh: '單抽', en: 'Single', ko: '단일', th: 'เดี่ยว' },
    'mall.badge.x10': { zh: '十連抽', en: '10-Draw', ko: '10연차', th: '10 ครั้ง' },
    'mall.badge.x30': { zh: '超值包', en: 'Value Pack', ko: '특가팩', th: 'แพ็กคุ้ม' },
    'mall.badge.vip': { zh: 'VIP 限定', en: 'VIP Only', ko: 'VIP 전용', th: 'เฉพาะ VIP' },
    'mall.prod.x1': { zh: '抽獎 x1（單抽）', en: 'Draw x1 (Single)', ko: '뽑기 x1 (단일)', th: 'ลุ้นรางวัล x1 (เดี่ยว)' },
    'mall.prod.x10': { zh: '抽獎 x10（十連抽）', en: 'Draw x10 (10-Draw)', ko: '뽑기 x10 (10연차)', th: 'ลุ้นรางวัล x10 (10 ครั้ง)' },
    'mall.prod.x30': { zh: '抽獎 x30（超值包）', en: 'Draw x30 (Value Pack)', ko: '뽑기 x30 (특가팩)', th: 'ลุ้นรางวัล x30 (แพ็กคุ้ม)' },
    'mall.prod.x50': { zh: 'VIP 限定抽獎 x50', en: 'VIP Draw x50', ko: 'VIP 뽑기 x50', th: 'ลุ้นรางวัล VIP x50' },
    'mall.sub.x1': { zh: '每日上限 50 次 · 1 次抽獎', en: 'Daily limit 50 · 1 draw', ko: '일일 한도 50회 · 1회 뽑기', th: 'จำกัด 50/วัน · ลุ้น 1 ครั้ง' },
    'mall.sub.x10': { zh: '每日上限 20 次 · 10 次抽獎', en: 'Daily limit 20 · 10 draws', ko: '일일 한도 20회 · 10회 뽑기', th: 'จำกัด 20/วัน · ลุ้น 10 ครั้ง' },
    'mall.sub.x30': { zh: '每日上限 10 次 · 30 次抽獎', en: 'Daily limit 10 · 30 draws', ko: '일일 한도 10회 · 30회 뽑기', th: 'จำกัด 10/วัน · ลุ้น 30 ครั้ง' },
    'mall.sub.x50': { zh: '每日上限 5 次 · 50 次抽獎', en: 'Daily limit 5 · 50 draws', ko: '일일 한도 5회 · 50회 뽑기', th: 'จำกัด 5/วัน · ลุ้น 50 ครั้ง' },
    'mall.bonus.free2': { zh: '額外獎勵：免費抽獎 +2', en: 'Extra reward: Free draws +2', ko: '추가 보상: 무료 뽑기 +2', th: 'รางวัลพิเศษ: ลุ้นฟรี +2' },
    'mall.bonus.b500': { zh: '額外獎勵：紅利 +500', en: 'Extra reward: Bonus +500', ko: '추가 보상: 보너스 +500', th: 'รางวัลพิเศษ: โบนัส +500' },
    'mall.bonus.b1500': { zh: '額外獎勵：紅利 +1,500', en: 'Extra reward: Bonus +1,500', ko: '추가 보상: 보너스 +1,500', th: 'รางวัลพิเศษ: โบนัส +1,500' },
    'mall.buy': { zh: '購買', en: 'Buy', ko: '구매', th: 'ซื้อ' },
    'nav.Check-in': { zh: '每日簽到', en: 'Daily Check-in', ko: '출석 체크', th: 'เช็คอินรายวัน' },
    'nav.CardPack': { zh: '宇宙神奇魔幻卡包', en: 'Magic Card Pack', ko: '신비한 우주 마법 카드팩', th: 'ซองการ์ดเวทมนตร์มหัศจรรย์จักรวาล' },
    'nav.SweetKingdom': { zh: '甜點王國', en: 'Sweet Kingdom Drop', ko: '스위트 킹덤 드롭', th: 'สวีตคิงดอม ดรอป' },
    'nav.SummitLimit': { zh: '巔峰極限', en: 'Summit Limit', ko: '정상 도전', th: 'พิชิตยอดเขา' },
    'nav.MeowPalm': { zh: '喵來神掌', en: 'Meow Fu Master', ko: 'Meow Fu Master', th: 'Meow Fu Master' },
    'nav.Porter': { zh: '狗狗波特的驚喜', en: 'Porter’s Surprise', ko: '포터의 깜짝 선물', th: 'เซอร์ไพรส์ของพอร์เตอร์' },
    'nav.ChristmasStar': { zh: '聖誕星願', en: 'Christmas Star', ko: '크리스마스 스타', th: 'คริสต์มาส สตาร์' },
    'nav.BlindBox': { zh: '沙漠精靈的贈禮', en: 'Genie’s Gift', ko: '사막 정령의 선물', th: 'ของขวัญจากภูตทะเลทราย' },
    'nav.SurvivalSpin': { zh: '生存轉盤', en: 'Survival Spin', ko: '서바이벌 스핀', th: 'สปินเอาตัวรอด' },
    'nav.LuckyWheel': { zh: '幸運轉盤', en: 'Lucky Wheel', ko: '행운의 룰렛', th: 'วงล้อนำโชค' },
    'nav.Referral': { zh: '推薦中心', en: 'Referral Center', ko: '추천 센터', th: 'ศูนย์แนะนำ' },
    'page.security': { zh: '安全中心', en: 'Security Center', ko: '보안 센터', th: 'ศูนย์ความปลอดภัย' },
    'page.changePassword': { zh: '變更登入密碼', en: 'Change Login Password', ko: '로그인 비밀번호 변경', th: 'เปลี่ยนรหัสผ่านเข้าสู่ระบบ' },
    'page.about': { zh: '關於我們', en: 'About', ko: '회사 소개', th: 'เกี่ยวกับเรา' },
    'page.customerService': { zh: '客服中心', en: 'Customer Service', ko: '고객 지원', th: 'ฝ่ายบริการลูกค้า' },
    'drawer.memberCenter': { zh: '會員中心', en: 'Member Center', ko: '회원 센터', th: 'ศูนย์สมาชิก' },

    'account.bound': { zh: '綁定', en: 'Bound', ko: '등록', th: 'ผูกบัญชี' },
    'account.memberNo': { zh: '會員編號', en: 'Member ID', ko: '회원 번호', th: 'หมายเลขสมาชิก' },
    'account.balance2': { zh: '帳戶餘額', en: 'Account Balance', ko: '계정 잔액', th: 'ยอดคงเหลือในบัญชี' },
    'header.balance': { zh: '餘額', en: 'Balance', ko: '잔액', th: 'ยอดเงิน' },
    'header.points': { zh: '點數', en: 'Points', ko: '포인트', th: 'แต้ม' },
    'account.bonusPoints': { zh: '紅利點數', en: 'Bonus Points', ko: '보너스 포인트', th: 'แต้มโบนัส' },
    'account.boundBanks': { zh: '已綁定銀行卡', en: 'Bound Bank Cards', ko: '등록된 은행 카드', th: 'บัตรธนาคารที่ผูกไว้' },
    'account.memberServices': { zh: '會員服務', en: 'Member Services', ko: '회원 서비스', th: 'บริการสมาชิก' },
    'account.current': { zh: '目前', en: 'Current', ko: '현재', th: 'ปัจจุบัน' },
    'account.next': { zh: '下一階', en: 'Next', ko: '다음', th: 'ถัดไป' },
    'account.tierUnranked': { zh: '未排名', en: 'Unranked', ko: '순위 없음', th: 'ไม่มีอันดับ' },
    'account.tierBronze': { zh: '銅級', en: 'Bronze', ko: '브론즈', th: 'บรอนซ์' },
    'account.rewardsProgress': { zh: '等級進度', en: 'Rewards Progress', ko: '등급 진행률', th: 'ความคืบหน้าระดับ' },

    'deposit.selectChannel': { zh: '選擇儲值通道', en: 'Select a deposit channel', ko: '입금 채널 선택', th: 'เลือกช่องทางฝากเงิน' },
    'deposit.methodCount': { zh: '種付款方式', en: 'payment methods', ko: '개의 결제 수단', th: 'วิธีชำระเงิน' },
    'deposit.methodBank': { zh: '銀行卡', en: 'Bank Card', ko: '은행 카드', th: 'บัตรธนาคาร' },
    'deposit.methodLinepay': { zh: 'LinePay', en: 'LinePay', ko: 'LinePay', th: 'LinePay' },
    'deposit.methodTrc20': { zh: 'USDT TRC20', en: 'USDT TRC20', ko: 'USDT TRC20', th: 'USDT TRC20' },
    'deposit.methodErc20': { zh: 'USDT ERC20', en: 'USDT ERC20', ko: 'USDT ERC20', th: 'USDT ERC20' },
    'deposit.amount': { zh: '儲值金額', en: 'Deposit Amount', ko: '입금 금액', th: 'จำนวนเงินฝาก' },
    'deposit.amountPh': { zh: '請輸入儲值金額', en: 'Enter deposit amount', ko: '입금 금액을 입력하세요', th: 'กรอกจำนวนเงินฝาก' },
    'deposit.next': { zh: '下一步', en: 'Next', ko: '다음', th: 'ถัดไป' },
    'deposit.back': { zh: '返回', en: 'Back', ko: '뒤로', th: 'ย้อนกลับ' },
    'deposit.transferPill': { zh: '轉帳明細', en: 'Transfer Details', ko: '이체 정보', th: 'รายละเอียดการโอน' },
    'deposit.transferAccountLabel': { zh: '收款帳戶', en: 'Deposit Account', ko: '입금 계좌', th: 'บัญชีรับเงิน' },
    'deposit.transferNote': { zh: '完成轉帳後請點擊下方「完成」按鈕。如有任何問題，歡迎聯繫客服中心。', en: 'Once the transfer is complete, please click the "Complete" button below. Should you have any questions, please contact our Customer Service team.', ko: '이체를 완료하신 후 아래 "완료" 버튼을 눌러주세요. 문의사항이 있으시면 고객센터로 연락해 주세요.', th: 'เมื่อโอนเงินเสร็จแล้ว กรุณากดปุ่ม "เสร็จสิ้น" ด้านล่าง หากมีข้อสงสัยกรุณาติดต่อฝ่ายบริการลูกค้า' },
    'deposit.complete': { zh: '完成', en: 'Complete', ko: '완료', th: 'เสร็จสิ้น' },
    'payment.successTitle': { zh: '申請已送出', en: 'Request Submitted', ko: '신청이 접수되었습니다', th: 'ส่งคำขอเรียบร้อยแล้ว' },
    'deposit.successMsg': { zh: '您的儲值申請已成功送出。', en: 'Your deposit application has been submitted.', ko: '입금 신청이 성공적으로 접수되었습니다.', th: 'คำขอฝากเงินของคุณถูกส่งเรียบร้อยแล้ว' },
    'payment.backHome': { zh: '返回首頁', en: 'Back to Home', ko: '홈으로 돌아가기', th: 'กลับหน้าแรก' },
    'deposit.viewRecord': { zh: '查看儲值紀錄', en: 'View Deposit Record', ko: '입금 내역 보기', th: 'ดูประวัติการฝากเงิน' },

    'withdrawal.bankAccounts': { zh: '銀行帳戶', en: 'Bank Accounts', ko: '은행 계좌', th: 'บัญชีธนาคาร' },
    'withdrawal.cryptoWallets': { zh: '加密貨幣錢包', en: 'Crypto Wallets', ko: '암호화폐 지갑', th: 'กระเป๋าคริปโต' },
    'withdrawal.amount': { zh: '提款金額', en: 'Withdrawal Amount', ko: '출금 금액', th: 'จำนวนเงินถอน' },
    'withdrawal.amountPh': { zh: '請輸入提款金額', en: 'Enter withdrawal amount', ko: '출금 금액을 입력하세요', th: 'กรอกจำนวนเงินถอน' },
    'withdrawal.password': { zh: '交易密碼', en: 'Transaction Password', ko: '거래 비밀번호', th: 'รหัสผ่านธุรกรรม' },
    'withdrawal.passwordPh': { zh: '請輸入交易密碼', en: 'Enter transaction password', ko: '거래 비밀번호를 입력하세요', th: 'กรอกรหัสผ่านธุรกรรม' },
    'withdrawal.submit': { zh: '送出提款申請', en: 'Submit Withdrawal Request', ko: '출금 신청하기', th: 'ส่งคำขอถอนเงิน' },
    'withdrawal.successMsg': { zh: '您的提款申請已成功送出。', en: 'Your withdrawal request has been submitted successfully.', ko: '출금 신청이 성공적으로 접수되었습니다.', th: 'คำขอถอนเงินของคุณถูกส่งเรียบร้อยแล้ว' },
    'withdrawal.viewRecord': { zh: '查看提款紀錄', en: 'View Withdrawal Record', ko: '출금 내역 보기', th: 'ดูประวัติการถอนเงิน' },
    'withdrawal.selectAccount': { zh: '請先選擇提款帳戶', en: 'Please select a withdrawal account first', ko: '먼저 출금 계좌를 선택해 주세요', th: 'กรุณาเลือกบัญชีถอนเงินก่อน' },

    'field.account': { zh: '帳號', en: 'Username', ko: '아이디', th: 'ไอดี' },
    'field.name': { zh: '姓名', en: 'Name', ko: '이름', th: 'ชื่อ' },
    'field.phone': { zh: '手機號碼', en: 'Mobile Number', ko: '휴대폰 번호', th: 'หมายเลขโทรศัพท์' },
    'field.vipLevel': { zh: 'VIP 等級', en: 'VIP Level', ko: 'VIP 등급', th: 'ระดับ VIP' },

    'security.loginPassword': { zh: '登入密碼', en: 'Login Password', ko: '로그인 비밀번호', th: 'รหัสผ่านเข้าสู่ระบบ' },
    'security.change': { zh: '變更', en: 'Change', ko: '변경', th: 'เปลี่ยน' },
    'security.transactionPassword': { zh: '交易密碼', en: 'Transaction Password', ko: '거래 비밀번호', th: 'รหัสผ่านธุรกรรม' },
    'security.setUp': { zh: '設定', en: 'Set up', ko: '설정', th: 'ตั้งค่า' },
    'security.twoFactor': { zh: '雙重驗證', en: 'Two-Factor Authentication', ko: '2단계 인증', th: 'การยืนยันตัวตนสองขั้นตอน' },
    'security.notEnabled': { zh: '未啟用', en: 'Not enabled', ko: '미설정', th: 'ยังไม่เปิดใช้งาน' },
    'security.loginHistory': { zh: '登入紀錄', en: 'Login History', ko: '로그인 기록', th: 'ประวัติการเข้าสู่ระบบ' },
    'security.view': { zh: '查看', en: 'View', ko: '보기', th: 'ดู' },

    'changePw.current': { zh: '目前密碼', en: 'Current Password', ko: '현재 비밀번호', th: 'รหัสผ่านปัจจุบัน' },
    'changePw.new': { zh: '新密碼', en: 'New Password', ko: '새 비밀번호', th: 'รหัสผ่านใหม่' },
    'changePw.confirm': { zh: '確認新密碼', en: 'Confirm New Password', ko: '새 비밀번호 확인', th: 'ยืนยันรหัสผ่านใหม่' },
    'changePw.confirmBtn': { zh: '確認變更', en: 'Confirm Change', ko: '변경 확인', th: 'ยืนยันการเปลี่ยนแปลง' },

    'about.tabAboutUs': { zh: '關於我們', en: 'About Us', ko: '회사 소개', th: 'เกี่ยวกับเรา' },
    'about.tabAnnouncements': { zh: '公告', en: 'Announcements', ko: '공지사항', th: 'ประกาศ' },
    'about.tabFaq': { zh: '常見問題', en: 'FAQ', ko: '자주 묻는 질문', th: 'คำถามที่พบบ่อย' },
    'about.body': {
      zh: 'Lucky Star 是一個提供娛樂城、真人視訊、體育、老虎機與小遊戲的一站式平台，致力於提供安全、公平、即時的遊戲體驗與客服支援。',
      en: 'Lucky Star is a one-stop platform for casino, live games, sports, slots and mini games, committed to a safe, fair and instant gaming experience with dedicated support.',
      ko: 'Lucky Star는 카지노, 라이브 카지노, 스포츠, 슬롯, 미니게임을 제공하는 원스톱 플랫폼으로, 안전하고 공정하며 즉각적인 게임 경험과 고객 지원을 제공합니다.',
      th: 'Lucky Star คือแพลตฟอร์มครบวงจรที่มีคาสิโน คาสิโนสด กีฬา สล็อต และมินิเกม มุ่งมั่นมอบประสบการณ์การเล่นเกมที่ปลอดภัย เป็นธรรม รวดเร็ว พร้อมทีมซัพพอร์ต',
    },

    'record.deposit': { zh: '儲值', en: 'Deposit', ko: '입금', th: 'ฝากเงิน' },
    'record.withdrawal': { zh: '提款', en: 'Withdrawal', ko: '출금', th: 'ถอนเงิน' },
    'record.bet': { zh: '投注', en: 'Bet', ko: '베팅', th: 'เดิมพัน' },
    'record.payout': { zh: '派彩', en: 'Payout', ko: '지급액', th: 'จ่ายเงิน' },
    'record.bonus': { zh: '紅利', en: 'Bonus', ko: '보너스', th: 'โบนัส' },
    'record.completed': { zh: '已完成', en: 'Completed', ko: '완료', th: 'เสร็จสมบูรณ์' },
    'record.pending': { zh: '審核中', en: 'Pending', ko: '심사 중', th: 'กำลังตรวจสอบ' },
    'record.totalDeposit': { zh: '總儲值', en: 'Total Deposit', ko: '총 입금액', th: 'ยอดฝากรวม' },
    'record.totalWithdrawal': { zh: '總提款', en: 'Total Withdrawal', ko: '총 출금액', th: 'ยอดถอนรวม' },
    'record.totalBet': { zh: '總投注', en: 'Total Bet', ko: '총 베팅액', th: 'ยอดเดิมพันรวม' },
    'record.netProfit': { zh: '淨損益', en: 'Net Profit', ko: '순손익', th: 'กำไรขาดทุนสุทธิ' },

    /* withdrawal-detail（流水進度）Type/Activity Name 兩欄，v2/site 原始
       資料本身就是中文（這張表沒有跑桌機版的語系置換系統），手機版是
       全新畫面，順手用既有 i18n 機制翻掉，不把桌機版這個缺口原封不動
       搬過來，見 records.mjs 的 rolloverType()/rolloverActivity()。 */
    'rollover.0': { zh: '首存加碼100%', en: 'First Deposit +100%', ko: '첫 입금 +100%', th: 'ฝากครั้งแรก +100%' },
    'rollover.1': { zh: '週三存款贈10%', en: 'Wednesday Deposit +10%', ko: '수요일 입금 +10%', th: 'ฝากวันพุธ +10%' },
    'rollover.2': { zh: '週末返水5%', en: 'Weekend Cashback 5%', ko: '주말 캐시백 5%', th: 'แคชแบ็กวันหยุด 5%' },
    'rollover.3': { zh: '儲值滿額禮', en: 'Deposit Threshold Gift', ko: '입금 금액 달성 선물', th: 'ของขวัญยอดฝากครบกำหนด' },
    'rollover.4': { zh: 'VIP專屬彩金', en: 'VIP Exclusive Bonus', ko: 'VIP 전용 보너스', th: 'โบนัสพิเศษ VIP' },
    'rollover.5': { zh: '生日禮金', en: 'Birthday Gift', ko: '생일 선물', th: 'ของขวัญวันเกิด' },
    'rollover.6': { zh: '每日簽到禮', en: 'Daily Check-in Gift', ko: '매일 출석 선물', th: 'ของขวัญเช็คอินรายวัน' },
    'rollover.7': { zh: '邀請好友獎金', en: 'Refer-a-Friend Bonus', ko: '친구 초대 보너스', th: 'โบนัสแนะนำเพื่อน' },
    'rollover.8': { zh: '週日充值贈', en: 'Sunday Deposit Bonus', ko: '일요일 충전 보너스', th: 'โบนัสฝากวันอาทิตย์' },

    'withdrawalDetail.txnId': { zh: '交易編號', en: 'Transaction ID', ko: '거래 번호', th: 'หมายเลขธุรกรรม' },
    'withdrawalDetail.requestTime': { zh: '申請時間', en: 'Requested At', ko: '신청 시간', th: 'เวลาที่ขอ' },
    'withdrawalDetail.method': { zh: '提款方式', en: 'Withdrawal Method', ko: '출금 방법', th: 'วิธีการถอนเงิน' },
    'withdrawalDetail.status': { zh: '狀態', en: 'Status', ko: '상태', th: 'สถานะ' },

    /* Hero 輪播 4 張 slide 的文案，內容直接對齊 v2/site/assets/js/data.js
       的 BANNERS + I18N banner.* 那組既有翻譯，不是自己另外編。 */
    'hero.prev': { zh: '上一則', en: 'Previous', ko: '이전', th: 'ก่อนหน้า' },
    'hero.next': { zh: '下一則', en: 'Next', ko: '다음', th: 'ถัดไป' },

    /* 進站公告彈窗（比照 v1.5 PromotionModal.vue，內容跟 v2/site 桌機版
       共用同一份 D.PROMO_POPUP，這裡只需要「今天不再提醒」這句 UI 文案）。 */
    'promotion.dontRemindToday': { zh: '今天不再提醒', en: "Don't remind me again today", ko: '오늘 다시 알리지 않기', th: 'ไม่ต้องแจ้งเตือนอีกวันนี้' },
  };

  /* 編輯用中文預覽：中文不在前台語系選單內，編輯者按 Ctrl+Alt+L（Mac 為
     Control+Option+L）切換。旗標只存在 sessionStorage（關掉分頁即失效），
     不寫進語系偏好；焦點在輸入框時不觸發，避免 AltGr（= Ctrl+Alt）鍵盤
     打字時誤切。 */
  var ZH_PREVIEW_KEY = 'cms-zh-preview';
  function zhPreviewOn() {
    try { return sessionStorage.getItem(ZH_PREVIEW_KEY) === '1'; } catch (e) { return false; }
  }
  function setZhPreview(on) {
    try { if (on) sessionStorage.setItem(ZH_PREVIEW_KEY, '1'); else sessionStorage.removeItem(ZH_PREVIEW_KEY); } catch (e) { /* storage unavailable */ }
  }
  document.addEventListener('keydown', function (e) {
    if (!e.ctrlKey || !e.altKey || e.metaKey || e.shiftKey || e.code !== 'KeyL') return;
    var el = e.target;
    if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
    e.preventDefault();
    setZhPreview(!zhPreviewOn());
    location.reload();
  });

  /* 前台可選語言跟桌機版同一個設定：studio 寫進 win100-public-config 的
     publicLocales，沒設定時預設 en/ko/th（桌機版 DEFAULT_PUBLIC_LOCALES）。 */
  function publicLocales() {
    var cfg = null;
    try { cfg = JSON.parse(localStorage.getItem('win100-public-config') || 'null'); } catch (e) { /* ignore */ }
    return (cfg && Array.isArray(cfg.publicLocales) && cfg.publicLocales.length) ? cfg.publicLocales : ['en', 'ko', 'th'];
  }
  /* 已存的語言若不在 publicLocales 內（例如中文），一律落回 en（或清單第一個），
     玩家不會因為舊偏好或沒選過語言而看到隱藏的語系。 */
  // Expose this shell's own language policy only to the Porter embed.
  if (document.querySelector('iframe[data-porter]')) {
    window.V7I18N = { current: currentLocale, visible: publicLocales, set: setLocale };
  }
  function currentLocale() {
    if (zhPreviewOn()) return 'zh';
    var saved = null;
    try { saved = localStorage.getItem(LOCALE_KEY); } catch (e) { /* ignore */ }
    var pub = publicLocales();
    if (saved && pub.indexOf(saved) !== -1) return saved;
    return pub.indexOf(DEFAULT_LOCALE) !== -1 ? DEFAULT_LOCALE : pub[0];
  }
  function setLocale(code) {
    setZhPreview(false);
    try { localStorage.setItem(LOCALE_KEY, code); } catch (e) { /* storage unavailable */ }
    // Keep Porter's in-memory round and prize book alive on a language change.
    if (document.querySelector('iframe[data-porter]')) { applyLocale(document); return; }
    location.reload();
  }
  document.addEventListener('click', function (e) {
    var opt = e.target.closest && e.target.closest('[data-locale-option]');
    if (opt && opt.getAttribute('data-locale-option') !== currentLocale()) setLocale(opt.getAttribute('data-locale-option'));
  });

  function t(key) {
    var row = STRINGS[key];
    if (!row) return key;
    return row[currentLocale()] || row[DEFAULT_LOCALE] || key;
  }

  /* 跟桌機版共用的內容字串（儲值/提款/紀錄頁等直接搬自 v2/site 的文案）以
     英文原文當 key，直接查桌機版 data.js 的 SWEEP_PAIRS / _KO / _TH，譯文跟
     桌機版逐字一致、不另外維護一份；桌機版沒翻到的句子才用 EXTRA 補。 */
  var EXTRA = {
    'Previous bank account': { zh: '上一個銀行帳戶', ko: '이전 계좌', th: 'บัญชีก่อนหน้า' },
    'Online': { zh: '線上', ko: '온라인', th: 'ออนไลน์' },
    'Type a message…': { zh: '輸入訊息…', ko: '메시지를 입력하세요…', th: 'พิมพ์ข้อความ…' },
    'Hi there! How can we help? A support agent will reply shortly.': { zh: '您好！有什麼可以幫您？客服人員將盡快回覆。', ko: '안녕하세요! 무엇을 도와드릴까요? 상담원이 곧 답변드리겠습니다.', th: 'สวัสดีค่ะ! มีอะไรให้เราช่วยไหม? เจ้าหน้าที่จะตอบกลับในไม่ช้า' },
    'Thanks for your message — a support agent will reply shortly.': { zh: '已收到您的訊息，客服人員將盡快回覆。', ko: '메시지 감사합니다. 상담원이 곧 답변드리겠습니다.', th: 'ขอบคุณสำหรับข้อความ เจ้าหน้าที่จะตอบกลับในไม่ช้า' },
    'Minimize': { zh: '縮小', ko: '최소화', th: 'ย่อ' },
    'Close': { zh: '關閉', ko: '닫기', th: 'ปิด' },
    'Send': { zh: '送出', ko: '보내기', th: 'ส่ง' },
    'Next': { zh: '下一步', ko: '다음', th: 'ถัดไป' },
    'amount: ₩0.00': { zh: '金額: ₩0.00', ko: '금액: ₩0.00', th: 'จำนวนเงิน: ₩0.00' },
    'Wallet deleted successfully.': { zh: '錢包已成功刪除。', ko: '지갑이 성공적으로 삭제되었습니다.', th: 'ลบกระเป๋าเงินสำเร็จแล้ว' },
    'Show password': { zh: '顯示密碼', ko: '비밀번호 표시', th: 'แสดงรหัสผ่าน' },
    'August 2025': { zh: '2025 年 8 月', ko: '2025년 8월', th: 'สิงหาคม 2025' },
    'Change nickname': { zh: '修改暱稱', ko: '닉네임 변경', th: 'เปลี่ยนชื่อเล่น' }
  };
  /* 桌機版字典的 key 有些帶換行（長段落原文），比對前一律把空白正規化。
     FAQ_* 是 about 頁 FAQ 的譯文，桌機版同樣跟 SWEEP_PAIRS 一起查。 */
  var normTables = {};
  function normWs(x) { return String(x).replace(/\s+/g, ' ').trim(); }
  function tableFor(loc) {
    if (normTables[loc]) return normTables[loc];
    var D = window.WIN100_DATA || {};
    var srcs = loc === 'zh' ? [D.FAQ_ZH, D.SWEEP_PAIRS] : loc === 'ko' ? [D.FAQ_KO, D.SWEEP_PAIRS_KO] : loc === 'th' ? [D.FAQ_TH, D.SWEEP_PAIRS_TH] : [];
    var map = {};
    srcs.forEach(function (src) {
      Object.keys(src || {}).forEach(function (k) { map[normWs(k)] = src[k]; });
    });
    normTables[loc] = map;
    return map;
  }
  function tx(en) {
    var loc = currentLocale();
    if (loc === 'en') return en;
    var hit = tableFor(loc)[normWs(en)];
    if (hit) return hit;
    return (EXTRA[en] && EXTRA[en][loc]) || en;
  }

  function applyLocale(root) {
    root = root || document;
    var loc = currentLocale();
    var pub = publicLocales();
    document.documentElement.setAttribute('lang', loc === 'zh' ? 'zh-Hant' : loc);
    root.querySelectorAll('[data-locale-option]').forEach(function (el) {
      var code = el.getAttribute('data-locale-option');
      var active = code === loc;
      el.classList.toggle('hidden', pub.indexOf(code) === -1);
      el.setAttribute('aria-pressed', String(active));
      ['bg-primary', 'text-on-primary'].forEach(function (c) { el.classList.toggle(c, active); });
      ['border', 'border-border-soft', 'text-text-2'].forEach(function (c) { el.classList.toggle(c, !active); });
    });
    root.querySelectorAll('[data-i18n-en]').forEach(function (el) {
      el.textContent = tx(el.getAttribute('data-i18n-en'));
    });
    root.querySelectorAll('[data-i18n-en-aria]').forEach(function (el) {
      el.setAttribute('aria-label', tx(el.getAttribute('data-i18n-en-aria')));
    });
    root.querySelectorAll('[data-i18n-en-placeholder]').forEach(function (el) {
      el.setAttribute('placeholder', tx(el.getAttribute('data-i18n-en-placeholder')));
    });
    root.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    root.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
    });
    root.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });
    root.querySelectorAll('[data-i18n-title]').forEach(function (el) {
      el.setAttribute('title', t(el.getAttribute('data-i18n-title')));
    });
  }

  document.addEventListener('DOMContentLoaded', function () { applyLocale(document); });
  window.__v2mT = t;
  window.__v2mTx = tx;
  window.__v2mLocale = currentLocale;
  window.__v2mPublicLocales = publicLocales;
  window.__v2mApplyLocale = applyLocale;
})();

/* 對應 CSS 的 html:not(.i18n-ready) 隱藏：setTimeout 排在所有 DOMContentLoaded
   handler（含翻譯與 JS 渲染的 header/footer）之後才顯示頁面。 */
document.addEventListener('DOMContentLoaded', function () {
  setTimeout(function () { document.documentElement.classList.add('i18n-ready'); }, 0);
});
