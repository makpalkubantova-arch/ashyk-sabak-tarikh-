/* Дәстүрлі қоғамның кейіпкерлері — портреттер (SVG). Барлығы ойдан шығарылған жалпы бейнелер. */
(() => {
const SK = { a: ["#f6d2ad", "#d9a275"], b: ["#eec29a", "#c98d5c"], c: ["#e6b58a", "#b97a48"] };
const PEOPLE = {
  "Төрелер":    { hat: "bork", robe: ["#c0392b", "#6e1410"], trim: "#f2c14e", shirt: "#fff3d6", beard: "short", hair: "#2a1a10", skin: "a", bg: ["#ffe7a8", "#d4a017"], acc: "sceptre", fur: true },
  "Қожалар":    { hat: "turban", robe: ["#2f8f6a", "#14513a"], trim: "#f2e6c8", shirt: "#ffffff", beard: "long", hair: "#3a2a1a", skin: "b", bg: ["#e8f6ee", "#4fa37f"], acc: "beads" },
  "Билер":      { hat: "takia", robe: ["#5a2a6e", "#2a1038"], trim: "#f2c14e", shirt: "#f3e6cc", beard: "white", hair: "#e9e4da", skin: "b", bg: ["#f3e3ff", "#8a5aa8"], acc: "staff", old: true },
  "Батырлар":   { hat: "helmet", robe: ["#8e9aa8", "#3e4652"], trim: "#c0392b", shirt: "#c9d1db", beard: "mous", hair: "#1e140c", skin: "c", bg: ["#ffd9c8", "#c0392b"], acc: "spear", armor: true },
  "Байлар":     { hat: "tymak", robe: ["#1f6f8b", "#0f3a4a"], trim: "#f2c14e", shirt: "#fff3d6", beard: "short", hair: "#2a1a10", skin: "a", bg: ["#d8f4f7", "#1f9aa8"], acc: "whip", plump: true },
  "Шаруалар":   { hat: "kalpak", robe: ["#9a6a3a", "#5a3a1a"], trim: "#d9c3a0", shirt: "#efe3cc", beard: "none", hair: "#2a1a10", skin: "c", bg: ["#f6ecd2", "#a8863a"], acc: "crook" },
  "Төлеңгіттер":{ hat: "guard", robe: ["#6e3a1e", "#3a1a0a"], trim: "#c9a24a", shirt: "#d9c3a0", beard: "mous", hair: "#1e140c", skin: "c", bg: ["#f3dcc6", "#8a4a24"], acc: "bow" },
  "Құлдар мен күңдер": { hat: "cap", robe: ["#8a8072", "#4f483e"], trim: "#8a8072", shirt: "#cfc6b6", beard: "none", hair: "#2a1a10", skin: "c", bg: ["#ece7df", "#8a8072"], acc: "jug" }
};
function hat(t, o) {
  switch (t) {
    case "bork": return `<path d="M70 70 Q72 30 100 26 Q128 30 130 70Z" fill="url(#P_red)"/><path d="M78 60 Q100 40 122 60" stroke="#f2c14e" stroke-width="2.5" fill="none"/><circle cx="100" cy="44" r="4" fill="#f2c14e"/>
      <rect x="62" y="62" width="76" height="22" rx="11" fill="#5a3a22"/><path d="M64 66 h72 M64 72 h72 M64 78 h72" stroke="#7a5232" stroke-width="2" stroke-dasharray="3 3"/>
      <g fill="#fff" stroke="#d9d2c4" stroke-width=".8"><path d="M100 28 Q92 8 96 2 Q100 12 100 28Z"/><path d="M100 28 Q106 6 112 4 Q106 16 100 28Z"/><path d="M100 28 Q100 4 102 0 Q104 14 100 28Z"/></g>`;
    case "turban": return `<ellipse cx="100" cy="64" rx="42" ry="26" fill="#ffffff"/><path d="M60 66 Q100 44 140 62 M62 74 Q100 54 138 72 M70 56 Q100 40 132 54" stroke="#d9d2c4" stroke-width="2.2" fill="none"/><ellipse cx="100" cy="44" rx="16" ry="8" fill="#2f8f6a"/><ellipse cx="92" cy="56" rx="14" ry="5" fill="#fff" opacity=".7"/>`;
    case "takia": return `<path d="M70 82 Q70 50 100 48 Q130 50 130 82 Q100 72 70 82Z" fill="#2a1038"/><path d="M76 74 Q100 64 124 74" stroke="#f2c14e" stroke-width="2.5" fill="none"/><path d="M90 60 q10 -8 20 0 q-10 8 -20 0Z" fill="none" stroke="#f2c14e" stroke-width="1.8"/>`;
    case "helmet": return `<path d="M66 86 Q66 40 100 12 Q134 40 134 86Z" fill="url(#P_steel)"/><path d="M68 80 Q100 70 132 80" stroke="#c9a24a" stroke-width="4" fill="none"/><rect x="97" y="78" width="6" height="30" rx="2" fill="url(#P_steel)"/>
      <path d="M100 12 Q104 -2 116 2 Q106 6 104 14Z" fill="#c0392b"/><circle cx="100" cy="13" r="4" fill="#c9a24a"/>
      <path d="M64 84 Q60 120 70 136 L80 136 Q74 112 76 86Z M136 84 Q140 120 130 136 L120 136 Q126 112 124 86Z" fill="#7d8794"/><path d="M66 92 h12 M66 100 h12 M66 108 h12 M66 116 h12 M122 92 h12 M122 100 h12 M122 108 h12 M122 116 h12" stroke="#5a636e" stroke-width="2" stroke-dasharray="2 2"/>`;
    case "tymak": return `<path d="M58 70 Q58 34 100 30 Q142 34 142 70 L144 120 Q134 130 126 120 L124 84 L76 84 L74 120 Q66 130 56 120Z" fill="#7a5232"/><path d="M62 70 Q100 56 138 70" stroke="#9a6e46" stroke-width="10" fill="none"/>
      <path d="M74 66 Q76 38 100 36 Q124 38 126 66Z" fill="url(#P_red)"/><path d="M60 90 v24 M140 90 v24 M66 76 h68" stroke="#9a6e46" stroke-width="3" stroke-dasharray="3 3"/>`;
    case "kalpak": return `<path d="M72 78 L92 26 Q100 18 108 26 L128 78Z" fill="#fbf6ea"/><path d="M78 64 L94 28 M122 64 L106 28" stroke="#d9cdb4" stroke-width="2"/><path d="M66 80 Q66 68 78 66 L84 80Z M134 80 Q134 68 122 66 L116 80Z" fill="#1e140c"/><rect x="70" y="72" width="60" height="10" rx="4" fill="#fbf6ea"/>`;
    case "guard": return `<path d="M70 80 Q70 38 100 30 Q130 38 130 80Z" fill="#7a4a24"/><path d="M70 78 h60" stroke="#c9a24a" stroke-width="5"/><path d="M100 30 v-10" stroke="#c9a24a" stroke-width="4"/><circle cx="100" cy="18" r="4" fill="#c9a24a"/>`;
    case "cap": return `<path d="M70 82 Q70 54 100 52 Q130 54 130 82 Q100 76 70 82Z" fill="#6e665a"/>`;
  }
  return "";
}
function acc(a) {
  switch (a) {
    case "staff": return `<path d="M168 220 L158 80" stroke="#7a4a24" stroke-width="7" stroke-linecap="round"/><circle cx="158" cy="78" r="9" fill="url(#P_gold)"/>`;
    case "spear": return `<path d="M172 220 L166 40" stroke="#6e3a1e" stroke-width="5"/><path d="M166 14 L174 44 L158 44Z" fill="url(#P_steel)"/><path d="M160 48 q6 10 12 0" stroke="#c0392b" stroke-width="4" fill="none"/>
      <ellipse cx="44" cy="186" rx="26" ry="30" fill="url(#P_red)" stroke="#c9a24a" stroke-width="4"/><circle cx="44" cy="186" r="7" fill="#c9a24a"/>`;
    case "sceptre": return `<path d="M164 220 L160 110" stroke="url(#P_gold)" stroke-width="6"/><circle cx="160" cy="104" r="10" fill="url(#P_gold)"/><circle cx="160" cy="104" r="4" fill="#c0392b"/>`;
    case "beads": return `<g fill="#7a4a24">${Array.from({ length: 11 }, (_, i) => `<circle cx="${88 + Math.sin(i / 10 * Math.PI) * 30}" cy="${190 + i * 2.2}" r="3.2"/>`).join("")}</g><circle cx="100" cy="216" r="5" fill="#2f8f6a"/>`;
    case "whip": return `<path d="M160 214 L172 150" stroke="#5a3a1a" stroke-width="6" stroke-linecap="round"/><path d="M172 150 Q190 120 168 100 Q150 86 162 70" stroke="#3a2412" stroke-width="3" fill="none"/><rect x="155" y="196" width="10" height="10" fill="#f2c14e" transform="rotate(10 160 200)"/>`;
    case "crook": return `<path d="M166 220 L160 70 Q160 50 176 52 Q188 56 184 70" stroke="#8a5a2a" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    case "bow": return `<path d="M30 70 Q70 140 30 210" stroke="#6e3a1e" stroke-width="6" fill="none"/><path d="M30 70 L30 210" stroke="#e9dcc4" stroke-width="1.5"/>
      <rect x="150" y="120" width="20" height="70" rx="6" fill="#8a4a24" transform="rotate(-14 160 155)"/><path d="M152 118 l4 -18 M160 116 l2 -20 M168 118 l0 -18" stroke="#d9c3a0" stroke-width="3"/>`;
    case "jug": return `<path d="M150 214 Q140 186 152 172 L150 160 L172 160 L170 172 Q182 186 172 214Z" fill="url(#P_copper)"/><path d="M172 176 q14 6 4 22" stroke="#8a4a24" stroke-width="4" fill="none"/>`;
  }
  return "";
}
window.portrait = function (name, uid = "") {
  const o = PEOPLE[name]; if (!o) return "";
  const id = "pt" + uid + Object.keys(PEOPLE).indexOf(name), sk = SK[o.skin], w = o.plump ? 1.12 : 1;
  const beard = { none: "", mous: `<path d="M86 124 Q100 116 114 124 Q108 128 100 125 Q92 128 86 124Z" fill="${o.hair}"/>`,
    short: `<path d="M86 124 Q100 116 114 124 Q108 128 100 125 Q92 128 86 124Z" fill="${o.hair}"/><path d="M78 120 Q80 146 100 150 Q120 146 122 120 Q114 136 100 136 Q86 136 78 120Z" fill="${o.hair}"/>`,
    long: `<path d="M86 124 Q100 116 114 124 Q108 128 100 125 Q92 128 86 124Z" fill="${o.hair}"/><path d="M76 116 Q78 164 100 176 Q122 164 124 116 Q116 138 100 138 Q84 138 76 116Z" fill="${o.hair}"/>`,
    white: `<path d="M84 124 Q100 114 116 124 Q108 130 100 126 Q92 130 84 124Z" fill="#f4f1ea"/><path d="M74 114 Q76 172 100 186 Q124 172 126 114 Q116 140 100 140 Q84 140 74 114Z" fill="#f4f1ea"/><path d="M90 150 q10 20 20 0 M86 140 q14 30 28 0" stroke="#d9d4ca" stroke-width="1.5" fill="none"/>` }[o.beard];
  return `<svg viewBox="0 0 200 220" class="portrait" role="img" aria-label="${name}"><defs>
    <radialGradient id="${id}bg" cx="50%" cy="38%" r="70%"><stop offset="0" stop-color="${o.bg[0]}"/><stop offset="1" stop-color="${o.bg[1]}"/></radialGradient>
    <linearGradient id="${id}robe" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${o.robe[0]}"/><stop offset="1" stop-color="${o.robe[1]}"/></linearGradient>
    <radialGradient id="${id}skin" cx="42%" cy="38%" r="70%"><stop offset="0" stop-color="${sk[0]}"/><stop offset="1" stop-color="${sk[1]}"/></radialGradient>
    <clipPath id="${id}c"><path d="M4 100 A96 96 0 0 1 196 100 L196 220 L4 220Z"/></clipPath></defs>
    <path d="M4 100 A96 96 0 0 1 196 100 L196 220 L4 220Z" fill="url(#${id}bg)"/>
    <g fill="#fff" opacity=".18">${o.bg ? `<circle cx="100" cy="100" r="80"/><circle cx="100" cy="100" r="60" fill="none" stroke="#fff" stroke-width="2"/>` : ""}</g>
    <g clip-path="url(#${id}c)">
      <path d="M${100 - 84 * w} 222 Q${100 - 76 * w} 160 ${100 - 32 * w} 150 L${100 + 32 * w} 150 Q${100 + 76 * w} 160 ${100 + 84 * w} 222Z" fill="url(#${id}robe)"/>
      ${o.armor ? `<g fill="none" stroke="#5a636e" stroke-width="1.6" opacity=".8">${Array.from({ length: 5 }, (_, r) => Array.from({ length: 9 }, (_, i) => `<path d="M${36 + i * 16 + (r % 2) * 8} ${166 + r * 11} q8 9 16 0"/>`).join("")).join("")}</g>` : ""}
      ${o.fur ? `<path d="M${100 - 34 * w} 152 Q100 168 ${100 + 34 * w} 152 L${100 + 30} 172 Q100 182 ${100 - 30} 172Z" fill="#5a3a22"/><path d="M70 160 h60 M72 166 h56" stroke="#7a5232" stroke-width="2" stroke-dasharray="3 3"/>` : ""}
      <path d="M86 150 L100 186 L114 150Z" fill="${o.shirt}"/>
      <path d="M${100 - 30 * w} 152 L100 206 L${100 + 30 * w} 152" stroke="${o.trim}" stroke-width="6" fill="none"/>
      <path d="M${100 - 30 * w} 152 L100 206 L${100 + 30 * w} 152" stroke="#fff" stroke-width="1.2" fill="none" opacity=".5"/>
      <rect x="89" y="128" width="22" height="26" rx="8" fill="${sk[1]}"/>
      <ellipse cx="${100 - 31 * (o.plump ? 1.08 : 1)}" cy="108" rx="6" ry="9" fill="${sk[1]}"/><ellipse cx="${100 + 31 * (o.plump ? 1.08 : 1)}" cy="108" rx="6" ry="9" fill="${sk[1]}"/>
      <ellipse cx="100" cy="104" rx="${o.plump ? 33 : 30}" ry="36" fill="url(#${id}skin)"/>
      <path d="M80 92 Q88 87 95 91 M105 91 Q112 87 120 92" stroke="${o.old ? "#d9d4ca" : o.hair}" stroke-width="3.4" stroke-linecap="round" fill="none"/>
      <path d="M83 102 Q88 98 94 102 Q88 105 83 102Z M106 102 Q112 98 117 102 Q112 105 106 102Z" fill="#1e140c"/><circle cx="89.5" cy="101.3" r=".9" fill="#fff"/><circle cx="112.5" cy="101.3" r=".9" fill="#fff"/>
      ${o.old ? `<path d="M80 108 q6 3 12 0 M108 108 q6 3 12 0 M86 82 q14 -4 28 0" stroke="${sk[1]}" stroke-width="1.4" fill="none"/>` : ""}
      <path d="M100 104 Q97 114 100 117 Q103 118 105 116" stroke="${sk[1]}" stroke-width="2" fill="none" stroke-linecap="round"/>
      <ellipse cx="84" cy="114" rx="6" ry="3.5" fill="#e88a7a" opacity=".35"/><ellipse cx="116" cy="114" rx="6" ry="3.5" fill="#e88a7a" opacity=".35"/>
      <path d="M93 126 Q100 130 107 126" stroke="#8a3a2a" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      ${beard}
      ${hat(o.hat, o)}
      ${acc(o.acc)}
    </g>
    <path d="M4 100 A96 96 0 0 1 196 100" fill="none" stroke="url(#P_gold)" stroke-width="5"/>
  </svg>`;
};
/* ортақ градиенттер — бір рет */
document.addEventListener("DOMContentLoaded", () => {
  document.body.insertAdjacentHTML("afterbegin", `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
    <linearGradient id="P_gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset=".5" stop-color="#f2c14e"/><stop offset="1" stop-color="#a8781f"/></linearGradient>
    <linearGradient id="P_red" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e0413a"/><stop offset="1" stop-color="#7a1912"/></linearGradient>
    <linearGradient id="P_steel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6e7884"/><stop offset=".35" stop-color="#eef2f6"/><stop offset=".7" stop-color="#a8b2bd"/><stop offset="1" stop-color="#5a636e"/></linearGradient>
    <linearGradient id="P_copper" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a4a24"/><stop offset=".4" stop-color="#e2a060"/><stop offset="1" stop-color="#7a3a18"/></linearGradient></defs></svg>`);
});
})();
