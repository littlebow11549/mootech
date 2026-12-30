const strings = {
  title:['巔峰極限','Summit Limit','정상 도전','พิชิตยอดเขา'],
  bet:['投入金幣','Entry','참가 코인','เหรียญเข้าเล่น'],
  difficulty:['難度','Difficulty','난이도','ระดับ'],
  easy:['簡單','Easy','쉬움','ง่าย'],normal:['普通','Normal','보통','ปกติ'],hard:['困難','Hard','어려움','ยาก'],
  help:['遊戲說明','How to play','게임 방법','วิธีเล่น'],
  history:['攀登紀錄','Climb history','등반 기록','ประวัติ'],
  share:['分享遊戲','Share','공유','แชร์'],copy:['複製連結','Copy link','링크 복사','คัดลอกลิงก์'],
  copied:['已複製','Copied','복사됨','คัดลอกแล้ว'],sound:['音效','Sound','효과음','เสียง'],
  ok:['知道了','Got it','확인','ตกลง'],close:['關閉','Close','닫기','ปิด'],
  less:['減少金幣','Decrease','줄이기','ลด'],more:['增加金幣','Increase','늘리기','เพิ่ม'],
  start:['開始攀登','Start climb','등반 시작','เริ่มปีน'],
  auto:['自動','Auto','자동','อัตโนมัติ'],target:['自動收取層數','Collect at level','자동 수령 층','รับที่ชั้น'],
  stop:['手動','Manual','수동','เล่นเอง'],running:['自動攀登中','Auto climbing','자동 등반 중','กำลังปีนอัตโนมัติ'],
  mult:['目前倍率','Multiplier','현재 배율','ตัวคูณ'],next:['通過機率','Safe chance','성공 확률','โอกาสผ่าน'],
  random:['隨機選一塊','Pick for me','무작위 선택','สุ่มเลือก'],
  scout:['冰鎬探路','Scout','탐색','สำรวจ'],used:['已使用','Used','사용함','ใช้แล้ว'],
  ready:['收集寶石，挑戰山頂！','Collect gems to reach the peak!','보석을 모아 정상에 도전!','เก็บอัญมณีเพื่อขึ้นสู่ยอดเขา'],
  choose:['點選發光的冰塊','Pick a glowing block','빛나는 얼음을 선택하세요','เลือกน้ำแข็งที่เรืองแสง'],
  avoid:['避開碎冰，選擇下一步','Avoid the cracked ice','깨진 얼음을 피하세요','หลบน้ำแข็งร้าว'],
  danger:['碎冰','Traps','함정','กับดัก'],ice:['冰塊','Ice','얼음','น้ำแข็ง'],
  collect:['收取','Collect','수령','รับ'],
  cash:['成功收取','Collected!','수령 성공','รับสำเร็จ'],
  win:['成功登頂！','Summit reached!','정상 도착!','ถึงยอดเขาแล้ว!'],
  fall:['冰層碎裂！','Ice broke!','얼음이 깨졌어요!','น้ำแข็งแตก!'],
  retry:['再玩一局','Climb again','다시 도전','เล่นอีกครั้ง'],
  empty:['還沒有攀登紀錄','No climbs yet','아직 기록이 없어요','ยังไม่มีประวัติ'],
  low:['金幣不足','Not enough coins','코인 부족','เหรียญไม่พอ'],
  reset:['補滿試玩金幣','Refill demo coins','체험 코인 충전','เติมเหรียญทดลอง'],
  rules1:['選擇金幣和難度後，每層點一塊發光的冰塊。簡單、普通、困難每層分別有 1、2、3 塊碎冰。','Pick an entry and difficulty, then one lit block per level. Easy, Normal and Hard hide 1, 2 and 3 traps per row.','코인과 난이도를 정하고 층마다 빛나는 얼음을 선택하세요. 난이도별 함정은 1, 2, 3개입니다.','เลือกเหรียญและระดับ แล้วเลือกน้ำแข็งที่เรืองแสงหนึ่งก้อนต่อชั้น แต่ละระดับมีกับดัก 1, 2 หรือ 3 ก้อน'],
  rules2:['每局可用冰鎬探路一次，標出當層一塊碎冰。踩到碎冰，這局獎勵歸零。','Scout once per climb to mark one trap on the current row. A broken block ends the climb with no payout.','등반마다 한 번 함정을 표시합니다. 함정을 밟으면 보상 없이 종료됩니다.','สำรวจเพื่อเผยกับดักได้หนึ่งครั้งต่อเกม เหยียบกับดักจะจบเกมโดยไม่ได้รับรางวัล'],
  rules3:['每過一層收集一顆寶石，可領取投入金幣 × 該層倍率。集滿 7 顆自動登頂。自動模式隨機選路，到指定層收取。','Each gem lets you collect your entry × the current rate. Seven wins the summit. Auto picks randomly until the chosen level.','보석을 얻으면 참가 코인 × 현재 배율을 받을 수 있습니다. 7개를 모으면 정상 도착! 자동은 목표 층까지 무작위로 선택합니다.','ทุกชั้นรับเหรียญได้ตามตัวคูณ เก็บครบ 7 เม็ดเพื่อถึงยอดเขา โหมดอัตโนมัติสุ่มเลือกจนถึงชั้นที่กำหนด'],
  demo:['僅供試玩，虛擬金幣無現金價值。','Demo coins have no cash value.','체험 코인은 현금 가치가 없습니다.','เหรียญทดลองไม่มีมูลค่าเงินจริง']
}
export const levels = ['easy','normal','hard']
export const params = new URLSearchParams(location.search)
export const lang = ['zh','en','ko','th'].includes(params.get('lang')) ? params.get('lang') : 'en'
export const t = key => strings[key][['zh','en','ko','th'].indexOf(lang)]
