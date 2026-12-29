/* Games and home banners shared by every CMS version. The pictures are v4's; their address is worked out from this script's own. */
(function () {
  'use strict';
  var ART = new URL('../../v4/site/assets/images/', document.currentScript.src).href;

  /* category: [number of the first cover, 'name~studio~rtp|…']; covers are numbered in list order and named after the game. */
  var CATALOG = {
    slot: [1757, "Mahjong Ways~pg~96.92|Dragon Gems Mega Wheel~yb|Fortune Tiger~pg~96.81|Wanted Dead or a Wild~hs|Mahjong Ways 2~pg~96.95|Mahjong Legend~am|Fortune Ox~pg~96.75|Bone Bone Fiesta~yb|Fortune Rabbit~pg~96.75|Le Bandit~hs|Fortune Dragon~pg~96.74|Subway Runner~am|Fortune Snake~pg~96.76|Matsing Fortuna~yb|Wild Bounty Showdown~pg~96.75|Chaos Crew~hs|Wild Bandito~pg~96.73|Aztec Empire 1000~am|Fortune Mouse~pg~96.96|Super Tiger~yb|Fortune Horse~pg~96.76|Hand of Anubis~hs|Ganesha Gold~pg~96.08|The Beat of Olympus 1000~am|Dragon Hatch~pg~96.83|Sugar Crush 1000~yb|Captain's Bounty~pg~96.15|Le Pharaoh~hs|Candy Burst~pg~96.95|Neko Reborn~am|Cash Mania~pg~96.75|Pirate Legends~yb|Shark Bounty~pg~96.75|RIP City~hs|Queen of Bounty~pg~96.74|The Monkey King~am|Phoenix Rises~pg~96.7|Light of Apollo~yb|Mermaid Riches~pg~96.71|Le Viking~hs|Medusa II~pg~94.96|Supermarket Spree~pg~96.71|Happy Dragon~yb|Pinata Wins~pg~96.76|Le Zeus~hs|The Great Icescape~pg~96.33|Golden Ace~yb|Royal Hunter~yb|Lucky Meow~yb|Mega Bandit~yb"],
    live: [1807, "Crazy Time~ev|Lightning Roulette~ev|MONOPOLY Live~ev|XXXtreme Lightning Roulette~ev|Funky Time~ev|Super Sic Bo~ev|Dragon Tiger~ev|Lightning Blackjack~ev|Mega Ball~ev|Immersive Roulette~ev|Speed Roulette~ev|Golden Wealth Baccarat~ev|Dream Catcher~ev|Bac Bo~ev|Infinite Blackjack~ev|Crazy Coin Flip~ev|Arcade Roulette~ev|American Roulette~ev|Gold Vault Roulette~ev|Auto Roulette~ev|Double Ball Roulette~ev|Instant Roulette~ev|Game Night~ev|Big Cock Knockout~ev|Disco Balls~ev|MONOPOLY Roll 'em~ev|Ride Free Blackjack~ev|MONOPOLY Roulette~ev|Dragon Dragon~ev|Always 6 Blackjack~ev|Teen Patti 3 Card~ev|Insurance Baccarat~ev|Super Speed Baccarat~ev|Lightning Sic Bo~ev|Prosperity Tree Baccarat~ev|XXXtreme Lightning Baccarat~ev|Peek Baccarat~ev|Fan Tan~ev|Easy Blackjack~ev|Infinite Bet Stacker Blackjack~ev|Infinite Fun Fun 21 Blackjack~ev|Blackjack Party~ev|Football Studio Dice~ev|Extra Chilli Epic Spins~ev|MONOPOLY Big Baller~ev|Lightning Dice~ev|Live Craps~ev"],
    fish: [1854, "Jackpot Fishing~ji|Royal Fishing~ji|Cai Shen Fishing Jackpot~jd|Mega Fishing~ji|Happy Fishing~ji|Cai Shen Fishing~jd|Ocean King Jackpot~ji|Bombing Fishing~ji|Dragon of Demons~jd|All-Star Fishing~ji|Jackpot Fishing 2~ji|Fishing Disco~jd|Dragon Fortune~ji|Boom Legend~ji|Shade Dragons Fishing~jd|Dinosaur Tycoon~ji|Dinosaur Tycoon II~ji|Fishing Yilufa~jd|Dragon Treasure~ji|Secret Treasure~ji|Fighter Fire~jd|Fortune King Jackpot~ji|Fortune Zombie~ji|Spirit Tide Legend~jd|Circus Jackpot~ji|Dragon Master~jd"],
    mini: [1880, "Crash X~tg|Go Rush~ji|Mines~tg|Crash Bonus~ji|Vortex~tg|Plinko~ji|AeroMasters~tg|Tower~ji|Plinko 3000~tg|HiLo~ji|Thimbles 10000~tg|Limbo~ji|Coin Prime XXL~tg|Wheel~ji|Chicken Pirate Route~tg|Mines Gold~ji|Kitty Rush~tg|Color Game~ji|Vault Express~tg|Crash Goal~ji|Turbo Keno~tg|Chicken Dash 10000~ji|Chicken Zap!~tg|Keno~ji|Chicken Goal~tg|Frog Dash~ji|Vortex Power Kick~tg|Crash Cricket~ji|Tiki Coins~tg|Mines Grand~ji|Pinata Mines~tg|Plinko Football~ji|Teen Patti 20-20~tg|Crash Touchdown~ji|Chu Wow 1000~tg|Cash Stack~ji|Cloud Piggies~tg|Thai Hilo~ji|Lucky Mango Mama~tg|Crash Trader~ji|Jewel Clicker: Rockageddon~tg|Crash Fruit~ji|Coin Prime Lucky Stepper~tg|Mines Football~ji|Vortex 2 Xmas~tg"]
  };
  var STUDIOS = { pg: 'PG Soft', yb: 'Yellow Bat', am: 'Askmeslot', hs: 'Hacksaw Gaming', ev: 'Evolution', tg: 'Turbo Games', ji: 'JILI', jd: 'JDB' };
  var games = { all: [], byName: {} };
  Object.keys(CATALOG).forEach(function (cat) {
    games[cat] = CATALOG[cat][1].split('|').map(function (row, i) {
      var f = row.split('~'), slug = f[0].toLowerCase().replace(/'/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      var g = { id: cat + '-' + slug, name: f[0], studio: STUDIOS[f[1]], rtp: f[2] || '', cat: cat, img: ART + 'games/cms_v7_IMG' + (CATALOG[cat][0] + i) + '_' + slug + '.webp' };
      games.all.push(g);
      games.byName[g.name] = g;
      return g;
    });
  });
  games.hot = ['Mahjong Ways', 'Dragon Gems Mega Wheel', 'Fortune Tiger', 'Crazy Time', 'Sugar Crush 1000', 'Mega Fishing', 'Le Bandit', 'Lightning Roulette', 'Fortune Rabbit', 'Chicken Pirate Route'];
  window.CMS_GAMES = games;

  /* 熱門清單在前，其餘依分類輪流穿插，供「熱門／綜合」類網格使用 */
  (function (G) {
    var out = G.hot.map(function (n) { return G.byName[n]; });
    for (var i = 0; out.length < 48; i++) {
      [G.slot[i], G.live[i], G.mini[i], G.fish[i]].forEach(function (g) {
        if (g && out.indexOf(g) === -1 && out.length < 48) out.push(g);
      });
    }
    G.mix = out;
  })(window.CMS_GAMES);

  window.CMS_BANNERS = [
    { img: ART + 'tubi/cms_v7_IMG1453_jackpot-v2.webp',
      href: 'hot-games.html',
      title: { zh: '全站累積獎池', en: 'Site-wide jackpot', ko: '전체 누적 잭팟', th: 'แจ็กพอตสะสมทั้งเว็บ' },
      cta: { zh: '立即遊戲', en: 'Play now', ko: '지금 플레이', th: 'เล่นเลย' },
      amount: '₩ 3,284,917,402' },
    { img: ART + 'tubi/cms_v7_IMG1714_christmas-wish-full.webp',
      href: 'christmas-star.html',
      title: { zh: '聖誕星願：每天 3 次免費許願', en: 'Christmas Star: 3 free wishes every day', ko: '크리스마스 스타: 매일 무료 소원 3회', th: 'คริสต์มาส\u00A0ส\u2060ตาร์: อธิษฐานฟรีวันละ 3 ครั้ง' },
      cta: { zh: '參加活動', en: 'Join event', ko: '이벤트 참여', th: 'เข้าร่วมกิจกรรม' },
      sub: { zh: '集滿星光開出 EPIC 以上的隱藏獎品。', en: 'Collect starlight to unlock hidden prizes of EPIC and above.', ko: '별빛을 모아 EPIC 이상의 숨은 상품을 여세요.', th: 'สะสมแสงดาวเพื่อเปิดรางวัลลับระดับ EPIC ขึ้นไป' },
      eyebrow: { zh: '限時活動', en: 'Limited-time event', ko: '기간 한정 이벤트', th: 'กิจกรรมจำกัดเวลา' } },
    { img: ART + 'tubi/cms_v7_IMG1715_desert-genie-gift-full.webp',
      href: 'promotion.html',
      title: { zh: '每週加碼優惠', en: 'Weekly bonus offers', ko: '주간 보너스 혜택', th: 'โบนัส\u200Bประจำสัปดาห์' },
      cta: { zh: '查看獎勵', en: 'View Bonuses', ko: '보너스 보기', th: 'ดูโบนัส' },
      sub: { zh: '儲值紅利、返水與免費旋轉', en: 'Deposit bonuses, cashback and free spins', ko: '충전 보너스, 캐시백, 무료 스핀', th: 'โบนัสเติมเงิน เงินคืน และฟรีสปิน' } },
    { img: ART + 'tubi/cms_v7_IMG1716_cosmic-card-pack-full.webp',
      href: 'mall.html',
      title: { zh: '點數商城：加購抽獎', en: 'Points Mall: extra draws', ko: '포인트 몰: 추가 뽑기', th: 'ร้านแต้ม: ซื้อสิทธิ์สุ่มเพิ่ม' },
      cta: { zh: '進入商城', en: 'Go to mall', ko: '몰 입장', th: 'เข้าร้านค้า' },
      sub: { zh: '用點數換抽獎次數，加購越多送越多', en: 'Trade points for draws. The more you buy, the more you get.', ko: '포인트로 뽑기 횟수를 교환하세요. 많이 살수록 더 드려요.', th: 'แลกแต้มเป็นสิทธิ์จับรางวัล ซื้อมากยิ่งได้มาก' } }
  ];
})();
