// SRC028 is opt-in, so other rehearsal builds keep the original MP skill.
export function installFPS(cfg, rename) {
  document.body.dataset.fps = '';
  cfg.fps = true;
  cfg.skills[0].cost = 0;
  const gold = document.createElement("i");
  gold.setAttribute("aria-hidden", "true");
  gold.className = "mp-gold-dial";
  document.getElementById("hudBottom").prepend(gold);
  Object.assign(cfg.strike, { range: 10, cooldown: .24, contact: { near: .15, mid: .18, far: .215 } });
  rename('aria.view', {
    zh: '拖曳瞄準，點一下畫面或喵掌波，朝準心射出一掌。',
    en: 'Drag to aim. Tap the view or Palm Wave to fire once at the reticle.',
    ko: '드래그해 조준하고 화면이나 냥장풍을 탭해 한 발 쏘세요.',
    th: 'ลากเพื่อเล็ง แตะหน้าจอหรือคลื่นฝ่ามือเพื่อยิงทีละนัด'
  });
  rename('rules.play', {
    zh: '左手移動，拖曳畫面瞄準。點畫面或喵掌波單發射擊，限時 {n} 秒。',
    en: 'Move with the stick. Drag to aim and tap the view or Palm Wave to fire once. You have {n} seconds.',
    ko: '스틱으로 이동하고 드래그해 조준하세요. 화면이나 냥장풍을 탭하면 한 발씩 발사합니다. 제한 시간은 {n}초입니다.',
    th: 'ใช้จอยเพื่อเดิน ลากเพื่อเล็ง แตะหน้าจอหรือคลื่นฝ่ามือเพื่อยิงทีละนัด มีเวลา {n} วินาที'
  });
  rename('rules.mp', {
    zh: '喵掌波打碎箱子可累積 MP，供喵光波（50）和喵亂打（100）使用。',
    en: 'Break crates with Palm Wave to build MP for the sweep kick (50) and Cat Flurry (100).',
    ko: '냥장풍으로 상자를 부수면 두 번째(50)와 세 번째(100) 기술에 쓸 MP를 얻습니다.',
    th: 'ทำลายกล่องด้วยคลื่นฝ่ามือเพื่อสะสม MP สำหรับท่าที่สอง (50) และท่าที่สาม (100)'
  });
  rename('rules.wave', {
    zh: '瞄準單一目標，射程 10 公尺', en: 'Single target, 10 m range',
    ko: '단일 대상, 사거리 10m', th: 'เป้าหมายเดียว ระยะ 10 เมตร'
  });
}
