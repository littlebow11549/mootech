// The player is isolated from the wallet, current voyage and microphone.
SharkText.art=true
SharkText.add({
  reel:["環島回放","Island replay","일주 리플레이","ดูรอบเกาะย้อนหลัง","周回リプレイ"],
  prevPort:["上一區銜接","Previous crossing","이전 구간","จุดเปลี่ยนก่อนหน้า","前の区間"],
  nextPort:["下一區銜接","Next crossing","다음 구간","จุดเปลี่ยนถัดไป","次の区間"],
  pickPort:["選擇入區位置","Jump to a crossing","구간 선택","เลือกจุดเปลี่ยน","区間を選択"],
  toFull:["看原速全程","Watch at original speed","원래 속도로 보기","ดูด้วยความเร็วปกติ","通常速度で見る"],
  toTour:["看快速巡覽","Watch quick tour","빠른 투어 보기","ดูรอบด่วน","短縮版を見る"],
  filmLap:["錄製一圈","Record lap","한 바퀴 녹화","บันทึกหนึ่งรอบ","一周を録画"],
  stopClip:["停止錄影","Stop recording","녹화 중지","หยุดบันทึก","録画停止"],
  getMovie:["儲存影片","Save video","영상 저장","บันทึกวิดีโอ","動画を保存"],
  playing:["繼續播放","Play","재생","เล่น","再生"],
  again:["從頭播放","Replay","다시 보기","เล่นซ้ำ","もう一度見る"],
  homePort:["回到陽光島","Back to Sunshine Island","햇살섬 복귀","กลับสู่เกาะแสงตะวัน","太陽の島に帰還"],
  quickNote:["航線 4 倍速，動作原速。選區會從交界前 1.4 秒播放。","4× course speed, original motion. Jump to 1.4 seconds before each crossing.","항로만 4배속입니다. 각 구역 진입 1.4초 전으로 이동합니다.","เส้นทางเร็ว 4 เท่า ท่าทางปกติ เลือกจุดเพื่อดูก่อนเปลี่ยนเขต 1.4 วินาที","航路のみ4倍速。区間を選ぶと境界の1.4秒前から再生します。"],
  normalNote:["原速回放。選區會從交界前 1.4 秒播放。","Original speed. Jump to 1.4 seconds before each crossing.","원래 속도입니다. 진입 1.4초 전으로 이동합니다.","ความเร็วปกติ เลือกจุดเพื่อดูก่อนเปลี่ยนเขต 1.4 วินาที","通常速度。境界の1.4秒前から再生します。"],
  localClip:["正在本機錄製無聲遊戲畫面。切到其他分頁會暫停。","Recording silent gameplay locally. Switching tabs pauses capture.","기기에서 게임 화면만 무음으로 녹화 중입니다. 탭 전환 시 일시 정지됩니다.","กำลังบันทึกภาพเกมแบบไม่มีเสียงในเครื่อง การสลับแท็บจะหยุดชั่วคราว","端末内でゲーム画面を音声なしで録画中。タブを切り替えると一時停止します。"],
  finishing:["正在整理影片…","Preparing video…","영상 준비 중…","กำลังเตรียมวิดีโอ…","動画を準備中…"],
  clipDone:["影片已備妥，離開本頁前請先儲存。","Save your video before leaving this page.","페이지를 나가기 전에 영상을 저장하세요.","บันทึกวิดีโอก่อนออกจากหน้านี้","ページを離れる前に動画を保存してください。"],
  clipLimit:["這個瀏覽器無法匯出影片，仍可觀看回放。","Recording unavailable in this browser. Replay still works.","이 브라우저에서는 녹화할 수 없지만 다시 볼 수 있습니다.","เบราว์เซอร์นี้บันทึกไม่ได้ แต่ยังดูย้อนหลังได้","このブラウザでは録画できません。リプレイはご覧いただけます。"]
})
window.reelBonus=new URLSearchParams(location.search).get('mode')==='bonus'
function reelFail(){
  document.getElementById('cover').hidden=false
  document.getElementById('state').textContent=SharkText.t('failed')
  document.getElementById('load').hidden=true
  document.getElementById('retry').hidden=false
  document.getElementById('transport').hidden=true
}
document.getElementById('retry').onclick=()=>location.reload()
document.getElementById('poster').src=EVENT_CONFIG.images[reelBonus?'bonusLoading':'chaseLoading']
document.getElementById('heroTitle').textContent=SharkText.t(reelBonus?'bonus':'chase')
SharkText.paint()
document.title=SharkText.t('reel')+' · '+SharkText.t('title')
