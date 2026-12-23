const TEXT = {
  "title": { en: "Meow Fu Master", ko: "Meow Fu Master", th: "Meow Fu Master", zh: "喵來神掌" },
  "aria.view": { en: "Game view. Drag left or right to turn, tap a crate to strike.", ko: "게임 화면. 좌우로 드래그해 회전하고 상자를 탭해 치세요.", th: "หน้าจอเกม ลากซ้ายขวาเพื่อหัน แตะกล่องเพื่อตบ", zh: "遊戲畫面。左右拖曳轉向，點箱子出掌。" },
  "wallet.coins": { en: "Coins", ko: "코인", th: "เหรียญ", zh: "遊戲幣" },
  "wallet.add": { en: "Get coins", ko: "코인 받기", th: "รับเหรียญ", zh: "購買遊戲幣" },
  "wallet.credit": { en: "CREDIT. Tap to insert another coin", ko: "CREDIT. 탭하면 코인을 더 넣을 수 있습니다", th: "CREDIT แตะเพื่อหยอดเหรียญเพิ่ม", zh: "CREDIT，點一下可再投幣" },
  "coin.insert": { en: "INSERT COIN", ko: "코인 투입", th: "หยอดเหรียญ", zh: "投幣" },
  "coin.aria": { en: "Insert one coin", ko: "코인 1개 넣기", th: "หยอด 1 เหรียญ", zh: "投入一枚遊戲幣" },
  "coin.hint": { en: "Drag the coin into the slot, or tap it. 1 coin = 1 CREDIT.", ko: "코인을 투입구로 끌거나 탭하세요. 코인 1개 = 1 CREDIT.", th: "ลากเหรียญใส่ช่องหรือแตะเหรียญ 1 เหรียญ = 1 CREDIT", zh: "把幣拖進投幣口，或點一下。1 枚＝1 CREDIT。" },
  "coin.busy": { en: "Checking the coin…", ko: "코인 확인 중…", th: "กำลังตรวจสอบเหรียญ…", zh: "確認投幣中…" },
  "coin.returned": { en: "Coin returned. Your balance has not changed.", ko: "코인이 반환되었습니다. 잔액은 그대로입니다.", th: "คืนเหรียญแล้ว ยอดคงเหลือไม่เปลี่ยน", zh: "已退幣，餘額不變。" },
  "coin.empty": { en: "No coins left. Tap + to get more.", ko: "코인이 없습니다. + 를 눌러 받으세요.", th: "เหรียญหมดแล้ว แตะ + เพื่อรับเพิ่ม", zh: "沒有遊戲幣了，點「+」購買。" },
  "coin.emptyHub": { en: "No coins left. Go back to the Game Center.", ko: "코인이 없습니다. 게임 센터로 돌아가세요.", th: "เหรียญหมดแล้ว กลับไปที่ศูนย์เกม", zh: "沒有遊戲幣了，請返回遊戲中心。" },
  "coin.hub": { en: "Back to Game Center", ko: "게임 센터로 돌아가기", th: "กลับไปศูนย์เกม", zh: "返回遊戲中心" },
  "net.retry": { en: "No reply from the server. Tap again to retry. You will not be charged twice.", ko: "서버 응답이 없습니다. 다시 눌러 주세요. 중복 차감되지 않습니다.", th: "เซิร์ฟเวอร์ไม่ตอบ แตะอีกครั้งเพื่อลองใหม่ ระบบจะไม่หักซ้ำ", zh: "伺服器沒有回應，再點一次重試，不會重複扣款。" },
  "shop.title": { en: "Get coins", ko: "코인 받기", th: "รับเหรียญ", zh: "購買遊戲幣" },
  "shop.test": { en: "Test purchase. No payment is taken.", ko: "테스트 구매입니다. 결제되지 않습니다.", th: "การซื้อทดสอบ ไม่มีการเรียกเก็บเงิน", zh: "測試交易，不會真的扣款。" },
  "shop.pack": { en: "{n} coins", ko: "코인 {n}개", th: "{n} เหรียญ", zh: "{n} 枚遊戲幣" },
  "shop.pack1": { en: "1 coin", ko: "코인 1개", th: "1 เหรียญ", zh: "1 枚遊戲幣" },
  "shop.busy": { en: "Processing…", ko: "처리 중…", th: "กำลังดำเนินการ…", zh: "處理中…" },
  "shop.done": { en: "Coins added. {before} → {after}", ko: "코인 추가 완료. {before} → {after}", th: "เพิ่มเหรียญแล้ว {before} → {after}", zh: "已入帳，{before} → {after}" },
  "shop.close": { en: "Close", ko: "닫기", th: "ปิด", zh: "關閉" },
  "select.title": { en: "SELECT STAGE", ko: "스테이지 선택", th: "เลือกด่าน", zh: "選擇地圖" },
  "select.prev": { en: "Previous stage", ko: "이전 스테이지", th: "ด่านก่อนหน้า", zh: "上一張地圖" },
  "select.next": { en: "Next stage", ko: "다음 스테이지", th: "ด่านถัดไป", zh: "下一張地圖" },
  "select.start": { en: "START", ko: "시작", th: "เริ่ม", zh: "開始" },
  "select.hint": { en: "Break as many crates as you can in 60 seconds. Leave the mice alone.", ko: "60초 동안 상자를 많이 부수세요. 쥐는 건드리지 마세요.", th: "ทุบกล่องให้ได้มากที่สุดใน 60 วินาที อย่าตบหนู", zh: "60 秒內盡量打箱子，別打到老鼠。" },
  "select.loading": { en: "Loading stage… {p}%", ko: "스테이지 불러오는 중… {p}%", th: "กำลังโหลดด่าน… {p}%", zh: "載入地圖中… {p}%" },
  "select.failed": { en: "This stage could not load. No CREDIT was used. Try again.", ko: "스테이지를 불러오지 못했습니다. CREDIT은 차감되지 않았습니다. 다시 시도하세요.", th: "โหลดด่านไม่สำเร็จ ไม่มีการหัก CREDIT โปรดลองอีกครั้ง", zh: "地圖載入失敗，沒有扣 CREDIT，請再試一次。" },
  "view.failed": { en: "This device cannot show the 3D view. No CREDIT was used. Reload to try again.", ko: "이 기기에서 3D 화면을 표시할 수 없습니다. CREDIT은 차감되지 않았습니다. 새로고침해 주세요.", th: "อุปกรณ์นี้แสดงภาพ 3 มิติไม่ได้ ไม่มีการหัก CREDIT โปรดโหลดใหม่", zh: "這台裝置無法顯示 3D 畫面，沒有扣 CREDIT，請重新整理。" },
  "view.lost": { en: "The picture was interrupted. Your round is on hold and will come back shortly.", ko: "화면이 잠시 끊겼습니다. 게임은 멈춰 있으며 곧 다시 표시됩니다.", th: "ภาพหยุดชั่วคราว เกมถูกพักไว้และจะกลับมาในอีกสักครู่", zh: "畫面中斷，這一局已暫停，稍後會自動恢復。" },
  "stage.street": { en: "STREET", ko: "스트리트", th: "สตรีต", zh: "美式街頭" },
  "stage.gym": { en: "GYM", ko: "체육관", th: "โรงฝึก", zh: "練武場" },
  "stage.forest": { en: "FOREST", ko: "숲", th: "ป่า", zh: "森林" },
  "hud.score": { en: "SCORE", ko: "점수", th: "คะแนน", zh: "分數" },
  "hud.combo": { en: "COMBO", ko: "콤보", th: "คอมโบ", zh: "連擊" },
  "skill.wave": { en: "Palm Wave", ko: "냥장풍", th: "คลื่นฝ่ามือ", zh: "喵掌波" },
  "skill.beam": { en: "Meow Beam", ko: "냥광파", th: "ลำแสงเหมียว", zh: "喵光波" },
  "skill.flurry": { en: "Cat Flurry", ko: "냥난타", th: "รัวฝ่ามือ", zh: "喵亂打" },
  "pause.button": { en: "Pause", ko: "일시정지", th: "หยุดชั่วคราว", zh: "暫停" },
  "pause.title": { en: "Paused", ko: "일시정지", th: "หยุดชั่วคราว", zh: "已暫停" },
  "pause.resume": { en: "Resume", ko: "계속하기", th: "เล่นต่อ", zh: "繼續" },
  "sound.label": { en: "Sound", ko: "소리", th: "เสียง", zh: "音效" },
  "result.title": { en: "Final score", ko: "최종 점수", th: "คะแนนสุดท้าย", zh: "本局分數" },
  "result.wood": { en: "Wooden crates", ko: "나무 상자", th: "กล่องไม้", zh: "木箱" },
  "result.gold": { en: "Golden crates", ko: "황금 상자", th: "กล่องทอง", zh: "金箱" },
  "result.rat": { en: "Mice hit by mistake", ko: "실수로 친 쥐", th: "หนูที่ตบพลาด", zh: "誤擊老鼠" },
  "result.draws": { en: "Draws earned", ko: "획득한 뽑기", th: "สิทธิ์สุ่มที่ได้", zh: "獲得抽數" },
  "result.carry": { en: "Points kept for next round", ko: "다음 판으로 이월", th: "คะแนนยกไปรอบหน้า", zh: "留到下一局的分數" },
  "result.saving": { en: "Saving your score…", ko: "점수 저장 중…", th: "กำลังบันทึกคะแนน…", zh: "儲存分數中…" },
  "result.unsaved": { en: "Your score is not saved yet. Tap to try again.", ko: "점수가 아직 저장되지 않았습니다. 다시 눌러 주세요.", th: "ยังไม่ได้บันทึกคะแนน แตะเพื่อลองอีกครั้ง", zh: "分數還沒存好，請再點一次。" },
  "result.retry": { en: "Save again", ko: "다시 저장", th: "บันทึกอีกครั้ง", zh: "重新儲存" },
  "result.next": { en: "Play again", ko: "다시 하기", th: "เล่นอีกครั้ง", zh: "再玩一次" },
  "result.coin": { en: "Insert another coin", ko: "코인 더 넣기", th: "หยอดเหรียญเพิ่ม", zh: "再投一枚" },
  "badges.title": { en: "My badges", ko: "내 배지", th: "เหรียญตราของฉัน", zh: "我的紋章" },
  "badges.none": { en: "No badges yet. Every 10 points earns one draw.", ko: "아직 배지가 없습니다. 10점마다 뽑기 1회를 얻습니다.", th: "ยังไม่มีเหรียญตรา ทุก 10 คะแนนได้สุ่ม 1 ครั้ง", zh: "還沒有紋章。每 10 分可抽 1 次。" },
  "badge.bronze": { en: "Bronze badge", ko: "브론즈 배지", th: "เหรียญตราทองแดง", zh: "銅喵紋章" },
  "badge.silver": { en: "Silver badge", ko: "실버 배지", th: "เหรียญตราเงิน", zh: "銀喵紋章" },
  "badge.gold": { en: "Gold badge", ko: "골드 배지", th: "เหรียญตราทอง", zh: "金喵紋章" },
  "draw.title": { en: "Prize draw", ko: "보상 뽑기", th: "สุ่มรางวัล", zh: "抽寶" },
  "draw.left": { en: "Draws left: {n}", ko: "남은 뽑기: {n}", th: "สิทธิ์สุ่มคงเหลือ: {n}", zh: "剩餘抽數：{n}" },
  "draw.test": { en: "Test results in a fixed order. Not real odds.", ko: "정해진 순서의 테스트 결과이며 실제 확률이 아닙니다.", th: "ผลทดสอบตามลำดับที่กำหนด ไม่ใช่โอกาสจริง", zh: "測試結果依固定順序出現，不是正式機率。" },
  "draw.open": { en: "Open a crate", ko: "상자 열기", th: "เปิดกล่อง", zh: "打開寶箱" },
  "draw.busy": { en: "Opening…", ko: "여는 중…", th: "กำลังเปิด…", zh: "開啟中…" },
  "draw.empty": { en: "Empty this time", ko: "이번에는 비어 있습니다", th: "ครั้งนี้กล่องว่างเปล่า", zh: "這次是空箱" },
  "draw.convert": { en: "Convert to {n} CREDIT", ko: "{n} CREDIT로 전환", th: "แลกเป็น {n} CREDIT", zh: "換成 {n} CREDIT" },
  "draw.keep": { en: "Keep it", ko: "보관하기", th: "เก็บไว้", zh: "收藏" },
  "draw.kept": { en: "Saved to your badges", ko: "배지함에 보관했습니다", th: "เก็บไว้ในเหรียญตราของคุณแล้ว", zh: "已收進紋章收藏" },
  "draw.converted": { en: "CREDIT {before} → {after}", ko: "CREDIT {before} → {after}", th: "CREDIT {before} → {after}", zh: "CREDIT {before} → {after}" },
  "draw.used": { en: "This badge has already been used.", ko: "이미 사용한 배지입니다.", th: "เหรียญตรานี้ใช้ไปแล้ว", zh: "這枚紋章已經用過了。" },
  "draw.done": { en: "Done", ko: "완료", th: "เสร็จสิ้น", zh: "完成" },
  "result.draw": { en: "Draw prizes ({n})", ko: "보상 뽑기 ({n})", th: "สุ่มรางวัล ({n})", zh: "去抽寶（{n} 次）" }
};
const KEY = 'meow-palm:locale', ZH = 'event-zh-preview', PUBLIC = ['en', 'ko', 'th'];
const zhOn = () => { try { return sessionStorage.getItem(ZH) === '1'; } catch (e) { return false; } };
{
  // The game center passes ?lang=zh for its Traditional Chinese players.
  const q = new URLSearchParams(location.search);
  if (q.get('from') === 'game-center') try { q.get('lang') === 'zh' ? sessionStorage.setItem(ZH, '1') : sessionStorage.removeItem(ZH); } catch (e) { /* default language */ }
}
function initial() {
  const asked = new URLSearchParams(location.search).get('lang');
  if (PUBLIC.includes(asked)) return asked;
  try { if (parent !== window) { const l = parent.document.documentElement.lang.slice(0, 2); if (PUBLIC.includes(l)) return l; } } catch (e) { /* cross-origin host */ }
  try { const l = localStorage.getItem(KEY); if (PUBLIC.includes(l)) return l; } catch (e) { /* default */ }
  return 'en';
}
const base = initial();
export const getLocale = () => zhOn() ? 'zh' : base;
export function t(key, vars = {}) {
  const e = TEXT[key]; if (!e) return key;
  return (e[getLocale()] || e.en).replace(/\{(\w+)\}/g, (_, k) => vars[k]);
}
export function apply() {
  document.documentElement.lang = getLocale() === 'zh' ? 'zh-Hant' : getLocale();
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
  document.dispatchEvent(new CustomEvent('ev:locale', { detail: { locale: getLocale() } }));
}
addEventListener('keydown', e => {
  if (!(e.ctrlKey && e.altKey && e.code === 'KeyL')) return;
  try { zhOn() ? sessionStorage.removeItem(ZH) : sessionStorage.setItem(ZH, '1'); } catch (err) { return; }
  apply();
});
window.EventI18n = { getLocale, t };
