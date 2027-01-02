// 順風順水（pppchin10）專屬原創 SVG 視覺圖解引擎 v2.0
// 共涵蓋 42 則風水禁忌（含禁忌／化解雙態切換）＋ 全景互動導覽圖 ＋ 四象方位圖
(function () {
  const C = {
    bgIndoor: '#faf6ee',
    bgOutdoor: '#edf5f4',
    wall: '#2b3d42',
    wallSoft: '#4f6870',
    houseFill: '#fffdf8',
    houseRoof: '#1c5d6b',
    houseRoof2: '#7a8f96',
    road: '#6b7a80',
    roadLine: '#f6e7c1',
    water: '#6bb8d6',
    sha: '#cf3434',
    shaSoft: 'rgba(207, 52, 52, 0.14)',
    ok: '#1c8759',
    okSoft: 'rgba(28, 135, 89, 0.16)',
    wood: '#c88d52',
    woodDark: '#8c5a2b',
    bed: '#d7e7ec',
    bedPillow: '#ffffff',
    fire: '#e55c2e',
    gold: '#d4a045',
    plant: '#2f8c56',
    plantLight: '#59b57d',
    ink: '#1f3339',
    muted: '#5d737a'
  };

  function defs(uid) {
    return `<defs>
      <marker id="ar-${uid}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
        <path d="M1,1.5 L9,5 L1,8.5 Z" fill="${C.sha}"/>
      </marker>
      <marker id="ao-${uid}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
        <path d="M1,1.5 L9,5 L1,8.5 Z" fill="${C.ok}"/>
      </marker>
      <pattern id="beam-${uid}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="8" height="8" fill="#d9c6a5"/>
        <line x1="0" y1="0" x2="0" y2="8" stroke="#9e7f52" stroke-width="2.5"/>
      </pattern>
    </defs>`;
  }

  function wrap(uid, bg, body, badgeText, isRemedy) {
    const badgeColor = isRemedy ? C.ok : C.sha;
    const badgeBg = isRemedy ? '#e7f7ef' : '#fdecec';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 220" role="img" aria-label="${badgeText}">
      ${defs(uid)}
      <rect width="360" height="220" rx="12" fill="${bg}"/>
      ${body}
      <g transform="translate(10,10)">
        <rect x="0" y="0" width="${Math.min(268, Math.round(badgeText.length * 12.2 + 22))}" height="24" rx="12" fill="${badgeBg}" stroke="${badgeColor}" stroke-width="1.2"/>
        <text x="11" y="16" font-size="11.2" font-weight="700" fill="${badgeColor}" font-family="Noto Sans TC, Microsoft JhengHei, sans-serif">${badgeText}</text>
      </g>
    </svg>`;
  }

  const txt = (x, y, s, size = 11, color = C.ink, anchor = 'middle', weight = 700) =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${color}" font-family="Noto Sans TC, Microsoft JhengHei, sans-serif">${s}</text>`;

  const shaArrow = (uid, x1, y1, x2, y2, dash = '6,4') =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.sha}" stroke-width="3" stroke-dasharray="${dash}" marker-end="url(#ar-${uid})"/>`;

  const okArrow = (uid, x1, y1, x2, y2) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.ok}" stroke-width="2.8" marker-end="url(#ao-${uid})"/>`;

  const houseTop = (x, y, w, h, label = '自家', accent = C.houseRoof) => `
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${C.houseFill}" stroke="${accent}" stroke-width="2.5"/>
    <rect x="${x}" y="${y}" width="${w}" height="10" rx="2" fill="${accent}"/>
    ${label ? txt(x + w / 2, y + h / 2 + 6, label, 12, accent) : ''}
  `;

  const plant = (cx, cy, r = 11) => `
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.plant}" opacity="0.92"/>
    <circle cx="${cx - r * 0.35}" cy="${cy - r * 0.2}" r="${r * 0.55}" fill="${C.plantLight}"/>
    <circle cx="${cx + r * 0.3}" cy="${cy + r * 0.25}" r="${r * 0.45}" fill="#1f6e42"/>
  `;

  const screen = (x, y, w, h, label = '屏風') => `
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${C.ok}" stroke="#125e3c" stroke-width="1.5"/>
    ${label ? txt(x + w / 2, y - 5, label, 10, C.ok) : ''}
  `;

  const roomBox = (x = 46, y = 34, w = 268, h = 166) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${C.houseFill}" stroke="${C.wall}" stroke-width="4"/>`;

  const bedIcon = (x, y, w, h, horiz = false) => horiz
    ? `<g>
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${C.bed}" stroke="${C.wallSoft}" stroke-width="2"/>
        <rect x="${x}" y="${y}" width="10" height="${h}" rx="2" fill="${C.woodDark}"/>
        <rect x="${x + 14}" y="${y + 7}" width="16" height="${h / 2 - 10}" rx="4" fill="${C.bedPillow}" stroke="#a7c0c8"/>
        <rect x="${x + 14}" y="${y + h / 2 + 3}" width="16" height="${h / 2 - 10}" rx="4" fill="${C.bedPillow}" stroke="#a7c0c8"/>
        ${txt(x + w * 0.62, y + h / 2 + 4, '睡床', 11, C.ink)}
      </g>`
    : `<g>
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${C.bed}" stroke="${C.wallSoft}" stroke-width="2"/>
        <rect x="${x}" y="${y}" width="${w}" height="10" rx="2" fill="${C.woodDark}"/>
        <rect x="${x + 8}" y="${y + 14}" width="${w / 2 - 12}" height="16" rx="4" fill="${C.bedPillow}" stroke="#a7c0c8"/>
        <rect x="${x + w / 2 + 4}" y="${y + 14}" width="${w / 2 - 12}" height="16" rx="4" fill="${C.bedPillow}" stroke="#a7c0c8"/>
        ${txt(x + w / 2, y + h * 0.68, '睡床', 11, C.ink)}
      </g>`;

  const stoveIcon = (x, y, w = 52, h = 34) => `
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#fff3ee" stroke="${C.fire}" stroke-width="2"/>
    <circle cx="${x + w * 0.32}" cy="${y + h * 0.52}" r="7" fill="none" stroke="${C.fire}" stroke-width="2"/>
    <circle cx="${x + w * 0.7}" cy="${y + h * 0.52}" r="7" fill="none" stroke="${C.fire}" stroke-width="2"/>
    <circle cx="${x + w * 0.32}" cy="${y + h * 0.52}" r="2.5" fill="${C.fire}"/>
    <circle cx="${x + w * 0.7}" cy="${y + h * 0.52}" r="2.5" fill="${C.fire}"/>
  `;

  const sinkIcon = (x, y, w = 48, h = 34) => `
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#eaf6fb" stroke="#2d89b5" stroke-width="2"/>
    <rect x="${x + 7}" y="${y + 7}" width="${w - 14}" height="${h - 14}" rx="4" fill="#cde8f5" stroke="#2d89b5" stroke-width="1.3"/>
    <circle cx="${x + w / 2}" cy="${y + h / 2}" r="2.5" fill="#2d89b5"/>
  `;

  const toiletIcon = (cx, cy) => `
    <rect x="${cx - 12}" y="${cy - 18}" width="24" height="9" rx="2" fill="#e5eff2" stroke="${C.wallSoft}" stroke-width="1.6"/>
    <ellipse cx="${cx}" cy="${cy + 1}" rx="11" ry="13" fill="#ffffff" stroke="${C.wallSoft}" stroke-width="1.8"/>
    <ellipse cx="${cx}" cy="${cy + 1}" rx="6.5" ry="8" fill="#d9eef5"/>
  `;

  const doorMark = (x, y, w, label = '大門', color = C.woodDark) => `
    <rect x="${x}" y="${y - 3}" width="${w}" height="6" fill="${color}" rx="1.5"/>
    ${label ? txt(x + w / 2, y + 16, label, 10.5, color) : ''}
  `;

  // 42 則專屬圖解建構表
  const DRAWERS = {
    // 1. 座落大環境
    'macro-road-clash': (u, r) => wrap(u, C.bgOutdoor, `
      <rect x="30" y="135" width="300" height="36" fill="${C.road}"/>
      <rect x="158" y="135" width="44" height="85" fill="${C.road}"/>
      <line x1="35" y1="153" x2="325" y2="153" stroke="${C.roadLine}" stroke-width="2" stroke-dasharray="10,8"/>
      <line x1="180" y1="155" x2="180" y2="218" stroke="${C.roadLine}" stroke-width="2" stroke-dasharray="8,6"/>
      ${houseTop(135, 42, 90, 62, '自家住宅')}
      <rect x="167" y="101" width="26" height="6" fill="${C.woodDark}"/>
      ${!r ? `
        ${shaArrow(u, 180, 210, 180, 112)}
        ${txt(245, 194, '直路車流・風煞直衝', 11, C.sha)}
      ` : `
        <rect x="128" y="116" width="104" height="10" rx="4" fill="${C.ok}"/>
        ${plant(136, 121, 8)}${plant(158, 121, 8)}${plant(180, 121, 8)}${plant(202, 121, 8)}${plant(224, 121, 8)}
        <rect x="223" y="65" width="6" height="22" fill="${C.ok}"/>
        ${okArrow(u, 255, 76, 232, 76)}
        ${txt(275, 62, '改側門＋綠籬緩衝', 10.5, C.ok)}
      `}
    `, r ? '✅ 矮牆綠籬＋改側門' : '❌ 直路正衝大門', r),

    'macro-reverse-bow': (u, r) => wrap(u, C.bgOutdoor, `
      <path d="M 18 190 Q 180 78 342 190" fill="none" stroke="${C.road}" stroke-width="34"/>
      <path d="M 18 190 Q 180 78 342 190" fill="none" stroke="${C.roadLine}" stroke-width="2" stroke-dasharray="10,8"/>
      ${houseTop(138, 36, 84, 52, '自家（外側）')}
      ${txt(180, 198, '弧形彎道／高架（玉帶內側在下方）', 10.5, C.muted)}
      ${!r ? `
        <path d="M 110 112 Q 180 86 250 112" fill="none" stroke="${C.sha}" stroke-width="3" stroke-dasharray="6,4"/>
        ${shaArrow(u, 180, 118, 180, 94)}
        ${txt(285, 72, '反弓如鐮刀切過', 11, C.sha)}
      ` : `
        ${plant(132, 100, 9)}${plant(156, 95, 9)}${plant(180, 93, 9)}${plant(204, 95, 9)}${plant(228, 100, 9)}
        ${txt(285, 72, '圓葉綠籬柔化緩衝', 11, C.ok)}
      `}
    `, r ? '✅ 退縮種植圓葉綠籬' : '❌ 彎道外側反弓煞', r),

    'macro-scissors': (u, r) => wrap(u, C.bgOutdoor, `
      <polygon points="180,210 38,30 78,30 180,162 282,30 322,30" fill="${C.road}"/>
      <line x1="58" y1="32" x2="180" y2="186" stroke="${C.roadLine}" stroke-width="2" stroke-dasharray="8,6"/>
      <line x1="302" y1="32" x2="180" y2="186" stroke="${C.roadLine}" stroke-width="2" stroke-dasharray="8,6"/>
      ${!r ? `
        <polygon points="180,148 128,44 232,44" fill="${C.houseFill}" stroke="${C.sha}" stroke-width="2.5"/>
        ${txt(180, 82, '銳角屋宅', 11.5, C.sha)}
        ${shaArrow(u, 108, 130, 150, 100)}
        ${shaArrow(u, 252, 130, 210, 100)}
        ${txt(180, 206, '兩路夾角小於 90° 如剪刀', 10.5, C.sha)}
      ` : `
        <rect x="136" y="42" width="88" height="62" rx="4" fill="${C.houseFill}" stroke="${C.ok}" stroke-width="2.5"/>
        ${txt(180, 76, '方正退縮區', 11, C.ok)}
        <path d="M 152 108 Q 180 144 208 108 Z" fill="${C.okSoft}" stroke="${C.ok}" stroke-width="2"/>
        ${plant(180, 118, 9)}
        ${txt(180, 206, '尖角改圓弧花台・室內拉方正', 10.5, C.ok)}
      `}
    `, r ? '✅ 尖角退縮作圓弧花台' : '❌ Y字銳角剪刀夾屋', r),

    'macro-yin-yang-extreme': (u, r) => wrap(u, C.bgOutdoor, `
      <rect x="26" y="64" width="84" height="92" rx="6" fill="#e6e2ec" stroke="#6c5f80" stroke-width="2"/>
      ${txt(68, 96, '醫院／墓地', 11, '#584b6b')}
      ${txt(68, 116, '（獨陰過重）', 10, '#6c5f80')}
      <rect x="250" y="64" width="84" height="92" rx="6" fill="#fce9dc" stroke="#c85c28" stroke-width="2"/>
      ${txt(292, 96, '廟宇／電塔', 11, '#b34c1c')}
      ${txt(292, 116, '（孤陽過烈）', 10, '#c85c28')}
      ${houseTop(140, 72, 80, 76, '自家住宅')}
      ${!r ? `
        ${shaArrow(u, 112, 110, 136, 110)}
        ${shaArrow(u, 248, 110, 224, 110)}
        ${txt(180, 184, '過陰寒濕或過陽喧噪皆難休養', 11, C.sha)}
      ` : `
        <rect x="132" y="64" width="96" height="92" rx="10" fill="none" stroke="${C.ok}" stroke-width="2.5" stroke-dasharray="5,3"/>
        ${plant(134, 110, 8)}${plant(226, 110, 8)}
        ${txt(180, 184, '氣密窗＋柔光暖燈＋綠植隔絕調氣', 11, C.ok)}
      `}
    `, r ? '✅ 氣密窗＋暖燈綠植調和' : '❌ 緊鄰獨陰／孤陽設施', r),

    'macro-lone-peak': (u, r) => wrap(u, C.bgOutdoor, `
      <line x1="20" y1="184" x2="340" y2="184" stroke="${C.wallSoft}" stroke-width="2"/>
      <rect x="36" y="138" width="38" height="46" fill="#c7d5d9" stroke="${C.wallSoft}"/>
      <rect x="86" y="42" width="44" height="142" fill="${C.houseFill}" stroke="${C.houseRoof}" stroke-width="2.5"/>
      ${txt(108, 115, '孤峰', 11, C.houseRoof)}
      <rect x="140" y="142" width="32" height="42" fill="#c7d5d9" stroke="${C.wallSoft}"/>
      <rect x="206" y="46" width="38" height="138" fill="#a8bcc2" stroke="${C.wallSoft}" stroke-width="1.8"/>
      <rect x="292" y="46" width="38" height="138" fill="#a8bcc2" stroke="${C.wallSoft}" stroke-width="1.8"/>
      <rect x="248" y="120" width="40" height="64" fill="${C.houseFill}" stroke="${C.houseRoof}" stroke-width="2.5"/>
      ${txt(268, 156, '凹風', 11, C.houseRoof)}
      ${!r ? `
        ${shaArrow(u, 44, 68, 82, 68)}
        ${shaArrow(u, 174, 68, 134, 68)}
        ${shaArrow(u, 268, 56, 268, 114)}
        ${txt(180, 204, '左：孤高受風無靠 ｜ 右：兩高夾低壓迫', 10.5, C.sha)}
      ` : `
        <rect x="82" y="40" width="52" height="144" rx="4" fill="none" stroke="${C.ok}" stroke-width="2" stroke-dasharray="4,3"/>
        <circle cx="268" cy="108" r="10" fill="${C.okSoft}" stroke="${C.ok}" stroke-width="2"/>
        ${txt(268, 112, '光', 10, C.ok)}
        ${txt(180, 204, '抗風氣密窗＋補光除濕・室內背靠實牆', 10.5, C.ok)}
      `}
    `, r ? '✅ 防風氣密＋補光補靠山' : '❌ 孤峰受風・兩高夾低', r),

    'macro-front-high-back-low': (u, r) => wrap(u, C.bgOutdoor, `
      <polygon points="20,185 170,130 340,185" fill="#d9e5df" opacity="0.5"/>
      <line x1="20" y1="126" x2="340" y2="178" stroke="${C.wallSoft}" stroke-width="2.5"/>
      <rect x="52" y="42" width="66" height="94" fill="#9fb4ba" stroke="${C.wall}" stroke-width="2"/>
      ${txt(85, 92, '前方高樓', 11, '#fff')}
      <rect x="160" y="96" width="76" height="58" fill="${C.houseFill}" stroke="${C.houseRoof}" stroke-width="2.5"/>
      ${txt(198, 128, '自家', 12, C.houseRoof)}
      ${txt(292, 148, '後方低陷空曠', 10.5, C.muted)}
      ${!r ? `
        ${shaArrow(u, 124, 72, 156, 105)}
        ${shaArrow(u, 240, 126, 288, 156)}
        ${txt(180, 204, '前擋採光壓迫・後空無依靠', 11, C.sha)}
      ` : `
        <rect x="238" y="96" width="12" height="58" rx="3" fill="${C.ok}"/>
        ${txt(292, 118, '後牆掛高山圖補靠山', 10, C.ok)}
        ${txt(180, 204, '室內淺色提亮＋後牆補靠山意象', 11, C.ok)}
      `}
    `, r ? '✅ 後牆補靠山＋室內補亮' : '❌ 前高後低・前阻後空', r),

    'macro-no-mingtang': (u, r) => wrap(u, C.bgOutdoor, `
      <rect x="46" y="42" width="110" height="136" fill="#8b9ea4" stroke="${C.wall}" stroke-width="2.5"/>
      ${txt(101, 114, '緊貼高牆／鄰棟', 11.5, '#fff')}
      <rect x="180" y="66" width="124" height="112" fill="${C.houseFill}" stroke="${C.houseRoof}" stroke-width="2.5"/>
      ${txt(242, 122, '自家住宅', 12, C.houseRoof)}
      <rect x="177" y="102" width="6" height="32" fill="${C.woodDark}"/>
      ${!r ? `
        ${shaArrow(u, 160, 118, 174, 118)}
        ${txt(168, 56, '間距極窄', 10.5, C.sha)}
        ${txt(180, 202, '開門見壁・缺乏明堂採光與對流', 11, C.sha)}
      ` : `
        <rect x="156" y="54" width="7" height="114" fill="${C.plantLight}"/>
        <rect x="188" y="88" width="44" height="62" rx="4" fill="${C.okSoft}" stroke="${C.ok}" stroke-width="1.6"/>
        ${txt(210, 122, '內明堂', 10.5, C.ok)}
        ${txt(180, 202, '對牆淺色綠化＋玄關留白造內明堂', 11, C.ok)}
      `}
    `, r ? '✅ 營造明亮內明堂＋牆面綠化' : '❌ 屋前緊貼高牆無明堂', r),

    'macro-cutting-water': (u, r) => wrap(u, C.bgOutdoor, `
      <rect x="115" y="44" width="130" height="86" fill="${C.houseFill}" stroke="${C.houseRoof}" stroke-width="2.5"/>
      ${txt(180, 88, '住宅大樓', 12, C.houseRoof)}
      <path d="M 20 144 Q 90 132 180 144 T 340 144 L 340 178 Q 250 166 180 178 T 20 178 Z" fill="${C.water}" opacity="0.8"/>
      <rect x="148" y="114" width="64" height="22" rx="3" fill="${C.road}"/>
      ${txt(180, 129, '車道／軌道', 10, '#fff')}
      ${!r ? `
        ${shaArrow(u, 70, 158, 145, 158)}
        ${shaArrow(u, 180, 136, 180, 102)}
        ${txt(180, 202, '湍水貼屋腳或車道震動直穿樓底', 11, C.sha)}
      ` : `
        <rect x="118" y="102" width="124" height="8" rx="2" fill="${C.ok}"/>
        ${txt(180, 202, '減震隔音墊＋主臥避開車道正上方', 11, C.ok)}
      `}
    `, r ? '✅ 鋪減震墊＋主臥避車道上方' : '❌ 割腳水・車道穿屋底', r),

    // 2. 室外形煞
    'outdoor-sky-chop': (u, r) => wrap(u, C.bgOutdoor, `
      <rect x="44" y="34" width="122" height="72" fill="#90a5ac" stroke="${C.wall}" stroke-width="2"/>
      ${txt(105, 74, '高樓 A', 12, '#fff')}
      <rect x="194" y="34" width="122" height="72" fill="#90a5ac" stroke="${C.wall}" stroke-width="2"/>
      ${txt(255, 74, '高樓 B', 12, '#fff')}
      ${houseTop(120, 146, 120, 56, '自家陽台／主窗')}
      ${!r ? `
        <rect x="168" y="34" width="24" height="110" fill="${C.shaSoft}"/>
        ${shaArrow(u, 180, 40, 180, 140)}
        ${txt(264, 130, '狹縫強風如刀劈', 10.5, C.sha)}
      ` : `
        <rect x="136" y="138" width="88" height="8" rx="3" fill="${C.ok}"/>
        ${plant(152, 138, 8)}${plant(180, 138, 9)}${plant(208, 138, 8)}
        ${txt(272, 130, '氣密窗＋茂密盆栽擋縫', 10, C.ok)}
      `}
    `, r ? '✅ 氣密窗＋高大盆栽遮縫' : '❌ 兩樓窄縫直劈（天斬煞）', r),

    'outdoor-wall-blade': (u, r) => wrap(u, C.bgOutdoor, `
      <rect x="42" y="34" width="136" height="64" fill="#90a5ac" stroke="${C.wall}" stroke-width="2"/>
      ${txt(110, 70, '鄰棟大樓', 12, '#fff')}
      <line x1="178" y1="34" x2="178" y2="98" stroke="${C.sha}" stroke-width="4"/>
      ${houseTop(134, 140, 140, 60, '自家（被牆緣切中）')}
      ${!r ? `
        ${shaArrow(u, 178, 98, 178, 138)}
        ${txt(252, 118, '牆面垂直切向住家', 10.5, C.sha)}
      ` : `
        ${plant(164, 134, 9)}${plant(182, 134, 10)}${plant(200, 134, 9)}
        ${txt(262, 118, '柔紗簾＋圓葉植栽化銳', 10.5, C.ok)}
      `}
    `, r ? '✅ 圓葉植栽＋柔紗簾緩衝' : '❌ 鄰牆垂直切入（壁刀煞）', r),

    'outdoor-centipede': (u, r) => wrap(u, C.bgOutdoor, `
      ${houseTop(28, 56, 110, 126, '自家窗戶')}
      <rect x="135" y="84" width="6" height="64" fill="#5da7c7"/>
      <line x1="250" y1="36" x2="250" y2="194" stroke="#4d5c61" stroke-width="6"/>
      <line x1="214" y1="62" x2="286" y2="62" stroke="#4d5c61" stroke-width="3.5"/>
      <line x1="214" y1="88" x2="286" y2="88" stroke="#4d5c61" stroke-width="3.5"/>
      <line x1="214" y1="114" x2="286" y2="114" stroke="#4d5c61" stroke-width="3.5"/>
      <line x1="214" y1="140" x2="286" y2="140" stroke="#4d5c61" stroke-width="3.5"/>
      <line x1="214" y1="166" x2="286" y2="166" stroke="#4d5c61" stroke-width="3.5"/>
      ${txt(296, 198, '電線桿／排管陣', 10.5, C.muted)}
      ${!r ? `
        ${shaArrow(u, 210, 114, 146, 114)}
        ${txt(180, 48, '百足雜亂管線直對窗', 11, C.sha)}
      ` : `
        <rect x="148" y="76" width="12" height="78" rx="3" fill="${C.ok}"/>
        ${plant(168, 114, 10)}
        ${txt(198, 48, '木百葉格柵＋綠植遮景隔熱', 10.5, C.ok)}
      `}
    `, r ? '✅ 木百葉格柵＋窗台綠植' : '❌ 密集管線對窗（蜈蚣煞）', r),

    'outdoor-peeping': (u, r) => wrap(u, C.bgOutdoor, `
      <line x1="20" y1="184" x2="340" y2="184" stroke="${C.wallSoft}" stroke-width="2"/>
      <rect x="34" y="80" width="84" height="104" fill="${C.houseFill}" stroke="${C.houseRoof}" stroke-width="2.5"/>
      ${txt(76, 134, '自家', 12, C.houseRoof)}
      <rect x="236" y="64" width="44" height="44" rx="4" fill="#d98972" stroke="${C.sha}" stroke-width="2"/>
      ${txt(258, 82, '探頭', 10.5, '#fff')}
      <rect x="184" y="96" width="124" height="88" fill="#9fb4ba" stroke="${C.wall}" stroke-width="2"/>
      ${txt(246, 144, '前方建物', 11.5, '#fff')}
      ${!r ? `
        ${shaArrow(u, 234, 80, 124, 108)}
        ${txt(176, 62, '屋後冒出矮頭如窺探', 10.5, C.sha)}
      ` : `
        <rect x="120" y="90" width="8" height="44" rx="2" fill="${C.ok}"/>
        ${plant(134, 120, 9)}
        ${txt(184, 62, '單向透視捲簾＋強化門窗防盜', 10.5, C.ok)}
      `}
    `, r ? '✅ 透視捲簾＋防盜與窗台綠植' : '❌ 屋後冒頭窺探（探頭煞）', r),

    'outdoor-sharp-corner': (u, r) => wrap(u, C.bgOutdoor, `
      <polygon points="34,46 154,114 34,174" fill="#a2b5bc" stroke="${C.wall}" stroke-width="2"/>
      ${txt(74, 114, '鄰屋尖角', 11, '#fff')}
      <rect x="224" y="62" width="102" height="108" fill="${C.houseFill}" stroke="${C.houseRoof}" stroke-width="2.5"/>
      ${txt(275, 116, '自家門窗', 11.5, C.houseRoof)}
      <rect x="221" y="96" width="6" height="36" fill="#5da7c7"/>
      ${!r ? `
        ${shaArrow(u, 156, 114, 214, 114)}
        ${txt(186, 52, '銳角直射或對大型水塔', 11, C.sha)}
      ` : `
        ${plant(204, 102, 10)}${plant(204, 126, 10)}
        ${txt(196, 52, '圓葉盆栽＋百葉簾化尖為圓', 10.5, C.ok)}
      `}
    `, r ? '✅ 圓葉綠植＋木百葉柔化' : '❌ 屋角尖射・對水塔藥壺', r),

    'outdoor-glare': (u, r) => wrap(u, C.bgOutdoor, `
      <circle cx="64" cy="48" r="18" fill="#f5b841"/>
      <rect x="28" y="96" width="88" height="90" fill="#bce0f2" stroke="#367a99" stroke-width="2.5"/>
      <line x1="28" y1="126" x2="116" y2="126" stroke="#367a99" stroke-width="1.2"/>
      <line x1="28" y1="156" x2="116" y2="156" stroke="#367a99" stroke-width="1.2"/>
      ${txt(72, 146, '玻璃帷幕／看板', 10, '#1f4f66')}
      <rect x="222" y="76" width="108" height="110" fill="${C.houseFill}" stroke="${C.houseRoof}" stroke-width="2.5"/>
      ${txt(276, 134, '自家臥室', 11.5, C.houseRoof)}
      <line x1="64" y1="68" x2="96" y2="116" stroke="#f5a623" stroke-width="2.5" stroke-dasharray="5,3"/>
      ${!r ? `
        ${shaArrow(u, 118, 126, 218, 126)}
        ${txt(172, 92, '強光／霓虹直射入室', 10.5, C.sha)}
      ` : `
        <rect x="218" y="94" width="10" height="68" rx="3" fill="${C.ok}"/>
        ${plant(204, 134, 9)}
        ${txt(176, 92, '防眩貼膜＋95%全遮光簾', 10.5, C.ok)}
      `}
    `, r ? '✅ 防眩隔熱膜＋全遮光窗簾' : '❌ 玻璃反光・霓虹光煞', r),

    'outdoor-viaduct': (u, r) => wrap(u, C.bgOutdoor, `
      <rect x="208" y="42" width="118" height="156" fill="${C.houseFill}" stroke="${C.houseRoof}" stroke-width="2.5"/>
      <line x1="208" y1="94" x2="326" y2="94" stroke="#d5e2e6" stroke-width="1.5"/>
      <line x1="208" y1="146" x2="326" y2="146" stroke="#d5e2e6" stroke-width="1.5"/>
      ${txt(267, 74, '高樓層', 10.5, C.muted)}
      ${txt(267, 124, '平齊受煞樓層', 10.5, C.houseRoof)}
      <rect x="22" y="106" width="166" height="24" rx="3" fill="${C.road}"/>
      <rect x="52" y="130" width="16" height="68" fill="#88989e"/>
      <rect x="136" y="130" width="16" height="68" fill="#88989e"/>
      ${txt(104, 122, '高架橋／捷運軌道', 10.5, '#fff')}
      ${!r ? `
        ${shaArrow(u, 188, 118, 206, 118)}
        ${txt(106, 86, '噪音・廢氣・震動攔腰切', 10.5, C.sha)}
      ` : `
        <rect x="202" y="98" width="9" height="44" rx="2" fill="${C.ok}"/>
        ${txt(106, 86, '雙層隔音氣密窗＋全熱清淨機', 10.5, C.ok)}
      `}
    `, r ? '✅ 雙層氣密隔音＋空氣清淨' : '❌ 高架攔腰橫切（穿心煞）', r),

    'outdoor-pole-tree': (u, r) => wrap(u, C.bgOutdoor, `
      ${houseTop(92, 42, 176, 94, r ? '' : '自家正門面')}
      <rect x="160" y="132" width="40" height="7" fill="${C.woodDark}"/>
      ${!r ? `
        ${txt(180, 124, '大門正中', 10, C.woodDark)}
        <circle cx="180" cy="176" r="14" fill="#5e6b70" stroke="${C.sha}" stroke-width="2.5"/>
        ${txt(180, 180, '桿', 11, '#fff')}
        ${shaArrow(u, 180, 160, 180, 142)}
        ${txt(274, 176, '電桿／路燈正對門心', 10, C.sha)}
      ` : `
        ${txt(180, 74, '自家正門面', 11.5, C.houseRoof)}
        <rect x="150" y="106" width="60" height="9" rx="3" fill="${C.ok}"/>
        ${txt(180, 99, '門內玄關屏風', 9.5, C.ok)}
        <circle cx="180" cy="126" r="5" fill="#f7c95c" stroke="${C.ok}"/>
        ${plant(134, 154, 11)}${plant(226, 154, 11)}
        <circle cx="180" cy="180" r="11" fill="#88989e"/>
        ${txt(180, 184, '桿', 9.5, '#fff')}
        ${txt(288, 158, '兩側圓葉盆栽', 9.5, C.ok)}
        ${txt(180, 208, '申請移桿／門內屏風＋兩側綠植＋暖燈', 9.8, C.ok)}
      `}
    `, r ? '✅ 屏風＋兩側綠植＋暖燈化煞' : '❌ 電桿路燈大樹正對門心', r),

    // 3. 室內格局
    'indoor-through-hall': (u, r) => wrap(u, C.bgIndoor, `
      ${roomBox()}
      ${doorMark(152, 200, 56, '大門')}
      <rect x="144" y="31" width="72" height="6" fill="#4fa3c7"/>
      ${txt(264, 26, '後門／大落地窗', 10.5, '#2b7a9e')}
      <rect x="64" y="88" width="52" height="68" rx="6" fill="#e5dfd3" stroke="${C.wallSoft}"/>
      ${txt(90, 126, '沙發', 10.5, C.muted)}
      ${!r ? `
        ${shaArrow(u, 180, 194, 180, 42)}
        ${txt(248, 120, '一箭穿心・財氣直洩', 11, C.sha)}
      ` : `
        ${screen(146, 152, 68, 10, '玄關屏風／霧玻璃')}
        <path d="M 180 194 L 180 172 Q 180 166 232 166 L 232 110 Q 232 94 180 94" fill="none" stroke="${C.ok}" stroke-width="2.6" marker-end="url(#ao-${u})"/>
        ${txt(258, 134, '氣流曲折聚客廳', 10.5, C.ok)}
      `}
    `, r ? '✅ 設玄關屏風讓氣流轉折聚財' : '❌ 大門直通後窗（穿堂煞）', r),

    'indoor-three-sights': (u, r) => wrap(u, C.bgIndoor, `
      ${roomBox()}
      ${doorMark(156, 200, 48, '大門')}
      ${stoveIcon(64, 52, 54, 34)}
      ${txt(91, 100, '開門見灶', 10, C.fire)}
      ${toiletIcon(180, 68)}
      ${txt(180, 100, '開門見廁', 10, C.wallSoft)}
      <rect x="242" y="52" width="54" height="10" rx="2" fill="#9ed5eb" stroke="#2c7ca0" stroke-width="1.8"/>
      ${txt(269, 80, '開門見鏡', 10, '#2c7ca0')}
      ${!r ? `
        ${shaArrow(u, 174, 192, 98, 105)}
        ${shaArrow(u, 180, 192, 180, 105)}
        ${shaArrow(u, 186, 192, 264, 86)}
        ${txt(180, 176, '進門直視灶・廁・鏡皆犯忌', 10.5, C.sha)}
      ` : `
        ${screen(134, 136, 92, 10, '玄關屏風／拉門遮擋')}
        <rect x="304" y="138" width="6" height="38" fill="${C.ok}"/>
        ${txt(268, 160, '鏡移側牆', 10, C.ok)}
        ${txt(180, 178, '屏風隔灶廁・鏡放側牆最安心', 10.5, C.ok)}
      `}
    `, r ? '✅ 屏風拉門遮蔽・鏡移側牆' : '❌ 開門直見灶・廁・鏡', r),

    'indoor-beam-overhead': (u, r) => wrap(u, C.bgIndoor, `
      ${roomBox()}
      <rect x="50" y="38" width="260" height="28" fill="url(#beam-${u})" stroke="#8c6c3e" stroke-width="2"/>
      ${txt(180, 56, '結構大橫樑', 11, '#5e431c')}
      ${!r ? `
        <rect x="116" y="42" width="128" height="44" rx="6" fill="#dfe8eb" stroke="${C.wallSoft}" stroke-width="2" opacity="0.9"/>
        ${txt(180, 74, '沙發／書桌正壓樑下', 10.5, C.sha)}
        ${shaArrow(u, 145, 58, 145, 96)}
        ${shaArrow(u, 215, 58, 215, 96)}
        ${txt(180, 154, '久坐壓迫感重・肩頸易緊繃', 11, C.sha)}
      ` : `
        <rect x="116" y="42" width="128" height="24" rx="3" fill="${C.okSoft}" stroke="${C.ok}" stroke-width="1.8"/>
        ${txt(180, 58, '樑下改做矮櫃', 10, C.ok)}
        <rect x="116" y="76" width="128" height="44" rx="6" fill="#dfe8eb" stroke="${C.ok}" stroke-width="2"/>
        ${txt(180, 102, '沙發前移完全避樑', 10.5, C.ok)}
        ${txt(180, 154, '加背櫃前移或以圓弧天花板修飾', 11, C.ok)}
      `}
    `, r ? '✅ 設背櫃讓沙發前移避樑' : '❌ 沙發／書桌正對橫樑壓頂', r),

    'indoor-door-clash': (u, r) => wrap(u, C.bgIndoor, `
      <rect x="26" y="44" width="114" height="136" fill="${C.houseFill}" stroke="${C.wall}" stroke-width="3"/>
      ${txt(83, 114, '房間 A／電梯', 11, C.ink)}
      <rect x="137" y="92" width="6" height="40" fill="${C.woodDark}"/>
      <rect x="220" y="44" width="114" height="136" fill="${C.houseFill}" stroke="${C.wall}" stroke-width="3"/>
      ${txt(277, 114, '房間 B／大門', 11, C.ink)}
      <rect x="217" y="92" width="6" height="40" fill="${C.woodDark}"/>
      ${!r ? `
        ${shaArrow(u, 148, 106, 212, 106)}
        ${shaArrow(u, 212, 120, 148, 120)}
        ${txt(180, 200, '兩門正對（鬥口煞）／門對電梯（開口煞）', 10.5, C.sha)}
      ` : `
        <rect x="229" y="84" width="8" height="56" rx="2" fill="${C.ok}"/>
        ${txt(264, 78, '門簾／玄關屏風', 10, C.ok)}
        ${txt(180, 200, '加設玄關屏風或過膝長門簾並常關門', 10.5, C.ok)}
      `}
    `, r ? '✅ 玄關屏風或長門簾常關' : '❌ 兩門正對・大門對電梯', r),

    'indoor-center-toilet': (u, r) => wrap(u, C.bgIndoor, `
      ${roomBox()}
      <line x1="135" y1="34" x2="135" y2="200" stroke="#c8d6d9" stroke-dasharray="4,4"/>
      <line x1="225" y1="34" x2="225" y2="200" stroke="#c8d6d9" stroke-dasharray="4,4"/>
      <line x1="46" y1="89" x2="314" y2="89" stroke="#c8d6d9" stroke-dasharray="4,4"/>
      <line x1="46" y1="145" x2="314" y2="145" stroke="#c8d6d9" stroke-dasharray="4,4"/>
      <rect x="137" y="91" width="86" height="52" fill="${r ? C.okSoft : C.shaSoft}" stroke="${r ? C.ok : C.sha}" stroke-width="2"/>
      ${toiletIcon(180, 117)}
      ${!r ? `
        ${shaArrow(u, 136, 117, 94, 117)}
        ${shaArrow(u, 224, 117, 266, 117)}
        ${shaArrow(u, 180, 90, 180, 56)}
        ${shaArrow(u, 180, 144, 180, 180)}
        ${txt(90, 64, '污濕氣擴散全室', 10, C.sha)}
      ` : `
        <circle cx="206" cy="103" r="8" fill="${C.ok}"/>
        ${txt(206, 107, '風', 9, '#fff')}
        ${plant(152, 105, 7)}
        ${txt(90, 64, '暖風乾燥＋乾濕分離', 10, C.ok)}
      `}
    `, r ? '✅ 強排乾燥＋綠植常關門' : '❌ 廁所位居房屋正中宮', r),

    'indoor-missing-corner': (u, r) => wrap(u, C.bgIndoor, `
      <polygon points="56,42 214,42 214,116 304,116 304,192 56,192" fill="${C.houseFill}" stroke="${C.wall}" stroke-width="3.5"/>
      <rect x="214" y="42" width="90" height="74" fill="${r ? C.okSoft : C.shaSoft}" stroke="${r ? C.ok : C.sha}" stroke-width="2" stroke-dasharray="6,4"/>
      ${txt(144, 146, '屋宅主體', 12, C.ink)}
      ${!r ? `
        ${txt(259, 82, '嚴重缺角', 11.5, C.sha)}
        ${txt(180, 210, '缺角逾 1/3 或呈手槍／菜刀異形', 10.5, C.sha)}
      ` : `
        <rect x="190" y="116" width="24" height="72" fill="${C.okSoft}" stroke="${C.ok}" stroke-width="1.8"/>
        ${txt(259, 82, '五行擺件補氣', 10.5, C.ok)}
        ${txt(180, 210, '室內櫃體拉齊方正＋缺角方位補氣', 10.5, C.ok)}
      `}
    `, r ? '✅ 櫃體拉齊方正＋方位補氣' : '❌ 嚴重缺角・異形不方正', r),

    'indoor-stair-clash': (u, r) => wrap(u, C.bgIndoor, `
      ${roomBox()}
      ${doorMark(154, 200, 52, '大門')}
      <rect x="148" y="48" width="64" height="86" fill="#ebe3d5" stroke="${C.wallSoft}" stroke-width="2"/>
      <line x1="148" y1="65" x2="212" y2="65" stroke="${C.wallSoft}"/>
      <line x1="148" y1="82" x2="212" y2="82" stroke="${C.wallSoft}"/>
      <line x1="148" y1="99" x2="212" y2="99" stroke="${C.wallSoft}"/>
      <line x1="148" y1="116" x2="212" y2="116" stroke="${C.wallSoft}"/>
      ${txt(180, 44, '向下直通樓梯', 10.5, C.wallSoft)}
      ${!r ? `
        ${shaArrow(u, 180, 62, 180, 192)}
        ${txt(264, 130, '捲簾水直瀉出門', 10.5, C.sha)}
      ` : `
        ${screen(140, 152, 80, 10, '玄關屏風＋盆栽攔氣')}
        ${plant(228, 157, 9)}
        ${txt(272, 130, '轉折緩衝安全聚財', 10, C.ok)}
      `}
    `, r ? '✅ 樓梯口設屏風與盆栽緩衝' : '❌ 向下樓梯直沖大門', r),

    'indoor-light-inverted': (u, r) => wrap(u, C.bgIndoor, `
      ${roomBox()}
      <line x1="184" y1="34" x2="184" y2="200" stroke="${C.wall}" stroke-width="3"/>
      ${!r ? `
        <rect x="48" y="36" width="134" height="162" fill="#8b9699" opacity="0.65"/>
        ${txt(115, 118, '陰暗無窗客廳', 11.5, '#fff')}
        <rect x="186" y="36" width="126" height="162" fill="#fff0b8"/>
        <circle cx="290" cy="64" r="14" fill="#f5a623"/>
        ${txt(249, 122, '過曝刺眼臥室', 11.5, C.sha)}
      ` : `
        <rect x="48" y="36" width="134" height="162" fill="#fff9e3"/>
        <circle cx="115" cy="74" r="14" fill="#f6c453"/>
        ${txt(115, 120, '借光補亮明廳', 11.5, C.ok)}
        <rect x="186" y="36" width="126" height="162" fill="#e6edf0"/>
        <rect x="306" y="54" width="6" height="116" fill="${C.ok}"/>
        ${txt(249, 120, '遮光柔靜暗房', 11.5, C.ok)}
      `}
    `, r ? '✅ 明廳補光借景＋暗房遮光' : '❌ 暗廳明房陰陽顛倒', r),

    // 4. 臥室睡床
    'bed-beam-overhead': (u, r) => wrap(u, C.bgIndoor, `
      ${roomBox()}
      <rect x="50" y="38" width="260" height="32" fill="url(#beam-${u})" stroke="#8c6c3e" stroke-width="2"/>
      ${txt(268, 58, '結構橫樑', 10.5, '#5e431c')}
      ${!r ? `
        ${bedIcon(130, 44, 100, 124)}
        ${shaArrow(u, 155, 52, 155, 86)}
        ${shaArrow(u, 205, 52, 205, 86)}
        ${txt(180, 188, '橫樑正壓床頭・易頭痛淺眠', 10.5, C.sha)}
      ` : `
        <rect x="122" y="38" width="116" height="32" rx="3" fill="${C.okSoft}" stroke="${C.ok}" stroke-width="2"/>
        ${txt(180, 58, '齊樑床頭收納櫃', 10.5, C.ok)}
        ${bedIcon(130, 72, 100, 114)}
        ${txt(274, 134, '枕頭前移避樑', 10, C.ok)}
      `}
    `, r ? '✅ 加齊樑床頭櫃讓床前移' : '❌ 橫樑正壓床頭／床身', r),

    'bed-no-backing': (u, r) => wrap(u, C.bgIndoor, `
      ${roomBox()}
      <rect x="126" y="31" width="108" height="7" fill="#5db4d9"/>
      ${txt(272, 26, '窗戶／廁所水管牆', 10, '#2b7a9e')}
      ${!r ? `
        ${bedIcon(130, 44, 100, 122)}
        ${shaArrow(u, 155, 24, 155, 58)}
        ${shaArrow(u, 205, 24, 205, 58)}
        ${txt(180, 188, '床頭背窗漏風／靠廁牆潮濕噪音', 10.5, C.sha)}
      ` : `
        ${bedIcon(52, 74, 122, 92, true)}
        ${okArrow(u, 202, 120, 178, 120)}
        ${txt(244, 124, '轉向穩靠實牆', 11, C.ok)}
        ${txt(244, 144, '或加厚床頭箱封風', 10, C.muted)}
      `}
    `, r ? '✅ 轉向穩靠實心乾燥牆面' : '❌ 床頭背窗懸空或靠廁牆', r),

    'bed-mirror': (u, r) => wrap(u, C.bgIndoor, `
      ${roomBox()}
      ${bedIcon(58, 72, 118, 90, true)}
      ${!r ? `
        <rect x="296" y="76" width="10" height="82" rx="2" fill="#9ed5eb" stroke="#267396" stroke-width="2"/>
        ${txt(274, 70, '全身鏡／電視', 10, '#267396')}
        ${shaArrow(u, 292, 117, 184, 117)}
        ${txt(236, 146, '半夜反影易驚魂', 10.5, C.sha)}
      ` : `
        <rect x="196" y="38" width="76" height="8" rx="2" fill="${C.ok}"/>
        ${txt(234, 60, '鏡移側牆／衣櫃內藏', 10.5, C.ok)}
        ${txt(244, 126, '床尾淨空安穩好眠', 10.5, C.ok)}
      `}
    `, r ? '✅ 鏡移側牆或收進衣櫃門內' : '❌ 鏡子／大螢幕正面照床', r),

    'bed-door-clash': (u, r) => wrap(u, C.bgIndoor, `
      ${roomBox()}
      ${doorMark(222, 200, 46, '房門／廁門')}
      ${!r ? `
        ${bedIcon(194, 46, 102, 114)}
        ${shaArrow(u, 245, 194, 245, 162)}
        ${txt(116, 118, '門洞氣流濕氣直衝床', 10.5, C.sha)}
      ` : `
        ${bedIcon(60, 50, 102, 114)}
        ${screen(184, 142, 76, 8, '屏風／長門簾')}
        ${txt(112, 184, '移床避開門軸線', 10.5, C.ok)}
      `}
    `, r ? '✅ 移床避開門軸＋加屏風門簾' : '❌ 房門／主臥廁門直沖床', r),

    'bed-chandelier-ac': (u, r) => wrap(u, C.bgIndoor, `
      ${roomBox()}
      <line x1="46" y1="168" x2="314" y2="168" stroke="${C.wallSoft}" stroke-width="1.5"/>
      <rect x="92" y="138" width="176" height="30" rx="5" fill="${C.bed}" stroke="${C.wallSoft}" stroke-width="2"/>
      <rect x="92" y="114" width="14" height="54" rx="2" fill="${C.woodDark}"/>
      <rect x="110" y="128" width="28" height="10" rx="4" fill="#fff" stroke="#a7c0c8"/>
      ${txt(196, 158, '睡床（側面剖視）', 10.5, C.ink)}
      ${!r ? `
        <line x1="184" y1="34" x2="184" y2="62" stroke="${C.sha}" stroke-width="2.5"/>
        <polygon points="158,62 210,62 198,82 170,82" fill="#f7c873" stroke="${C.sha}" stroke-width="2"/>
        ${txt(244, 72, '大吊燈／吊扇', 10, C.sha)}
        <rect x="52" y="48" width="46" height="20" rx="3" fill="#dcebf0" stroke="${C.sha}" stroke-width="1.8"/>
        ${txt(75, 62, '冷氣', 10, C.sha)}
        ${shaArrow(u, 82, 72, 118, 122)}
        ${shaArrow(u, 184, 86, 184, 132)}
      ` : `
        <rect x="158" y="36" width="52" height="8" rx="4" fill="${C.ok}"/>
        ${txt(184, 58, '輕薄平吸頂燈', 10, C.ok)}
        <rect x="262" y="54" width="46" height="18" rx="3" fill="${C.okSoft}" stroke="${C.ok}" stroke-width="1.8"/>
        ${txt(285, 67, '側牆冷氣', 9.5, C.ok)}
        ${okArrow(u, 260, 62, 224, 56)}
      `}
    `, r ? '✅ 改平薄吸頂燈・冷氣移側牆' : '❌ 吊燈壓床・冷氣直吹床頭', r),

    'bed-behind-stove-altar': (u, r) => wrap(u, C.bgIndoor, `
      ${roomBox()}
      <line x1="168" y1="34" x2="168" y2="200" stroke="${C.wall}" stroke-width="4"/>
      ${stoveIcon(100, 96, 62, 42)}
      ${txt(106, 78, '廚房爐灶／神明桌', 10.5, C.fire)}
      ${!r ? `
        ${bedIcon(174, 74, 118, 86, true)}
        ${shaArrow(u, 152, 116, 186, 116)}
        ${txt(236, 180, '火氣油煙與噪音穿透共用牆', 10, C.sha)}
      ` : `
        ${bedIcon(194, 42, 98, 114)}
        ${txt(242, 178, '床頭轉向避開灶背共用牆', 10.5, C.ok)}
      `}
    `, r ? '✅ 床頭轉向避開共用火牆' : '❌ 床頭緊貼廚房爐灶／神桌背牆', r),

    // 5. 廚衛水火
    'kitchen-water-fire': (u, r) => wrap(u, C.bgIndoor, `
      ${roomBox()}
      <rect x="64" y="48" width="232" height="50" rx="4" fill="#f3eee6" stroke="${C.wallSoft}" stroke-width="1.8"/>
      ${!r ? `
        ${stoveIcon(124, 56, 54, 34)}
        ${sinkIcon(184, 56, 52, 34)}
        ${shaArrow(u, 168, 108, 198, 108)}
        ${shaArrow(u, 198, 120, 168, 120)}
        ${txt(180, 148, '爐灶緊貼水槽／冰箱（水火交戰）', 11, C.sha)}
        ${txt(180, 170, '易濺水熄火燙傷・冰箱散熱不良', 10, C.muted)}
      ` : `
        ${stoveIcon(74, 56, 54, 34)}
        <rect x="140" y="56" width="80" height="34" rx="4" fill="${C.okSoft}" stroke="${C.ok}" stroke-width="1.8"/>
        ${txt(180, 77, '45cm+備料台', 10, C.ok)}
        ${sinkIcon(232, 56, 52, 34)}
        ${plant(180, 122, 10)}
        ${txt(180, 156, '保留緩衝距離＋原木砧板／綠植以木通關', 10.5, C.ok)}
      `}
    `, r ? '✅ 隔開 45cm+ 並以木通關' : '❌ 爐灶緊貼水槽／冰箱', r),

    'kitchen-stove-no-back': (u, r) => wrap(u, C.bgIndoor, `
      ${roomBox()}
      <rect x="132" y="31" width="96" height="7" fill="#5db4d9"/>
      ${txt(272, 26, '爐灶正後方開窗', 10.5, '#2b7a9e')}
      ${!r ? `
        <rect x="116" y="42" width="128" height="46" fill="#f3eee6" stroke="${C.wallSoft}"/>
        ${stoveIcon(150, 48, 60, 34)}
        ${shaArrow(u, 164, 26, 164, 62)}
        ${shaArrow(u, 196, 26, 196, 62)}
        ${txt(180, 134, '外風直吹火苗・財庫無靠且油煙難清', 10.5, C.sha)}
      ` : `
        <rect x="52" y="72" width="48" height="92" fill="#f3eee6" stroke="${C.ok}" stroke-width="2"/>
        ${stoveIcon(56, 98, 40, 38)}
        ${okArrow(u, 146, 116, 106, 116)}
        ${txt(214, 116, '明火爐移靠實心牆', 11, C.ok)}
        ${txt(214, 138, '或窗下加裝強化玻璃擋風板', 10, C.muted)}
      `}
    `, r ? '✅ 爐灶靠實牆或加玻璃擋風板' : '❌ 爐灶背窗無靠・風吹財散', r),

    'kitchen-toilet-clash': (u, r) => wrap(u, C.bgIndoor, `
      <rect x="28" y="44" width="114" height="136" fill="${C.houseFill}" stroke="${C.wall}" stroke-width="3"/>
      ${stoveIcon(54, 92, 54, 34)}
      ${txt(84, 74, '廚房（財庫）', 10.5, C.fire)}
      <rect x="139" y="92" width="6" height="38" fill="${C.woodDark}"/>
      <rect x="218" y="44" width="114" height="136" fill="${C.houseFill}" stroke="${C.wall}" stroke-width="3"/>
      ${toiletIcon(278, 112)}
      ${txt(275, 74, '廁所（排污）', 10.5, C.wallSoft)}
      <rect x="215" y="92" width="6" height="38" fill="${C.woodDark}"/>
      ${!r ? `
        ${shaArrow(u, 212, 111, 148, 111)}
        ${txt(180, 200, '廚廁門正對・穢氣直入飲食區', 10.5, C.sha)}
      ` : `
        <rect x="149" y="88" width="7" height="46" rx="2" fill="${C.ok}"/>
        <rect x="204" y="88" width="7" height="46" rx="2" fill="${C.ok}"/>
        ${txt(180, 200, '廚房加玻璃拉門＋廁門掛長簾常關', 10.5, C.ok)}
      `}
    `, r ? '✅ 廚房玻璃拉門＋廁門長簾' : '❌ 廚房與廁所門正面相對', r),

    'kitchen-toilet-door-face': (u, r) => wrap(u, C.bgIndoor, `
      ${roomBox(86, 36, 188, 162)}
      ${doorMark(156, 198, 48, '廁所門')}
      ${!r ? `
        ${toiletIcon(180, 82)}
        ${shaArrow(u, 180, 102, 180, 190)}
        ${txt(180, 56, '開門直視馬桶', 10.5, C.sha)}
      ` : `
        ${sinkIcon(156, 56, 48, 30)}
        ${txt(180, 50, '洗手台優先入眼', 10, C.ok)}
        ${toiletIcon(118, 128)}
        <rect x="142" y="102" width="7" height="52" rx="2" fill="${C.ok}"/>
        ${txt(222, 134, '馬桶側藏＋隨手蓋蓋', 10, C.ok)}
      `}
    `, r ? '✅ 馬桶側藏・進門先見洗手台' : '❌ 推門直視馬桶・隱私外洩', r),

    'kitchen-northwest-fire': (u, r) => wrap(u, C.bgIndoor, `
      ${roomBox()}
      <line x1="180" y1="34" x2="180" y2="200" stroke="#cddae0" stroke-dasharray="4,4"/>
      <line x1="46" y1="117" x2="314" y2="117" stroke="#cddae0" stroke-dasharray="4,4"/>
      <rect x="50" y="38" width="128" height="77" fill="${r ? C.okSoft : C.shaSoft}"/>
      ${txt(84, 54, '西北・乾宮（金）', 10, r ? C.ok : C.sha)}
      ${stoveIcon(86, 68, 56, 34)}
      ${txt(248, 78, '東北', 10.5, C.muted)}
      ${txt(114, 162, '西南', 10.5, C.muted)}
      ${txt(248, 162, '東南', 10.5, C.muted)}
      ${!r ? `
        ${txt(248, 126, '火剋金：火燒天門', 11, C.sha)}
      ` : `
        <circle cx="158" cy="86" r="12" fill="#e8c67a" stroke="${C.ok}" stroke-width="2"/>
        ${txt(158, 90, '土', 10, '#5e431c')}
        ${txt(248, 126, 'IH爐＋逆止閥＋陶瓷以土通關', 10, C.ok)}
      `}
    `, r ? '✅ IH爐＋逆止閥＋土色陶瓷' : '❌ 廚房位於西北（火燒天門）', r),

    'kitchen-balcony-clutter': (u, r) => wrap(u, C.bgIndoor, `
      ${roomBox(46, 34, 268, 166)}
      <line x1="46" y1="92" x2="314" y2="92" stroke="${C.wallSoft}" stroke-width="2.5" stroke-dasharray="6,3"/>
      ${txt(180, 148, '客廳起居區', 12, C.ink)}
      ${!r ? `
        <rect x="60" y="44" width="38" height="36" fill="#c79e72" stroke="#7d5932"/>
        <rect x="104" y="48" width="46" height="32" fill="#b38d66" stroke="#7d5932"/>
        <rect x="158" y="44" width="42" height="36" fill="#c79e72" stroke="#7d5932"/>
        <rect x="208" y="48" width="44" height="32" fill="#b38d66" stroke="#7d5932"/>
        <rect x="260" y="44" width="40" height="36" fill="#c79e72" stroke="#7d5932"/>
        ${txt(180, 68, '前陽台堆滿紙箱雜物', 11, '#fff')}
        ${shaArrow(u, 180, 24, 180, 44)}
      ` : `
        <rect x="52" y="40" width="256" height="46" fill="${C.okSoft}"/>
        ${plant(84, 63, 12)}${plant(276, 63, 12)}
        ${okArrow(u, 180, 24, 180, 108)}
        ${txt(180, 68, '清淨開闊陽台明堂・採光流通', 10.5, C.ok)}
      `}
    `, r ? '✅ 清空雜物保留潔淨陽台明堂' : '❌ 陽台堆滿雜物阻塞財氣逃生', r),

    // 6. 軟裝與細節
    'detail-loft-understair': (u, r) => wrap(u, C.bgIndoor, `
      ${roomBox()}
      <polygon points="50,196 50,54 242,196" fill="#e6ddd0" stroke="${C.wall}" stroke-width="2.5"/>
      <path d="M50,64 H82 V88 H114 V112 H146 V136 H178 V160 H210 V196" fill="none" stroke="${C.wallSoft}" stroke-width="2"/>
      ${txt(138, 80, '樓梯斜坡', 11, C.wallSoft)}
      ${!r ? `
        <rect x="64" y="156" width="112" height="36" rx="4" fill="${C.bed}" stroke="${C.sha}" stroke-width="2"/>
        ${txt(120, 178, '梯下設床／書桌', 10.5, C.sha)}
        ${shaArrow(u, 120, 114, 120, 152)}
      ` : `
        <rect x="58" y="140" width="116" height="52" rx="3" fill="${C.okSoft}" stroke="${C.ok}" stroke-width="2"/>
        ${txt(116, 170, '密閉儲藏收納櫃', 10.5, C.ok)}
        ${txt(258, 126, '床與桌移平頂區', 10.5, C.ok)}
      `}
    `, r ? '✅ 梯下改作密閉儲藏收納櫃' : '❌ 樓梯斜坡正下方設床／灶', r),

    'detail-desk-back-door': (u, r) => wrap(u, C.bgIndoor, `
      ${roomBox()}
      ${doorMark(156, 200, 48, '房門')}
      ${!r ? `
        <rect x="128" y="64" width="104" height="34" rx="4" fill="#e8dcc8" stroke="${C.wallSoft}" stroke-width="2"/>
        ${txt(180, 85, '書桌', 11, C.ink)}
        <circle cx="180" cy="118" r="14" fill="#d9e7ec" stroke="${C.sha}" stroke-width="2"/>
        ${txt(180, 122, '背', 10.5, C.sha)}
        ${shaArrow(u, 180, 192, 180, 136)}
        ${txt(180, 168, '背門無靠・易分心犯小人', 10.5, C.sha)}
      ` : `
        <circle cx="180" cy="64" r="14" fill="${C.okSoft}" stroke="${C.ok}" stroke-width="2"/>
        ${txt(180, 68, '坐', 10.5, C.ok)}
        <rect x="128" y="84" width="104" height="34" rx="4" fill="#e8dcc8" stroke="${C.ok}" stroke-width="2"/>
        ${txt(180, 105, '書桌（面門）', 10.5, C.ok)}
        ${okArrow(u, 180, 122, 180, 162)}
        ${txt(180, 178, '背靠實牆・一眼掌握房門動靜', 10.5, C.ok)}
      `}
    `, r ? '✅ 轉向背靠實牆・面望房門' : '❌ 書桌背門而坐・背後無靠', r),

    'detail-mirror-clash': (u, r) => wrap(u, C.bgIndoor, `
      ${roomBox()}
      <rect x="52" y="72" width="10" height="88" rx="2" fill="#9ed5eb" stroke="#267396" stroke-width="2"/>
      ${txt(84, 120, '鏡 A', 10.5, '#267396')}
      ${!r ? `
        <rect x="298" y="72" width="10" height="88" rx="2" fill="#9ed5eb" stroke="#267396" stroke-width="2"/>
        ${txt(276, 120, '鏡 B', 10.5, '#267396')}
        ${shaArrow(u, 70, 104, 290, 104)}
        ${shaArrow(u, 290, 128, 70, 128)}
        ${txt(180, 178, '兩鏡互照無限反射・氣場紊亂', 10.5, C.sha)}
      ` : `
        <rect x="292" y="74" width="16" height="84" rx="3" fill="${C.okSoft}" stroke="${C.ok}" stroke-width="2"/>
        ${txt(254, 120, '改掛柔和畫作', 10.5, C.ok)}
        ${txt(180, 178, '單面留鏡・避免互照與對鄰掛煞器', 10.5, C.ok)}
      `}
    `, r ? '✅ 撤除對照鏡・改用溫和軟裝' : '❌ 室內兩鏡正對無限反射', r),

    'detail-thorny-plants': (u, r) => wrap(u, C.bgIndoor, `
      ${roomBox()}
      <rect x="64" y="138" width="96" height="44" rx="6" fill="#e5dfd3" stroke="${C.wallSoft}"/>
      ${txt(112, 164, '客廳沙發', 10.5, C.muted)}
      ${!r ? `
        <g transform="translate(232,126)">
          <rect x="-18" y="18" width="36" height="24" rx="3" fill="#c78356"/>
          <path d="M-8,18 V-26 Q0,-36 8,-26 V18 Z" fill="#4e8c56" stroke="${C.sha}" stroke-width="2"/>
          <line x1="-14" y1="-16" x2="-8" y2="-16" stroke="${C.sha}" stroke-width="2"/>
          <line x1="8" y1="-20" x2="15" y2="-20" stroke="${C.sha}" stroke-width="2"/>
          <line x1="-15" y1="-2" x2="-8" y2="-2" stroke="${C.sha}" stroke-width="2"/>
          <line x1="8" y1="2" x2="15" y2="2" stroke="${C.sha}" stroke-width="2"/>
        </g>
        ${txt(232, 76, '客廳財位放尖刺仙人掌／枯枝', 10.5, C.sha)}
      ` : `
        <g transform="translate(232,126)">
          <rect x="-18" y="18" width="36" height="24" rx="4" fill="#d9b682" stroke="${C.ok}"/>
          ${plant(0, -4, 18)}
          ${plant(-14, 6, 12)}
          ${plant(14, 6, 12)}
        </g>
        ${txt(232, 76, '改放圓葉常綠植物招財和氣', 10.5, C.ok)}
      `}
    `, r ? '✅ 室內改放圓厚綠葉植物' : '❌ 客廳財位放尖刺或枯花', r),

    'detail-fierce-art': (u, r) => wrap(u, C.bgIndoor, `
      ${roomBox()}
      <rect x="116" y="48" width="128" height="72" rx="4" fill="#fff" stroke="${r ? C.ok : C.sha}" stroke-width="2.5"/>
      <rect x="108" y="144" width="144" height="36" rx="6" fill="#e5dfd3" stroke="${C.wallSoft}"/>
      ${txt(180, 166, '客廳沙發', 10.5, C.muted)}
      ${!r ? `
        ${txt(180, 82, '猛獸凶畫・利刃外露', 11.5, C.sha)}
        ${txt(180, 102, '（下山虎／開鋒刀劍）', 10, C.muted)}
        ${shaArrow(u, 180, 122, 180, 142)}
      ` : `
        <path d="M126,112 L156,74 L182,98 L204,68 L234,112 Z" fill="#89c4a7"/>
        <circle cx="216" cy="64" r="8" fill="#f5c258"/>
        ${txt(180, 136, '溫潤明亮山水／溫馨合照・利器入櫃', 10, C.ok)}
      `}
    `, r ? '✅ 改掛溫潤山水照・利器入櫃' : '❌ 客廳掛猛獸凶畫・利器外露', r),

    'detail-altar-taboo': (u, r) => wrap(u, C.bgIndoor, `
      ${roomBox()}
      <line x1="168" y1="34" x2="168" y2="200" stroke="${C.wall}" stroke-width="4"/>
      ${!r ? `
        ${toiletIcon(106, 114)}
        ${txt(106, 72, '廁所／樓梯背牆', 10.5, C.sha)}
        <rect x="174" y="84" width="38" height="66" rx="3" fill="#b86b35" stroke="${C.sha}" stroke-width="2"/>
        ${txt(193, 120, '神桌', 10.5, '#fff')}
        ${shaArrow(u, 146, 116, 172, 116)}
        ${txt(256, 120, '背靠廁梯・上方壓樑', 10.5, C.sha)}
      ` : `
        <rect x="52" y="42" width="110" height="150" fill="#f3f8f6"/>
        ${txt(106, 120, '乾燥實心隔間牆', 10.5, C.ok)}
        <rect x="174" y="84" width="38" height="66" rx="3" fill="#b86b35" stroke="${C.ok}" stroke-width="2"/>
        ${txt(193, 120, '神桌', 10.5, '#fff')}
        ${txt(258, 114, '背實面明・上方無樑', 10.5, C.ok)}
        ${txt(258, 134, '通風防火・微煙安心', 10, C.muted)}
      `}
    `, r ? '✅ 背靠乾燥實牆・通風無樑' : '❌ 神桌背廁背梯或上方壓樑', r),

    // 7. 庭院・門階・營造細節（10則）
    'yard-indoor-stairs': (u, r) => wrap(u, C.bgIndoor, `
      <line x1="28" y1="186" x2="332" y2="186" stroke="${C.wallSoft}" stroke-width="2"/>
      ${!r ? `
        <g stroke="${C.sha}" stroke-width="3">
          <line x1="60" y1="164" x2="104" y2="164"/>
          <line x1="112" y1="138" x2="156" y2="138"/>
          <line x1="164" y1="112" x2="208" y2="112"/>
          <line x1="216" y1="86" x2="268" y2="86"/>
        </g>
        ${txt(82, 158, '1生', 10, C.muted)}
        ${txt(134, 132, '2老', 10, C.muted)}
        ${txt(186, 106, '3病', 10, C.sha)}
        ${txt(242, 78, '4死(凶!)', 11, C.sha)}
        ${txt(180, 204, '落入病・死・苦凶數，或無背板鏤空踏階易踩空', 10, C.sha)}
      ` : `
        <polygon points="48,186 48,164 90,164 90,142 132,142 132,120 174,120 174,98 216,98 216,76 258,76 258,54 318,54 318,186" fill="#e6efe9" stroke="${C.ok}" stroke-width="2.2"/>
        ${txt(69, 158, '生', 9.5, C.ok)}${txt(111, 136, '老', 9.5, C.ok)}${txt(153, 114, '病', 9.5, C.muted)}${txt(195, 92, '死', 9.5, C.muted)}${txt(237, 70, '苦', 9.5, C.muted)}
        ${txt(288, 46, '6生／17老(吉)', 10.5, C.ok)}
        ${txt(180, 204, '實心封板等高踏階・單層 16／17／21 階落生老', 10, C.ok)}
      `}
    `, r ? '✅ 落生老吉數＋實心等高踏階' : '❌ 階數落病死苦・鏤空踩空', r),

    'yard-outdoor-steps': (u, r) => wrap(u, C.bgOutdoor, `
      <rect x="214" y="42" width="114" height="142" fill="${C.houseFill}" stroke="${C.houseRoof}" stroke-width="2.5"/>
      <rect x="211" y="76" width="6" height="58" fill="${C.woodDark}"/>
      ${txt(272, 110, '大門入口', 11.5, C.houseRoof)}
      <line x1="20" y1="184" x2="340" y2="184" stroke="${C.wallSoft}" stroke-width="2"/>
      ${!r ? `
        <polygon points="74,184 74,166 108,166 108,148 142,148 142,130 176,130 176,112 214,112 214,184" fill="#efd9d9" stroke="${C.sha}" stroke-width="2"/>
        ${txt(91, 160, '1', 10, C.sha)}${txt(125, 142, '2', 10, C.sha)}${txt(159, 124, '3', 10, C.sha)}${txt(194, 106, '4(忌)', 10.5, C.sha)}
        ${txt(136, 204, '戶外 4 階偶數陰階・陡滑易絆', 10.5, C.sha)}
      ` : `
        <polygon points="62,184 62,162 112,162 112,140 162,140 162,118 214,118 214,184" fill="${C.okSoft}" stroke="${C.ok}" stroke-width="2"/>
        ${txt(87, 156, '1', 10.5, C.ok)}${txt(137, 134, '2', 10.5, C.ok)}${txt(188, 112, '3(陽吉)', 10.5, C.ok)}
        <line x1="36" y1="184" x2="112" y2="162" stroke="${C.ok}" stroke-width="2.5" stroke-dasharray="5,3"/>
        ${txt(156, 204, '取 1／3／5 單數低緩防滑階＋無障礙緩坡', 10, C.ok)}
      `}
    `, r ? '✅ 單數陽階（1/3/5階）防滑緩坡' : '❌ 戶外偶數階（尤忌四階）', r),

    'yard-pond-location': (u, r) => wrap(u, C.bgOutdoor, `
      ${houseTop(128, 72, 104, 62, '自家住宅')}
      <rect x="164" y="131" width="32" height="6" fill="${C.woodDark}"/>
      ${!r ? `
        <ellipse cx="180" cy="46" rx="44" ry="15" fill="${C.water}" stroke="${C.sha}" stroke-width="2"/>
        ${txt(180, 50, '屋後見水(忌)', 10, '#fff')}
        <circle cx="118" cy="176" r="22" fill="${C.water}" stroke="${C.sha}" stroke-width="2"/>
        <circle cx="242" cy="176" r="22" fill="${C.water}" stroke="${C.sha}" stroke-width="2"/>
        ${txt(180, 180, '門前雙塘成「哭」字', 10.5, C.sha)}
      ` : `
        <path d="M 88 158 Q 134 196 184 166 Q 136 172 88 158 Z" fill="${C.water}" stroke="${C.ok}" stroke-width="2.2"/>
        ${okArrow(u, 110, 174, 152, 160)}
        ${txt(254, 176, '屋前左青龍半月活水池', 10.5, C.ok)}
        ${txt(180, 52, '屋後實地乾燥作靠山', 10.5, C.ok)}
      `}
    `, r ? '✅ 屋前左青龍半月活水・距牆 1.5m+' : '❌ 屋後水池・門前雙塘如哭字', r),

    'yard-trees-plants': (u, r) => wrap(u, C.bgOutdoor, `
      <rect x="46" y="42" width="268" height="156" rx="8" fill="#f7f9f5" stroke="${C.wallSoft}" stroke-width="2" stroke-dasharray="6,4"/>
      ${houseTop(114, 48, 132, 54, '自家住宅')}
      ${!r ? `
        <circle cx="180" cy="148" r="26" fill="#4f7a57" stroke="${C.sha}" stroke-width="2.5"/>
        ${txt(180, 152, '院中獨木', 10.5, '#fff')}
        ${txt(180, 190, '口中有木成「困」字・竄根爬藤潮濕', 10, C.sha)}
      ` : `
        ${plant(80, 152, 17)}${plant(280, 152, 17)}
        ${txt(80, 182, '桂花／羅漢松', 9.5, C.ok)}
        ${txt(280, 182, '七里香／金桔', 9.5, C.ok)}
        ${txt(180, 154, '明堂開闊採光佳', 11, C.ok)}
        ${txt(180, 190, '樹種兩側距屋 3m+・不擋門窗不爬藤', 10, C.ok)}
      `}
    `, r ? '✅ 吉樹種兩側距屋 3m+・明堂開闊' : '❌ 庭中獨木成困・樹貼牆爬藤', r),

    'yard-drip-eaves': (u, r) => wrap(u, C.bgOutdoor, `
      <line x1="20" y1="186" x2="340" y2="186" stroke="${C.wallSoft}" stroke-width="2"/>
      <polygon points="36,104 118,54 190,104" fill="#8b9ea4" stroke="${C.wall}" stroke-width="2"/>
      <rect x="48" y="104" width="128" height="82" fill="#d9e2e6" stroke="${C.wall}" stroke-width="2"/>
      ${txt(112, 146, '鄰屋／斜雨遮', 11, C.ink)}
      <rect x="210" y="96" width="116" height="90" fill="${C.houseFill}" stroke="${C.houseRoof}" stroke-width="2.5"/>
      <rect x="207" y="138" width="6" height="46" fill="${C.woodDark}"/>
      ${txt(268, 146, '自家大門牆', 11, C.houseRoof)}
      ${!r ? `
        ${shaArrow(u, 192, 108, 198, 182)}
        ${shaArrow(u, 182, 114, 188, 182)}
        ${txt(258, 72, '屋簷雨水直滴門階／夾縫壁癌', 10, C.sha)}
      ` : `
        <rect x="182" y="100" width="24" height="10" rx="3" fill="${C.ok}"/>
        <line x1="188" y1="110" x2="188" y2="184" stroke="${C.ok}" stroke-width="4"/>
        ${txt(258, 72, '加裝不鏽鋼天溝＋側落水管導流', 10, C.ok)}
      `}
    `, r ? '✅ 不鏽鋼天溝＋落水管側導不滴門' : '❌ 屋簷滴水落門階（滴水房）', r),

    'yard-lawn-guide': (u, r) => wrap(u, C.bgOutdoor, `
      <rect x="34" y="42" width="292" height="54" rx="4" fill="${C.houseFill}" stroke="${C.houseRoof}" stroke-width="2.2"/>
      ${txt(180, 74, '自家住宅前院明堂', 11.5, C.houseRoof)}
      <line x1="24" y1="176" x2="336" y2="176" stroke="${C.wallSoft}" stroke-width="2"/>
      ${!r ? `
        <path d="M40,176 Q55,108 70,176 Q88,96 108,176 Q126,104 148,176 Q172,92 198,176 Q220,104 242,176 Q268,96 292,176 Q312,110 326,176 Z" fill="#8b9c56" stroke="${C.sha}" stroke-width="1.8"/>
        <rect x="82" y="136" width="196" height="24" rx="12" fill="rgba(166, 36, 36, 0.9)"/>
        ${txt(180, 152, '荒草過膝・藏蚊蛇顯衰氣', 11, '#fff')}
        ${txt(180, 198, '雜草叢生或高莖草難整理', 10.5, C.sha)}
      ` : `
        <rect x="34" y="156" width="292" height="20" rx="4" fill="#4aa366" stroke="${C.ok}" stroke-width="1.8"/>
        <ellipse cx="105" cy="166" rx="18" ry="6" fill="#e8e2d5" stroke="#999"/>
        <ellipse cx="180" cy="166" rx="18" ry="6" fill="#e8e2d5" stroke="#999"/>
        <ellipse cx="255" cy="166" rx="18" ry="6" fill="#e8e2d5" stroke="#999"/>
        ${txt(180, 134, '低矮翠綠草皮（3–8cm）＋踏步石板', 11, C.ok)}
        ${txt(180, 198, '推薦：台北草・假儉草・類地毯草・蔓花生', 10.5, C.ok)}
      `}
    `, r ? '✅ 低矮強健草皮（台北草／假儉草）' : '❌ 庭院荒草過膝・生氣衰敗', r),

    'yard-drainage-slope': (u, r) => wrap(u, C.bgOutdoor, `
      <rect x="204" y="46" width="124" height="120" fill="${C.houseFill}" stroke="${C.houseRoof}" stroke-width="2.5"/>
      <rect x="201" y="96" width="6" height="66" fill="${C.woodDark}"/>
      ${txt(266, 114, '屋內地板', 11.5, C.houseRoof)}
      ${!r ? `
        <polygon points="28,144 204,174 204,192 28,192" fill="#d9c9c4" stroke="${C.sha}" stroke-width="2"/>
        ${shaArrow(u, 52, 138, 192, 162)}
        <rect x="134" y="164" width="44" height="10" fill="#6b5c55"/>
        ${txt(116, 126, '地坪內傾倒灌＋臭溝化糞池壓門', 10, C.sha)}
      ` : `
        <polygon points="28,176 204,156 204,192 28,192" fill="#dfeee7" stroke="${C.ok}" stroke-width="2"/>
        <rect x="196" y="148" width="12" height="14" fill="${C.ok}"/>
        <rect x="34" y="172" width="22" height="16" fill="#4f98b8"/>
        ${okArrow(u, 186, 150, 62, 166)}
        ${txt(118, 126, '1-2%微外傾導流至截水溝＋防臭氣密蓋', 10, C.ok)}
      `}
    `, r ? '✅ 地坪微外傾導流＋止水門檻' : '❌ 地坪倒灌・臭溝化糞池壓門', r),

    'yard-door-direction-size': (u, r) => wrap(u, C.bgIndoor, `
      ${roomBox()}
      ${!r ? `
        <rect x="96" y="195" width="168" height="10" fill="${C.sha}"/>
        <path d="M 96 200 A 84 84 0 0 1 180 116" fill="none" stroke="${C.sha}" stroke-width="2" stroke-dasharray="5,4"/>
        ${txt(180, 94, '屋小門過大漏氣・門檻破損刮地', 11, C.sha)}
        <line x1="150" y1="194" x2="165" y2="206" stroke="#fff" stroke-width="2.5"/>
      ` : `
        <rect x="148" y="196" width="64" height="8" rx="2" fill="${C.ok}"/>
        <path d="M 148 196 A 64 64 0 0 1 212 132" fill="none" stroke="${C.ok}" stroke-width="2.5"/>
        <line x1="148" y1="196" x2="148" y2="132" stroke="${C.ok}" stroke-width="3"/>
        ${okArrow(u, 180, 212, 180, 158)}
        ${txt(180, 94, '門寬合魯班尺紅字（88–108cm）', 11, C.ok)}
        ${txt(180, 114, '內開滑順納吉氣・門檻完好氣密', 10, C.muted)}
      `}
    `, r ? '✅ 魯班尺紅字比例＋門檻完好' : '❌ 大門比例失衡・破損刮地', r),

    'yard-roof-beams-watertank': (u, r) => wrap(u, C.bgOutdoor, `
      <rect x="70" y="96" width="220" height="96" fill="${C.houseFill}" stroke="${C.houseRoof}" stroke-width="2.5"/>
      <line x1="184" y1="96" x2="184" y2="192" stroke="${C.wallSoft}" stroke-width="2"/>
      ${txt(127, 178, '主臥／神明廳', 10.5, C.ink)}
      ${txt(237, 178, '梯間／衛浴區', 10.5, C.muted)}
      <rect x="88" y="142" width="76" height="22" rx="4" fill="${C.bed}" stroke="${C.wallSoft}"/>
      ${!r ? `
        <rect x="104" y="42" width="46" height="52" rx="6" fill="#9fb5bd" stroke="${C.sha}" stroke-width="2.2"/>
        ${txt(127, 72, '水塔', 10.5, '#fff')}
        ${shaArrow(u, 127, 98, 127, 138)}
        ${txt(242, 72, '重壓主臥・馬達半夜共振', 10, C.sha)}
      ` : `
        <rect x="216" y="42" width="46" height="52" rx="6" fill="#9fb5bd" stroke="${C.ok}" stroke-width="2.2"/>
        <rect x="212" y="90" width="54" height="6" fill="${C.ok}"/>
        ${txt(239, 72, '水塔', 10.5, '#fff')}
        ${txt(126, 72, '主臥上方清淨無壓無噪', 10, C.ok)}
      `}
    `, r ? '✅ 水塔移梯間衛浴上方＋避震墊' : '❌ 頂樓水塔馬達正壓主臥神廳', r),

    'yard-garage-carport': (u, r) => wrap(u, C.bgOutdoor, `
      <rect x="196" y="44" width="130" height="142" fill="${C.houseFill}" stroke="${C.houseRoof}" stroke-width="2.5"/>
      ${txt(261, 118, '一樓客廳', 12, C.houseRoof)}
      <rect x="193" y="88" width="6" height="52" fill="#5da7c7"/>
      <rect x="44" y="88" width="112" height="56" rx="12" fill="#d3dee3" stroke="${C.wallSoft}" stroke-width="2"/>
      ${txt(100, 120, '前院汽車', 11, C.ink)}
      ${!r ? `
        ${shaArrow(u, 158, 116, 190, 116)}
        ${txt(112, 66, '排氣管直對客廳窗・雜物堵人行道', 10, C.sha)}
      ` : `
        <rect x="44" y="158" width="144" height="24" rx="4" fill="${C.okSoft}" stroke="${C.ok}" stroke-width="1.6"/>
        ${txt(116, 174, '保留明亮安全人行通道', 10, C.ok)}
        ${okArrow(u, 44, 116, 18, 116)}
        ${txt(110, 66, '排氣朝外＋氣密門＋靜音防壓捲門', 10, C.ok)}
      `}
    `, r ? '✅ 排氣朝外＋保留明亮人行通道' : '❌ 車尾廢氣入廳・車庫堵動線', r),

    'yard-outer-door-count': (u, r) => wrap(u, C.bgOutdoor, `
      ${houseTop(72, 48, 216, 108, '自家住宅')}
      ${!r ? `
        <rect x="110" y="151" width="46" height="8" fill="${C.sha}"/>
        <rect x="204" y="151" width="46" height="8" fill="${C.sha}"/>
        ${txt(133, 174, '大門 1', 10, C.sha)}
        ${txt(227, 174, '大門 2', 10, C.sha)}
        ${txt(180, 134, '並排雙口成「哭」字', 10.5, C.sha)}
        ${txt(180, 198, '同面雙大門散氣・或三門直貫漏財', 10, C.sha)}
      ` : `
        <rect x="148" y="151" width="64" height="8" fill="${C.ok}"/>
        ${txt(180, 174, '唯一主大門（氣派納財）', 10.5, C.ok)}
        <rect x="242" y="45" width="28" height="6" fill="#7aa892"/>
        ${txt(268, 36, '側後小工作門', 9.5, C.ok)}
        ${txt(180, 198, '正面單一主門・後門較小錯位不直通', 10, C.ok)}
      `}
    `, r ? '✅ 單一主大門＋錯位小後門' : '❌ 同面雙大門・三門直通', r),

    'yard-window-forms': (u, r) => wrap(u, C.bgIndoor, `
      ${!r ? `
        <polygon points="44,146 92,62 140,146" fill="#d9edf5" stroke="${C.sha}" stroke-width="2.5"/>
        ${txt(92, 166, '尖三角異形窗', 10, C.sha)}
        <rect x="164" y="64" width="66" height="82" fill="#d9edf5" stroke="${C.sha}" stroke-width="2.2"/>
        <line x1="180" y1="64" x2="180" y2="146" stroke="${C.wallSoft}" stroke-width="2"/>
        <line x1="197" y1="64" x2="197" y2="146" stroke="${C.wallSoft}" stroke-width="2"/>
        <line x1="214" y1="64" x2="214" y2="146" stroke="${C.wallSoft}" stroke-width="2"/>
        <line x1="164" y1="92" x2="230" y2="92" stroke="${C.wallSoft}" stroke-width="2"/>
        <line x1="164" y1="118" x2="230" y2="118" stroke="${C.wallSoft}" stroke-width="2"/>
        ${txt(197, 166, '密鐵窗如牢籠', 10, C.sha)}
        <rect x="254" y="64" width="66" height="82" fill="#fffdf8" stroke="${C.sha}" stroke-width="2.2"/>
        <polygon points="254,64 294,84 294,128 254,146" fill="#bce0f0" stroke="${C.sha}" stroke-width="1.8"/>
        ${txt(287, 166, '內開壓迫撞頭', 10, C.sha)}
        ${txt(180, 198, '尖角火煞・密鐵窗難逃生・內開壓氣', 10, C.sha)}
      ` : `
        <rect x="48" y="64" width="114" height="82" rx="4" fill="#e5f4fa" stroke="${C.ok}" stroke-width="2.5"/>
        <line x1="105" y1="64" x2="105" y2="146" stroke="${C.ok}" stroke-width="2"/>
        ${okArrow(u, 82, 105, 62, 105)}${okArrow(u, 128, 105, 148, 105)}
        ${txt(105, 166, '方正橫拉氣密窗', 10.5, C.ok)}
        <rect x="196" y="64" width="116" height="82" rx="4" fill="#e5f4fa" stroke="${C.ok}" stroke-width="2.5"/>
        <polygon points="196,64 254,50 254,132 196,146" fill="#c7e8f5" stroke="${C.ok}" stroke-width="1.8" opacity="0.85"/>
        ${txt(254, 166, '方正外推窗＋逃生口', 10.5, C.ok)}
        ${txt(180, 198, '方正外推／橫拉氣密窗・隱形防墜兼顧逃生', 10, C.ok)}
      `}
    `, r ? '✅ 方正外推／橫拉氣密窗' : '❌ 尖三角窗・密鐵窗・內開窗', r),

    'yard-big-small-doors': (u, r) => wrap(u, C.bgOutdoor, `
      ${houseTop(56, 46, 248, 106, '')}
      ${txt(180, 74, '自家門面（屋內往外看：左青龍／右白虎）', 10, C.houseRoof)}
      ${!r ? `
        <rect x="94" y="147" width="32" height="9" fill="${C.woodDark}"/>
        <rect x="130" y="147" width="76" height="9" fill="${C.sha}"/>
        ${txt(110, 172, '小扇(左)', 9.5, C.muted)}
        ${txt(168, 172, '大扇居右(白虎欺龍)', 9.5, C.sha)}
        <rect x="234" y="147" width="44" height="9" fill="${C.sha}"/>
        ${txt(256, 172, '側門亂進', 9.5, C.sha)}
        ${txt(180, 198, '子母門右大左小・或大小門主從混亂', 10, C.sha)}
      ` : `
        <rect x="94" y="147" width="68" height="9" fill="${C.ok}"/>
        <rect x="164" y="147" width="26" height="9" fill="#9bc7b2"/>
        ${txt(128, 172, '左大主扇(青龍)', 9.5, C.ok)}
        ${txt(188, 172, '副扇常鎖', 9, C.muted)}
        <rect x="230" y="147" width="52" height="9" fill="#7c8d94"/>
        ${txt(256, 172, '車門用畢關', 9, C.ok)}
        ${txt(180, 198, '左大右小常鎖副扇・人行為主車門為輔', 10, C.ok)}
      `}
    `, r ? '✅ 左大右小・主從分明常鎖副扇' : '❌ 右大左小虎欺龍・大小門混亂', r),

    'yard-twin-windows': (u, r) => wrap(u, C.bgIndoor, `
      <rect x="38" y="42" width="284" height="142" rx="6" fill="${C.houseFill}" stroke="${C.wall}" stroke-width="3"/>
      ${!r ? `
        <rect x="66" y="62" width="84" height="72" fill="#d9edf5" stroke="${C.sha}" stroke-width="2.2"/>
        <rect x="206" y="76" width="58" height="48" fill="#d9edf5" stroke="${C.sha}" stroke-width="2.2"/>
        ${txt(108, 102, '大窗', 11, C.sha)}
        ${txt(235, 104, '小窗', 10.5, C.sha)}
        ${txt(178, 102, '孤柱', 9.5, C.muted)}
        ${txt(180, 166, '同牆雙窗似「哭」字・高低不等如「大小眼」', 10, C.sha)}
        ${txt(180, 202, '臥室尤忌雙倍光噪風切・氣散難安床', 10, C.sha)}
      ` : `
        <rect x="62" y="54" width="236" height="10" rx="3" fill="${C.ok}"/>
        <rect x="66" y="64" width="228" height="86" fill="${C.okSoft}" stroke="${C.ok}" stroke-width="1.8" stroke-dasharray="5,3"/>
        <line x1="94" y1="64" x2="94" y2="150" stroke="${C.ok}" stroke-width="1.2" opacity="0.5"/>
        <line x1="122" y1="64" x2="122" y2="150" stroke="${C.ok}" stroke-width="1.2" opacity="0.5"/>
        <line x1="238" y1="64" x2="238" y2="150" stroke="${C.ok}" stroke-width="1.2" opacity="0.5"/>
        <line x1="266" y1="64" x2="266" y2="150" stroke="${C.ok}" stroke-width="1.2" opacity="0.5"/>
        ${txt(180, 110, '整幅連貫落地長簾「雙窗合一」', 11, C.ok)}
        ${txt(180, 170, '拉齊高低視覺・臥室安靜聚氣好擺床', 10, C.ok)}
        ${txt(180, 202, '客廳對稱齊平雙大窗配統一調光簾亦吉', 10, C.muted)}
      `}
    `, r ? '✅ 整幅連貫長簾「雙窗合一」' : '❌ 同牆雙窗似哭字・大小眼窗', r),

    // 軟裝與日常細節擴充（4則）
    'detail-wealth-corner': (u, r) => wrap(u, C.bgIndoor, `
      ${roomBox()}
      ${doorMark(238, 200, 48, '大門')}
      <line x1="262" y1="194" x2="72" y2="54" stroke="${C.gold}" stroke-width="2" stroke-dasharray="6,4"/>
      <rect x="52" y="40" width="66" height="54" rx="6" fill="${r ? C.okSoft : C.shaSoft}" stroke="${r ? C.ok : C.sha}" stroke-width="2"/>
      ${!r ? `
        ${txt(85, 64, '明財位', 10.5, C.sha)}
        ${txt(85, 82, '堆垃圾雜物', 9.5, C.sha)}
        <rect x="292" y="122" width="18" height="66" fill="#9c7a5e" stroke="${C.sha}"/>
        ${txt(252, 156, '無門高鞋櫃', 9.5, C.sha)}
      ` : `
        ${plant(72, 66, 11)}
        <circle cx="100" cy="64" r="9" fill="#f7c95c" stroke="${C.ok}"/>
        ${txt(182, 68, '斜對角明財位：暖燈＋圓葉綠植', 10.5, C.ok)}
        <rect x="292" y="138" width="18" height="50" fill="${C.okSoft}" stroke="${C.ok}" stroke-width="1.8"/>
        ${txt(246, 166, '有門矮鞋櫃', 9.5, C.ok)}
      `}
    `, r ? '✅ 門斜角財位補亮放植栽・有門鞋櫃' : '❌ 明財位放垃圾・高鞋櫃壓人', r),

    'detail-water-leak': (u, r) => wrap(u, C.bgIndoor, `
      ${roomBox()}
      <rect x="66" y="56" width="68" height="94" fill="#eef4f6" stroke="${C.wallSoft}" stroke-width="1.8"/>
      ${txt(100, 82, '牆面壁癌', 10.5, C.ink)}
      ${sinkIcon(206, 98, 72, 46)}
      ${!r ? `
        <path d="M74,116 Q96,102 120,126 Q104,142 78,136 Z" fill="#b89f86" opacity="0.8" stroke="${C.sha}" stroke-dasharray="3,2"/>
        <circle cx="242" cy="158" r="5" fill="${C.water}" stroke="${C.sha}"/>
        <circle cx="242" cy="174" r="4" fill="${C.water}" stroke="${C.sha}"/>
        ${txt(180, 192, '滴水漏財・壁癌霉菌傷呼吸道', 10.5, C.sha)}
      ` : `
        <rect x="74" y="96" width="52" height="44" rx="4" fill="${C.okSoft}" stroke="${C.ok}" stroke-width="1.6"/>
        ${txt(100, 122, '防水修補', 10, C.ok)}
        ${txt(242, 166, '止漏換閥芯', 10.5, C.ok)}
        ${txt(180, 192, '即時止漏抓漏＋除濕保乾爽聚財', 10.5, C.ok)}
      `}
    `, r ? '✅ 立即止漏換閥芯・抓漏防霉除濕' : '❌ 水龍頭滴水・壁癌冷氣漏水', r),

    'detail-fridge-ricebox': (u, r) => wrap(u, C.bgIndoor, `
      ${roomBox()}
      ${stoveIcon(62, 94, 58, 38)}
      ${txt(91, 84, '瓦斯爐', 10, C.fire)}
      ${!r ? `
        <rect x="234" y="88" width="54" height="50" rx="4" fill="#e8f3f7" stroke="${C.sha}" stroke-width="2"/>
        ${txt(261, 110, '空蕩冰箱', 10, C.sha)}
        ${txt(261, 128, '頂堆雜物', 9.5, C.muted)}
        ${shaArrow(u, 124, 113, 228, 113)}
        ${txt(180, 178, '冰箱正對爐火或財庫空虛過期堆積', 10.5, C.sha)}
      ` : `
        <rect x="236" y="44" width="56" height="44" rx="4" fill="${C.okSoft}" stroke="${C.ok}" stroke-width="2"/>
        ${txt(264, 70, '7分滿冰箱', 10, C.ok)}
        <circle cx="264" cy="144" r="22" fill="#f7ead0" stroke="${C.ok}" stroke-width="2"/>
        ${txt(264, 148, '滿米缸', 10, '#6e4c14')}
        ${txt(152, 178, '錯開爐火・頂部淨空・定期清過期品', 10, C.ok)}
      `}
    `, r ? '✅ 冰箱 7 分滿錯開爐火・米缸常滿' : '❌ 冰箱對爐火・空虛或頂堆雜物', r),

    'detail-clock-lighting': (u, r) => wrap(u, C.bgIndoor, `
      ${roomBox()}
      <rect x="114" y="138" width="132" height="42" rx="6" fill="#e5dfd3" stroke="${C.wallSoft}" stroke-width="1.8"/>
      ${txt(180, 163, '客廳主沙發', 11, C.ink)}
      ${!r ? `
        <circle cx="180" cy="84" r="22" fill="#fff" stroke="${C.sha}" stroke-width="2.5"/>
        <line x1="180" y1="84" x2="180" y2="70" stroke="${C.sha}" stroke-width="2"/>
        <line x1="180" y1="84" x2="192" y2="84" stroke="${C.sha}" stroke-width="2"/>
        ${shaArrow(u, 180, 108, 180, 134)}
        ${txt(180, 52, '大掛鐘壓沙發頂／正對大門・壞燈閃爍', 10, C.sha)}
      ` : `
        <circle cx="76" cy="108" r="18" fill="#fff" stroke="${C.ok}" stroke-width="2.2"/>
        <line x1="76" y1="108" x2="76" y2="96" stroke="${C.ok}" stroke-width="2"/>
        <line x1="76" y1="108" x2="86" y2="108" stroke="${C.ok}" stroke-width="2"/>
        <circle cx="180" cy="56" r="14" fill="#fff3c4" stroke="${C.ok}" stroke-width="2"/>
        ${txt(180, 60, '柔燈', 9.5, '#7a5a10')}
        ${txt(214, 108, '靜音鐘掛左側青龍牆・柔和圓燈', 10, C.ok)}
      `}
    `, r ? '✅ 靜音鐘掛側牆・圓潤柔燈即換新' : '❌ 掛鐘壓沙發對大門・壞燈不換', r),

    'detail-floor-mirror': (u, r) => wrap(u, C.bgIndoor, `
      ${roomBox()}
      ${doorMark(156, 200, 48, '大門')}
      <rect x="64" y="102" width="84" height="36" rx="6" fill="#e5dfd3" stroke="${C.wallSoft}" stroke-width="1.8"/>
      ${txt(106, 124, '客廳沙發', 10.5, C.ink)}
      ${!r ? `
        <rect x="64" y="54" width="84" height="10" rx="2" fill="#9ed5eb" stroke="${C.sha}" stroke-width="2"/>
        ${txt(106, 48, '沙發背落地鏡', 9.5, C.sha)}
        <rect x="196" y="54" width="76" height="10" rx="2" fill="#9ed5eb" stroke="${C.sha}" stroke-width="2"/>
        ${txt(234, 48, '正對大門落地鏡', 9.5, C.sha)}
        ${shaArrow(u, 190, 192, 232, 68)}
        ${shaArrow(u, 106, 68, 106, 98)}
        ${txt(110, 162, '靠山變虛・怕震倒', 10, C.sha)}
        ${txt(268, 134, '對門散氣', 10, C.sha)}
      ` : `
        <rect x="300" y="96" width="10" height="68" rx="2" fill="#9ed5eb" stroke="${C.ok}" stroke-width="2.2"/>
        ${txt(240, 134, '玄關側牆防爆鏡', 10, C.ok)}
        <rect x="64" y="68" width="84" height="22" rx="4" fill="${C.okSoft}" stroke="${C.ok}" stroke-width="1.5"/>
        ${txt(106, 83, '實牆靠山', 10, C.ok)}
        ${txt(180, 178, '垂直側牆／衣櫃內藏＋防爆膜鎖牆', 10, C.ok)}
      `}
    `, r ? '✅ 側牆防爆固定／衣櫃內藏' : '❌ 落地鏡背沙發・正對大門', r),

    'macro-dead-end': (u, r) => wrap(u, C.bgOutdoor, `
      <!-- 死巷道路 -->
      <path d="M26,90 L214,90 L214,158 L26,158 Z" fill="${C.road}"/>
      <line x1="36" y1="124" x2="196" y2="124" stroke="${C.roadLine}" stroke-width="2" stroke-dasharray="10,7"/>
      <rect x="212" y="76" width="12" height="96" rx="2" fill="${C.wall}"/>
      ${txt(110, 82, '無尾死巷', 10.5, C.muted)}
      <!-- 巷底自家 -->
      ${houseTop(234, 78, 96, 92, '自家', C.houseRoof)}
      ${!r ? `
        <path d="M54,116 Q135,116 198,116" fill="none" stroke="${C.sha}" stroke-width="2.5" stroke-dasharray="5,4"/>
        <path d="M198,132 Q135,132 104,132" fill="none" stroke="${C.sha}" stroke-width="2.5" stroke-dasharray="5,4" marker-end="url(#ar-${u})"/>
        <rect x="132" y="138" width="46" height="16" rx="3" fill="#b84a4a"/>
        ${txt(155, 149, '違停阻道', 8.5, '#fff')}
        ${txt(118, 178, '氣流停滯・消防迴轉受限', 10.5, C.sha)}
      ` : `
        <rect x="164" y="96" width="44" height="56" rx="6" fill="${C.okSoft}" stroke="${C.ok}" stroke-width="1.6" stroke-dasharray="4,3"/>
        ${txt(186, 128, '淨空迴車', 9.5, C.ok)}
        ${plant(228, 86, 8)}${plant(228, 162, 8)}
        <circle cx="234" cy="124" r="6" fill="#ffd866" stroke="${C.gold}" stroke-width="1.5"/>
        ${txt(166, 182, '保持巷道淨空＋門前暖燈綠植＋室內換氣', 10, C.ok)}
      `}
    `, r ? '✅ 巷道淨空＋換氣暖燈活絡生氣' : '❌ 無尾死巷盡頭・氣滯逃生受限', r),

    'outdoor-high-pressure': (u, r) => wrap(u, C.bgOutdoor, `
      <!-- 四周高樓包夾 -->
      <rect x="28" y="42" width="76" height="148" rx="4" fill="#7c9096" stroke="${C.wall}" stroke-width="2"/>
      <rect x="256" y="42" width="76" height="148" rx="4" fill="#7c9096" stroke="${C.wall}" stroke-width="2"/>
      <rect x="112" y="34" width="136" height="52" rx="4" fill="#92a5ab" stroke="${C.wall}" stroke-width="1.8"/>
      ${txt(66, 118, '高樓', 11, '#fff')}${txt(294, 118, '高樓', 11, '#fff')}${txt(180, 64, '後方高樓', 10.5, '#fff')}
      <!-- 中央自家低屋 -->
      ${houseTop(126, 116, 108, 74, '自家', C.houseRoof)}
      ${!r ? `
        ${shaArrow(u, 106, 124, 124, 134)}
        ${shaArrow(u, 254, 124, 236, 134)}
        ${shaArrow(u, 180, 88, 180, 112)}
        ${txt(180, 206, '四面高樓圍困・採光通風極差', 10.5, C.sha)}
      ` : `
        <circle cx="180" cy="140" r="14" fill="#fff0b8" opacity="0.9"/>
        ${txt(180, 144, '補光', 9.5, '#8a5d10')}
        ${plant(138, 178, 8)}${plant(222, 178, 8)}
        ${txt(180, 206, '全光譜補光＋除濕換氣＋淺色開闊裝修', 10, C.ok)}
      `}
    `, r ? '✅ 全光譜補光除濕・淺色紓壓' : '❌ 高壓煞（四面高樓包圍壓迫）', r),

    'outdoor-electromagnetic': (u, r) => wrap(u, C.bgOutdoor, `
      <!-- 左側高壓電塔／變電箱 -->
      <polygon points="74,48 52,164 96,164" fill="none" stroke="#4d5c61" stroke-width="2.6"/>
      <line x1="44" y1="76" x2="104" y2="76" stroke="#4d5c61" stroke-width="2.4"/>
      <line x1="38" y1="106" x2="110" y2="106" stroke="#4d5c61" stroke-width="2.4"/>
      <rect x="114" y="132" width="32" height="32" rx="3" fill="#6f8778" stroke="${C.wall}" stroke-width="1.6"/>
      ${txt(130, 152, '變電', 8.5, '#fff')}
      ${txt(74, 180, '高壓電塔', 10, C.muted)}
      <!-- 右側自家 -->
      ${houseTop(216, 74, 110, 96, '自家', C.houseRoof)}
      ${!r ? `
        <path d="M108,86 L128,80 L122,94 L146,88" fill="none" stroke="${C.sha}" stroke-width="2.5"/>
        ${shaArrow(u, 152, 118, 212, 118)}
        ${txt(184, 198, '高壓電塔／變電箱／基地台沖射', 10.5, C.sha)}
      ` : `
        <rect x="206" y="84" width="8" height="76" rx="2" fill="${C.ok}"/>
        ${plant(194, 102, 9)}${plant(194, 144, 9)}
        <rect x="224" y="140" width="22" height="16" rx="3" fill="#d9c6a5" stroke="#8c5a2b" stroke-width="1.4"/>
        ${txt(184, 198, '百葉厚簾遮視＋氣密隔音＋陶瓷／泰山石穩氣', 9.8, C.ok)}
      `}
    `, r ? '✅ 臥室遠離＋百葉綠植・陶瓷石穩氣' : '❌ 電磁煞（電塔・變電箱・基地台）', r),

    'outdoor-sickle-bridge': (u, r) => wrap(u, C.bgOutdoor, `
      <!-- 弧形高架橋／天橋如鐮刀 -->
      <path d="M24,62 Q178,136 336,62" fill="none" stroke="${C.road}" stroke-width="24" stroke-linecap="round"/>
      <path d="M24,62 Q178,136 336,62" fill="none" stroke="${C.roadLine}" stroke-width="2" stroke-dasharray="10,7"/>
      ${txt(180, 103, '弧形高架／陸橋天橋', 10, '#fff')}
      <!-- 下方自家 -->
      ${houseTop(126, 134, 108, 62, '自家', C.houseRoof)}
      ${!r ? `
        ${shaArrow(u, 144, 108, 156, 132)}
        ${shaArrow(u, 216, 108, 204, 132)}
        ${txt(180, 210, '橋弧如鐮刀橫切門窗・車噪震動強', 10.2, C.sha)}
      ` : `
        <line x1="126" y1="130" x2="234" y2="130" stroke="${C.ok}" stroke-width="4"/>
        ${plant(136, 124, 8)}${plant(180, 122, 8)}${plant(224, 124, 8)}
        ${txt(180, 210, '雙層隔音氣密窗＋柔紗簾＋陽台圓葉綠植緩衝', 9.8, C.ok)}
      `}
    `, r ? '✅ 隔音氣密窗＋陽台綠盾緩衝' : '❌ 鐮刀煞（高架・天橋弧形橫切）', r),

    'outdoor-noise': (u, r) => wrap(u, C.bgOutdoor, `
      <!-- 左側噪音源（幹道／鐵道／工地） -->
      <rect x="26" y="64" width="68" height="108" rx="8" fill="#e6e1d6" stroke="${C.wallSoft}" stroke-width="1.8"/>
      ${txt(60, 94, '幹道鐵路', 10, C.ink)}
      ${txt(60, 114, '夜市工地', 10, C.ink)}
      ${txt(60, 134, '冷氣外機', 10, C.ink)}
      <!-- 右側自家 -->
      ${houseTop(214, 72, 114, 96, '自家臥室', C.houseRoof)}
      ${!r ? `
        <path d="M108,92 Q122,118 108,144" fill="none" stroke="${C.sha}" stroke-width="2.6"/>
        <path d="M126,82 Q144,118 126,154" fill="none" stroke="${C.sha}" stroke-width="2.6"/>
        <path d="M144,72 Q166,118 144,164" fill="none" stroke="${C.sha}" stroke-width="2.6"/>
        ${shaArrow(u, 162, 118, 210, 118)}
        ${txt(180, 198, '長期高分貝／低頻噪音干擾睡眠情緒', 10.2, C.sha)}
      ` : `
        <rect x="200" y="76" width="12" height="88" rx="3" fill="#cde8f5" stroke="${C.ok}" stroke-width="2.4"/>
        ${txt(172, 92, '膠合氣密窗', 9.5, C.ok)}
        <rect x="220" y="84" width="6" height="72" rx="2" fill="${C.ok}"/>
        ${txt(180, 198, '膠合氣密窗＋厚吸音簾＋全熱交換關窗換氣', 9.8, C.ok)}
      `}
    `, r ? '✅ 升級膠合氣密窗＋厚簾關窗換氣' : '❌ 聲煞（幹道・鐵路・工地噪音）', r),

    'outdoor-odor': (u, r) => wrap(u, C.bgOutdoor, `
      <!-- 左側異味源（垃圾／水溝／油煙） -->
      <rect x="26" y="64" width="70" height="108" rx="8" fill="#dfe3d5" stroke="#6f7a58" stroke-width="1.8"/>
      ${txt(61, 94, '垃圾回收', 10, C.ink)}
      ${txt(61, 114, '臭水溝', 10, C.ink)}
      ${txt(61, 134, '餐飲油煙', 10, C.ink)}
      <!-- 右側自家 -->
      ${houseTop(214, 72, 114, 96, '自家', C.houseRoof)}
      ${!r ? `
        <path d="M106,96 Q128,84 150,96 T194,96" fill="none" stroke="${C.sha}" stroke-width="2.6"/>
        <path d="M106,120 Q128,108 150,120 T194,120" fill="none" stroke="${C.sha}" stroke-width="2.6"/>
        <path d="M106,144 Q128,132 150,144 T194,144" fill="none" stroke="${C.sha}" stroke-width="2.6"/>
        ${shaArrow(u, 186, 120, 212, 120)}
        ${txt(180, 198, '異味油煙隨風飄入・影響呼吸衛生', 10.2, C.sha)}
      ` : `
        <rect x="202" y="76" width="10" height="88" rx="3" fill="${C.okSoft}" stroke="${C.ok}" stroke-width="2.2"/>
        <rect x="224" y="130" width="32" height="26" rx="4" fill="#e7f7ef" stroke="${C.ok}" stroke-width="1.6"/>
        ${txt(240, 147, '清淨', 9, C.ok)}
        ${plant(298, 148, 9)}
        ${txt(180, 198, '氣密窗＋排氣逆止閥＋活性碳清淨與竹炭淨味', 9.6, C.ok)}
      `}
    `, r ? '✅ 氣密阻隔＋逆止閥＋活性碳淨化' : '❌ 味煞（垃圾場・水溝・油煙異味）', r)
  };

  window.renderFengshuiDiagram = function (id, showRemedy) {
    const fn = DRAWERS[id];
    const uid = id.replace(/[^a-z0-9]/gi, '') + (showRemedy ? 'r' : 's');
    if (!fn) {
      return wrap(uid, C.bgIndoor, txt(180, 112, '風水格局圖解', 14, C.ink), '圖解', !!showRemedy);
    }
    return fn(uid, !!showRemedy);
  };

  // 全景鳥瞰互動導覽圖（室內外皆繪製迷你建築家具小圖解，點選任區直接篩出禁忌）
  window.renderPanoramaMap = function (activeArea) {
    const zone = (id, x, y, w, h, title, sub, fill, stroke, miniArt = '') => {
      const on = activeArea === id;
      return `<g class="pano-zone ${on ? 'active' : ''}" data-area="${id}" role="button" tabindex="0">
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${on ? '#d9f2e6' : fill}" stroke="${on ? C.ok : stroke}" stroke-width="${on ? 3.5 : 2}"/>
        ${miniArt}
        ${txt(x + w / 2, y + h - 24, title, 13, on ? '#0f5c3a' : C.ink)}
        ${txt(x + w / 2, y + h - 8, sub, 10.5, on ? '#1a754d' : C.muted, 'middle', 500)}
      </g>`;
    };

    const artSurround = `
      <g opacity="0.92">
        <path d="M36,92 Q66,42 96,92 Z" fill="#89aa9e"/>
        <path d="M74,92 Q108,34 142,92 Z" fill="#6b8f82"/>
        <rect x="134" y="62" width="28" height="30" rx="2" fill="#d9c8b4" stroke="#856b4d" stroke-width="1.4"/>
        <polygon points="130,62 148,48 166,62" fill="#b86b42"/>
        ${plant(48, 86, 8)}${plant(118, 88, 7)}
      </g>`;

    const artExterior = `
      <g opacity="0.94">
        <rect x="592" y="38" width="38" height="54" rx="2" fill="#8fa4ab" stroke="#475c63" stroke-width="1.5"/>
        <rect x="642" y="38" width="38" height="54" rx="2" fill="#8fa4ab" stroke="#475c63" stroke-width="1.5"/>
        <rect x="630" y="38" width="12" height="54" fill="${C.shaSoft}"/>
        <line x1="636" y1="42" x2="636" y2="90" stroke="${C.sha}" stroke-width="2.5" stroke-dasharray="4,3"/>
        <line x1="704" y1="42" x2="704" y2="92" stroke="#4d5c61" stroke-width="4"/>
        <line x1="690" y1="54" x2="718" y2="54" stroke="#4d5c61" stroke-width="2.2"/>
        <line x1="690" y1="68" x2="718" y2="68" stroke="#4d5c61" stroke-width="2.2"/>
      </g>`;

    const artBedroom = `
      <g>
        <rect x="236" y="66" width="64" height="52" rx="4" fill="#d3e5eb" stroke="#537785" stroke-width="1.6"/>
        <rect x="236" y="66" width="64" height="7" rx="2" fill="#8c5a2b"/>
        <rect x="242" y="76" width="22" height="10" rx="3" fill="#fff" stroke="#9ab6c0"/>
        <rect x="272" y="76" width="22" height="10" rx="3" fill="#fff" stroke="#9ab6c0"/>
        <rect x="312" y="68" width="48" height="22" rx="3" fill="#e8dcc8" stroke="#857054" stroke-width="1.4"/>
        <circle cx="336" cy="103" r="8" fill="#d9e7ec" stroke="#537785" stroke-width="1.4"/>
      </g>`;

    const artKitchen = `
      <g>
        <rect x="400" y="66" width="124" height="30" rx="4" fill="#f3eee6" stroke="#8a7a68" stroke-width="1.4"/>
        <rect x="406" y="70" width="44" height="22" rx="3" fill="#fff3ee" stroke="${C.fire}" stroke-width="1.5"/>
        <circle cx="420" cy="81" r="4.5" fill="none" stroke="${C.fire}" stroke-width="1.6"/>
        <circle cx="436" cy="81" r="4.5" fill="none" stroke="${C.fire}" stroke-width="1.6"/>
        <rect x="476" y="70" width="42" height="22" rx="3" fill="#eaf6fb" stroke="#2d89b5" stroke-width="1.5"/>
        <rect x="482" y="74" width="30" height="14" rx="2" fill="#cde8f5"/>
        <line x1="454" y1="81" x2="472" y2="81" stroke="${C.sha}" stroke-width="2" stroke-dasharray="3,2"/>
      </g>`;

    const artBath = `
      <g>
        <rect x="342" y="185" width="16" height="6" rx="1.5" fill="#d5e5ea" stroke="#4e8ca6" stroke-width="1.2"/>
        <ellipse cx="350" cy="199" rx="7" ry="8.5" fill="#fff" stroke="#4e8ca6" stroke-width="1.4"/>
        <rect x="388" y="186" width="30" height="19" rx="3" fill="#e3f3fa" stroke="#4e8ca6" stroke-width="1.4"/>
        <circle cx="403" cy="195" r="2.2" fill="#4e8ca6"/>
      </g>`;

    const artLiving = `
      <g>
        <rect x="234" y="190" width="68" height="22" rx="5" fill="#e3d9c6" stroke="#8f7850" stroke-width="1.5"/>
        <rect x="242" y="220" width="52" height="24" rx="4" fill="#fff" stroke="#b39f7d" stroke-width="1.4"/>
        ${plant(240, 256, 7)}
        <rect x="256" y="252" width="42" height="8" rx="2" fill="#6b7f87"/>
      </g>`;

    const artEntry = `
      <g>
        <rect x="462" y="190" width="60" height="8" rx="2" fill="#c88d52" stroke="#7d5126" stroke-width="1.2"/>
        <rect x="466" y="210" width="52" height="34" fill="#ebe3d5" stroke="#857766" stroke-width="1.3"/>
        <line x1="466" y1="219" x2="518" y2="219" stroke="#857766" stroke-width="1"/>
        <line x1="466" y1="227" x2="518" y2="227" stroke="#857766" stroke-width="1"/>
        <line x1="466" y1="236" x2="518" y2="236" stroke="#857766" stroke-width="1"/>
        <path d="M472,258 A18,18 0 0,1 490,246" fill="none" stroke="${C.woodDark}" stroke-width="1.6" stroke-dasharray="3,2"/>
      </g>`;

    const artYard = `
      <g opacity="0.94">
        <rect x="34" y="200" width="140" height="36" rx="6" fill="#63b57d" opacity="0.35" stroke="#2f8c56" stroke-width="1.2"/>
        <ellipse cx="76" cy="218" rx="22" ry="11" fill="${C.water}" stroke="#2d89b5" stroke-width="1.4"/>
        ${plant(138, 214, 10)}${plant(156, 222, 8)}
        <rect x="108" y="218" width="16" height="5" rx="1" fill="#c88d52"/>
        <rect x="108" y="225" width="16" height="5" rx="1" fill="#c88d52"/>
      </g>`;

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 416" class="pano-svg" role="img" aria-label="房屋內外環境互動風水導覽圖">
      <rect width="760" height="416" rx="16" fill="#edf4f3"/>
      <!-- 大環境馬路 -->
      <path d="M 16 350 L 744 350 L 744 402 L 16 402 Z" fill="#6f7e84" rx="8"/>
      <line x1="28" y1="376" x2="732" y2="376" stroke="#f6e7c1" stroke-width="2.5" stroke-dasharray="14,10"/>
      ${zone('road', 210, 342, 340, 62, '🛣️ 大馬路・彎道・車道水勢', '點此查看：路沖、反弓、剪刀、無尾巷', '#f5f1e6', '#3d4c52')}

      <!-- 周邊大環境與室外形煞 -->
      ${zone('surround', 20, 22, 168, 146, '⛰️ 周邊大環境', '醫院廟宇・地勢・高壓圍困', '#e2eceb', '#6d8a91', artSurround)}
      ${zone('exterior', 572, 22, 168, 146, '🏙️ 窗外室外形煞', '天斬・壁刀・電磁・聲光味', '#e2eceb', '#6d8a91', artExterior)}

      <!-- 主屋體外框 -->
      <rect x="206" y="22" width="348" height="298" rx="14" fill="#fffdf8" stroke="#1b4d5a" stroke-width="4.5"/>
      ${txt(380, 44, '🏠 自家住宅平面圖（點擊任一空間檢視該區禁忌）', 13, '#1b4d5a')}

      <!-- 室內各分區（內含迷你家具與格局小圖解） -->
      ${zone('bedroom', 222, 56, 152, 114, '🛏️ 臥室與書房', '壓樑・床頭・鏡・書桌', '#eef4f7', '#587c8a', artBedroom)}
      ${zone('kitchen', 386, 56, 152, 114, '🔥 廚房與水火', '水火沖・灶靠・冰箱米缸', '#fdf0ea', '#c96f4b', artKitchen)}
      ${zone('bath', 322, 178, 116, 70, '🚿 中央衛浴', '居中・漏水壁癌', '#eaf4f7', '#4e8ca6', artBath)}
      ${zone('living', 222, 178, 92, 128, '🛋️ 客廳', '穿堂・財位・時鐘', '#f7f3e8', '#a38958', artLiving)}
      ${zone('entry', 446, 178, 92, 128, '🚪 玄關梯', '三見・門尺・階數', '#f5ede0', '#966c3e', artEntry)}
      <rect x="348" y="315" width="64" height="9" rx="2" fill="#8c5a2b"/>
      ${txt(380, 304, '▲ 大門入口', 11.5, '#8c5a2b')}

      <!-- 左下：庭院門階池塘草皮專區 -->
      ${zone('yard', 20, 186, 168, 134, '🌿 庭院・門階・池塘', '戶外階・滴水房・草皮樹種', '#e6f3ea', '#3e8c5e', artYard)}

      <rect x="572" y="186" width="168" height="134" rx="12" fill="#f7faf9" stroke="#c8dad7" stroke-width="1.5"/>
      ${txt(656, 214, '🧭 順風順水口訣', 13, '#0f4c5c')}
      ${txt(656, 240, '藏風聚氣・前明後靠', 11.5, C.muted, 'middle', 500)}
      ${txt(656, 260, '明廳暗房・潔污分離', 11.5, C.muted, 'middle', 500)}
      ${txt(656, 280, '單階生老・水火相濟', 11.5, C.muted, 'middle', 500)}
      ${txt(656, 300, '點小圖即可全螢幕放大', 11, C.ok, 'middle', 700)}
    </svg>`;
  };

  // 四象方位吉格視覺圖（左青龍・右白虎・前朱雀・後玄武；支援動態坐向標註）
  window.renderFourBeastsDiagram = function (info) {
    const f = info || {
      label: '坐北朝南',
      gua: '坎宅',
      deg: 180,
      back: '北',
      front: '南',
      left: '東',
      right: '西'
    };
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 320" role="img" aria-label="${f.label}四象方位圖">
      <rect width="600" height="320" rx="14" fill="#f4f8f6"/>
      <!-- 後玄武（靠山） -->
      <path d="M110,94 Q210,16 300,50 Q390,16 490,94 Z" fill="#5b7f6f" opacity="0.92"/>
      ${txt(300, 74, `後・玄武【${f.back}方】（靠山宜高厚穩固）`, 12.5, '#ffffff')}
      <!-- 左青龍（坐屋向門之左側） -->
      <rect x="34" y="102" width="142" height="114" rx="12" fill="#d9f0e4" stroke="#1f8758" stroke-width="2"/>
      ${txt(105, 140, `左・青龍【${f.left}方】`, 13, '#146641')}
      ${txt(105, 162, '吉動方・宜略高活絡', 11, '#2c6e50', 'middle', 500)}
      ${txt(105, 182, '代表貴人、事業與生機', 11, '#2c6e50', 'middle', 500)}
      <!-- 右白虎 -->
      <rect x="424" y="102" width="142" height="114" rx="12" fill="#f7efe3" stroke="#b58342" stroke-width="2"/>
      ${txt(495, 140, `右・白虎【${f.right}方】`, 13, '#8a5d22')}
      ${txt(495, 162, '靜守方・宜略低忌逼壓', 11, '#8c6b3f', 'middle', 500)}
      ${txt(495, 182, '「寧可青龍高萬丈，', 10.5, '#8c6b3f', 'middle', 500)}
      ${txt(495, 198, '莫教白虎抬頭望」', 10.5, '#8c6b3f', 'middle', 500)}
      <!-- 中央自家明堂 -->
      <rect x="212" y="112" width="176" height="94" rx="10" fill="#ffffff" stroke="#0f4c5c" stroke-width="3"/>
      ${txt(300, 142, `🏠 ${f.label}（${f.gua}）`, 13.5, '#0f4c5c')}
      ${txt(300, 164, `面向大門朝向約 ${f.deg}°`, 11.5, '#19687a', 'middle', 700)}
      ${txt(300, 186, '方向以屋內望向大門為準', 10.5, C.muted, 'middle', 500)}
      <!-- 前朱雀（明堂） -->
      <rect x="120" y="232" width="360" height="68" rx="12" fill="#e2f2f7" stroke="#2c7fa1" stroke-width="2"/>
      ${txt(300, 260, `前・朱雀明堂【${f.front}方】（宜寬闊明亮・忌高牆逼壓）`, 12.8, '#1b5f7a')}
      ${txt(300, 282, '若有平緩玉帶水或寬闊公園綠地，最利納氣聚財', 11, '#396f85', 'middle', 500)}
    </svg>`;
  };
})();
