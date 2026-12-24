// Hand-drawn SVG artwork for R.N Technologies & Services.
// Everything is built from inline shapes so the illustrations stay sharp,
// load instantly and share one visual language: thick ink outlines, flat
// process colours and a little mischief.

const SVG_OPEN =
  '<svg viewBox="0 0 300 310" xmlns="http://www.w3.org/2000/svg" role="presentation" stroke-linecap="round" stroke-linejoin="round">';

/* ------------------------------------------------------------------ */
/*  CREW                                                               */
/* ------------------------------------------------------------------ */

const lappy = `${SVG_OPEN}
  <ellipse cx="150" cy="292" rx="104" ry="12" fill="#28282F" opacity=".16"/>
  <g class="char">
    <!-- legs + sneakers -->
    <path d="M121 224 116 264M179 224 184 264" stroke="#28282F" stroke-width="10" fill="none"/>
    <rect x="84" y="260" width="50" height="24" rx="12" fill="#F0941F" stroke="#28282F" stroke-width="6"/>
    <rect x="166" y="260" width="50" height="24" rx="12" fill="#F0941F" stroke="#28282F" stroke-width="6"/>
    <path d="M92 278h34M174 278h34" stroke="#fff" stroke-width="5" opacity=".7"/>
    <!-- arms -->
    <path d="M92 168C66 176 44 166 30 144" stroke="#28282F" stroke-width="10" fill="none"/>
    <circle cx="26" cy="139" r="13" fill="#fff" stroke="#28282F" stroke-width="5"/>
    <g class="char-arm char-arm--wave">
      <path d="M208 168C236 158 254 138 260 112" stroke="#28282F" stroke-width="10" fill="none"/>
      <circle cx="261" cy="103" r="14" fill="#fff" stroke="#28282F" stroke-width="5"/>
      <path d="M254 96v-9M262 94v-11M269 98l5-8" stroke="#28282F" stroke-width="4"/>
    </g>
    <!-- base -->
    <rect x="50" y="204" width="200" height="32" rx="16" fill="#C63D28" stroke="#28282F" stroke-width="6"/>
    <path d="M80 221h46" stroke="#F0941F" stroke-width="6"/>
    <circle cx="205" cy="221" r="6" fill="#F0941F"/>
    <!-- lid -->
    <g class="char-lid">
      <rect x="68" y="48" width="164" height="164" rx="20" fill="#3E3E4A" stroke="#28282F" stroke-width="6"/>
      <rect x="82" y="62" width="136" height="124" rx="11" fill="#E4ECF4" stroke="#28282F" stroke-width="5"/>
      <circle cx="150" cy="55" r="2.6" fill="#F0941F"/>
      <rect class="eye eye--a" x="111" y="102" width="17" height="28" rx="8.5" fill="#28282F"/>
      <rect class="eye eye--b" x="172" y="102" width="17" height="28" rx="8.5" fill="#28282F"/>
      <path d="M124 146Q150 170 176 146" stroke="#28282F" stroke-width="7" fill="none"/>
      <circle cx="104" cy="145" r="8" fill="#3D7EBF" opacity=".45"/>
      <circle cx="196" cy="145" r="8" fill="#3D7EBF" opacity=".45"/>
      <path d="M190 72l10 0M195 67l0 10" stroke="#28282F" stroke-width="3" opacity=".35"/>
    </g>
    <!-- floating sparkles -->
    <path class="sparkle sparkle--one" d="M244 50l5 13 13 5-13 5-5 13-5-13-13-5 13-5 5-13Z" fill="#F0941F" stroke="#28282F" stroke-width="4"/>
    <path d="M50 82l3 8 8 3-8 3-3 8-3-8-8-3 8-3 3-8Z" fill="#F0941F"/>
  </g>
</svg>`;

const rollo = `${SVG_OPEN}
  <ellipse cx="150" cy="294" rx="108" ry="12" fill="#28282F" opacity=".16"/>
  <g class="char">
    <!-- legs + sneakers -->
    <path d="M122 236 118 268M178 236 182 268" stroke="#28282F" stroke-width="10" fill="none"/>
    <rect x="86" y="264" width="50" height="24" rx="12" fill="#F0941F" stroke="#28282F" stroke-width="6"/>
    <rect x="164" y="264" width="50" height="24" rx="12" fill="#F0941F" stroke="#28282F" stroke-width="6"/>
    <path d="M94 282h34M172 282h34" stroke="#fff" stroke-width="5" opacity=".7"/>
    <!-- arms -->
    <path d="M58 176C34 182 22 200 24 222" stroke="#28282F" stroke-width="10" fill="none"/>
    <circle cx="24" cy="228" r="13" fill="#fff" stroke="#28282F" stroke-width="5"/>
    <g class="char-arm char-arm--wave">
      <path d="M242 174C266 160 278 140 282 118" stroke="#28282F" stroke-width="10" fill="none"/>
      <circle cx="284" cy="109" r="14" fill="#fff" stroke="#28282F" stroke-width="5"/>
      <path d="M277 102v-9M285 100v-11M292 104l5-8" stroke="#28282F" stroke-width="4"/>
    </g>
    <!-- top paper tuft -->
    <g class="char-paper">
      <rect x="108" y="18" width="84" height="94" rx="10" fill="#fff" stroke="#28282F" stroke-width="6"/>
      <path d="M124 44h52" stroke="#F0941F" stroke-width="7"/>
      <path d="M124 60h36" stroke="#F0941F" stroke-width="7"/>
      <path d="M124 76h46" stroke="#3D7EBF" stroke-width="7"/>
    </g>
    <!-- body -->
    <rect x="42" y="104" width="216" height="142" rx="30" fill="#FFFBF3" stroke="#28282F" stroke-width="6"/>
    <rect x="44" y="160" width="11" height="54" rx="5.5" fill="#F0941F"/>
    <!-- lid -->
    <rect x="58" y="86" width="184" height="40" rx="18" fill="#C63D28" stroke="#28282F" stroke-width="6"/>
    <path d="M84 106h44" stroke="#E4ECF4" stroke-width="6"/>
    <circle cx="214" cy="106" r="7" fill="#F0941F" stroke="#28282F" stroke-width="3"/>
    <!-- face -->
    <rect class="eye eye--a" x="106" y="141" width="18" height="28" rx="9" fill="#28282F"/>
    <rect class="eye eye--b" x="176" y="141" width="18" height="28" rx="9" fill="#28282F"/>
    <path d="M124 179Q150 201 176 179" stroke="#28282F" stroke-width="7" fill="none"/>
    <circle cx="98" cy="177" r="8" fill="#3D7EBF" opacity=".45"/>
    <circle cx="202" cy="177" r="8" fill="#3D7EBF" opacity=".45"/>
    <!-- output slot + tongue paper -->
    <rect x="88" y="210" width="124" height="15" rx="7.5" fill="#28282F"/>
    <g class="char-paper-out">
      <rect x="101" y="216" width="98" height="64" rx="8" fill="#fff" stroke="#28282F" stroke-width="5"/>
      <path d="M118 238h64" stroke="#F0941F" stroke-width="7"/>
      <path d="M118 254h42" stroke="#F0941F" stroke-width="7"/>
    </g>
    <!-- floating sparkles -->
    <path class="sparkle sparkle--one" d="M52 54l4 11 11 4-11 4-4 11-4-11-11-4 11-4 4-11Z" fill="#F0941F" stroke="#28282F" stroke-width="4"/>
    <circle cx="254" cy="58" r="9" fill="#3D7EBF" stroke="#28282F" stroke-width="4"/>
  </g>
</svg>`;

const inky = `${SVG_OPEN}
  <ellipse cx="150" cy="292" rx="102" ry="12" fill="#1A1A1E" opacity=".22"/>
  <g class="char">
    <!-- legs + boots -->
    <path d="M119 238 115 268M181 238 185 268" stroke="#28282F" stroke-width="10" fill="none"/>
    <rect x="82" y="264" width="50" height="24" rx="12" fill="#F0941F" stroke="#28282F" stroke-width="6"/>
    <rect x="168" y="264" width="50" height="24" rx="12" fill="#F0941F" stroke="#28282F" stroke-width="6"/>
    <path d="M90 282h34M176 282h34" stroke="#fff" stroke-width="5" opacity=".7"/>
    <!-- cape -->
    <path class="char-cape" d="M96 126C58 146 34 190 42 242 76 238 106 218 124 190Z" fill="#F0941F" stroke="#28282F" stroke-width="6"/>
    <!-- arms -->
    <path d="M82 164C54 156 36 134 32 108" stroke="#28282F" stroke-width="10" fill="none"/>
    <circle cx="31" cy="98" r="13" fill="#fff" stroke="#28282F" stroke-width="5"/>
    <path class="char-drop" d="M31 58c8 10 13 16 13 23a13 13 0 0 1-26 0c0-7 5-13 13-23Z" fill="#F0941F" stroke="#28282F" stroke-width="5"/>
    <path d="M220 170C246 178 262 198 266 220" stroke="#28282F" stroke-width="10" fill="none"/>
    <circle cx="267" cy="228" r="13" fill="#fff" stroke="#28282F" stroke-width="5"/>
    <!-- side caps -->
    <rect x="48" y="142" width="40" height="80" rx="16" fill="#F0941F" stroke="#28282F" stroke-width="6"/>
    <rect x="212" y="142" width="40" height="80" rx="16" fill="#F0941F" stroke="#28282F" stroke-width="6"/>
    <circle cx="68" cy="182" r="9" fill="#28282F"/><circle cx="68" cy="182" r="3" fill="#F0941F"/>
    <circle cx="232" cy="182" r="9" fill="#28282F"/><circle cx="232" cy="182" r="3" fill="#F0941F"/>
    <!-- body -->
    <g class="char-body">
      <rect x="72" y="108" width="156" height="144" rx="28" fill="#3D7EBF" stroke="#28282F" stroke-width="6"/>
      <rect x="103" y="76" width="94" height="40" rx="14" fill="#3E3E4A" stroke="#28282F" stroke-width="6"/>
      <path d="M120 96h28M160 96h20" stroke="#F0941F" stroke-width="6"/>
      <rect x="92" y="126" width="116" height="92" rx="20" fill="#E4ECF4" stroke="#28282F" stroke-width="5"/>
      <rect class="eye eye--a" x="121" y="150" width="16" height="27" rx="8" fill="#28282F"/>
      <rect class="eye eye--b" x="163" y="150" width="16" height="27" rx="8" fill="#28282F"/>
      <path d="M134 188Q150 203 166 188" stroke="#28282F" stroke-width="6.5" fill="none"/>
      <circle cx="110" cy="188" r="7" fill="#3D7EBF" opacity=".55"/>
      <circle cx="190" cy="188" r="7" fill="#3D7EBF" opacity=".55"/>
    </g>
    <!-- sparkles -->
    <path class="sparkle sparkle--one" d="M252 48l5 13 13 5-13 5-5 13-5-13-13-5 13-5 5-13Z" fill="#F0941F" stroke="#28282F" stroke-width="4"/>
    <path d="M58 70l3 8 8 3-8 3-3 8-3-8-8-3 8-3 3-8Z" fill="#E4ECF4"/>
  </g>
</svg>`;

const inkyFace = `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" role="presentation" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="32" cy="32" r="30" fill="#3D7EBF" stroke="#28282F" stroke-width="4"/>
  <rect x="13" y="22" width="38" height="32" rx="11" fill="#E4ECF4" stroke="#28282F" stroke-width="3.5"/>
  <rect x="20" y="10" width="24" height="16" rx="6" fill="#3E3E4A" stroke="#28282F" stroke-width="3.5"/>
  <rect class="eye eye--a" x="21" y="32" width="5.5" height="9" rx="2.75" fill="#28282F"/>
  <rect class="eye eye--b" x="37" y="32" width="5.5" height="9" rx="2.75" fill="#28282F"/>
  <path d="M27 45q5 5 10 0" stroke="#28282F" stroke-width="3.2" fill="none"/>
</svg>`;

export const characterArt = {
  lappy,
  rollo,
  inky,
  "inky-face": inkyFace,
};

/* ------------------------------------------------------------------ */
/*  SERVICE PANEL ILLUSTRATIONS (600 x 470)                            */
/* ------------------------------------------------------------------ */

const svc = (inner) =>
  `<svg viewBox="0 0 600 470" xmlns="http://www.w3.org/2000/svg" role="presentation" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;

const repairArt = svc(`
  <circle cx="300" cy="240" r="204" fill="#E4ECF4"/>
  <circle cx="300" cy="240" r="166" fill="none" stroke="#C63D28" stroke-width="2.5" stroke-dasharray="4 14" opacity=".45"/>
  <path d="M74 396h452" stroke="#28282F" stroke-width="5" opacity=".12"/>
  <ellipse cx="300" cy="392" rx="208" ry="20" fill="#28282F" opacity=".1"/>
  <!-- laptop -->
  <rect x="168" y="64" width="264" height="184" rx="20" fill="#3E3E4A" stroke="#28282F" stroke-width="7"/>
  <rect x="185" y="81" width="230" height="144" rx="11" fill="#FFFBF3" stroke="#28282F" stroke-width="5"/>
  <rect class="eye eye--a" x="263" y="126" width="22" height="36" rx="11" fill="#28282F"/>
  <rect class="eye eye--b" x="327" y="126" width="22" height="36" rx="11" fill="#28282F"/>
  <path d="M282 174Q305 198 328 174" stroke="#28282F" stroke-width="8" fill="none"/>
  <circle cx="247" cy="174" r="10" fill="#3D7EBF" opacity=".45"/>
  <circle cx="365" cy="174" r="10" fill="#3D7EBF" opacity=".45"/>
  <path d="M307 81v147" stroke="#28282F" stroke-width="4" opacity=".1"/>
  <!-- speed lines -->
  <path d="M140 108h24M128 128h36M146 148h18" stroke="#C63D28" stroke-width="7"/>
  <!-- base -->
  <rect x="136" y="242" width="330" height="34" rx="17" fill="#C63D28" stroke="#28282F" stroke-width="7"/>
  <path d="M172 259h78" stroke="#F0941F" stroke-width="8"/>
  <circle cx="424" cy="259" r="8" fill="#F0941F"/>
  <path d="M236 348h148l26 44H210Z" fill="#3E3E4A" stroke="#28282F" stroke-width="7"/>
  <!-- SSD chip -->
  <g class="float-a" transform="translate(54 86) rotate(-9)">
    <rect width="132" height="80" rx="16" fill="#F0941F" stroke="#28282F" stroke-width="7"/>
    <rect x="14" y="16" width="50" height="48" rx="8" fill="#3E3E4A" stroke="#28282F" stroke-width="4"/>
    <path d="M22 30h34M22 42h24" stroke="#F0941F" stroke-width="5"/>
    <text x="102" y="48" text-anchor="middle" class="svg-label" font-size="27" fill="#28282F">SSD</text>
    <path d="M12 66h104" stroke="#28282F" stroke-width="4" opacity=".25"/>
  </g>
  <!-- RAM chip -->
  <g class="float-b" transform="translate(438 106) rotate(8)">
    <rect width="118" height="70" rx="14" fill="#3D7EBF" stroke="#28282F" stroke-width="7"/>
    <text x="59" y="44" text-anchor="middle" class="svg-label" font-size="27" fill="#fff">RAM</text>
    <path d="M22 70v10M42 70v10M62 70v10M82 70v10M102 70v10" stroke="#F0941F" stroke-width="7"/>
  </g>
  <!-- fix badge -->
  <g class="float-c" transform="translate(64 270)">
    <circle cx="48" cy="48" r="50" fill="#3D7EBF" stroke="#28282F" stroke-width="7"/>
    <g transform="translate(22 22) scale(2.15)" fill="none" stroke="#fff" stroke-width="2.2">
      <path d="M14.5 6.5a4.5 4.5 0 0 0-6 5.7L3 17.7 6.3 21l5.5-5.5a4.5 4.5 0 0 0 5.7-6l-3 3-2.5-.5-.5-2.5 3-3Z"/>
    </g>
  </g>
  <path class="sparkle sparkle--one" d="M500 314l7 18 18 7-18 7-7 18-7-18-18-7 18-7 7-18Z" fill="#F0941F" stroke="#28282F" stroke-width="5"/>
  <path d="M508 62l5 12 12 5-12 5-5 12-5-12-12-5 12-5 5-12Z" fill="#F0941F" stroke="#28282F" stroke-width="5"/>
  <circle cx="108" cy="214" r="9" fill="#F0941F" stroke="#28282F" stroke-width="5"/>
`);

const printArt = svc(`
  <circle cx="300" cy="238" r="204" fill="#D9E5F2"/>
  <circle cx="300" cy="238" r="166" fill="none" stroke="#3D7EBF" stroke-width="2.5" stroke-dasharray="4 14" opacity=".55"/>
  <ellipse cx="300" cy="426" rx="184" ry="18" fill="#28282F" opacity=".1"/>
  <!-- top sheet -->
  <g class="float-a">
    <rect x="216" y="24" width="158" height="132" rx="12" fill="#fff" stroke="#28282F" stroke-width="7"/>
    <rect x="236" y="46" width="74" height="14" rx="7" fill="#F0941F"/>
    <path d="M236 78h112M236 98h82" stroke="#28282F" stroke-width="6" opacity=".2"/>
    <rect x="236" y="118" width="38" height="18" rx="6" fill="#F0941F"/>
    <rect x="280" y="118" width="26" height="18" rx="6" fill="#3D7EBF"/>
  </g>
  <!-- printer body -->
  <rect x="152" y="146" width="286" height="184" rx="34" fill="#3E3E4A" stroke="#28282F" stroke-width="7"/>
  <rect x="174" y="128" width="242" height="46" rx="20" fill="#C63D28" stroke="#28282F" stroke-width="7"/>
  <path d="M200 151h54" stroke="#E4ECF4" stroke-width="8"/>
  <circle cx="384" cy="151" r="8" fill="#F0941F" stroke="#28282F" stroke-width="3.5"/>
  <!-- face -->
  <rect class="eye eye--a" x="228" y="196" width="22" height="34" rx="11" fill="#E4ECF4"/>
  <rect class="eye eye--b" x="332" y="196" width="22" height="34" rx="11" fill="#E4ECF4"/>
  <circle cx="242" cy="221" r="6" fill="#28282F"/><circle cx="346" cy="221" r="6" fill="#28282F"/>
  <path d="M272 244Q292 262 314 244" stroke="#E4ECF4" stroke-width="8" fill="none"/>
  <!-- output slot and paper -->
  <rect x="198" y="276" width="186" height="17" rx="8.5" fill="#1A1A1E"/>
  <g class="char-paper-out">
    <rect x="212" y="284" width="158" height="104" rx="12" fill="#fff" stroke="#28282F" stroke-width="7"/>
    <path d="M238 312h84" stroke="#F0941F" stroke-width="9"/>
    <path d="M238 334h56" stroke="#F0941F" stroke-width="9"/>
    <path d="M238 356h72" stroke="#3D7EBF" stroke-width="9"/>
  </g>
  <!-- fixed badge -->
  <g class="float-b" transform="translate(452 70) rotate(8)">
    <rect width="122" height="54" rx="27" fill="#F0941F" stroke="#28282F" stroke-width="7"/>
    <path d="M22 28l9 9 16-18" stroke="#28282F" stroke-width="7" fill="none"/>
    <text x="82" y="35" text-anchor="middle" class="svg-label" font-size="24" fill="#28282F">Fixed</text>
  </g>
  <!-- alert bubble -->
  <g class="float-c" transform="translate(42 88) rotate(-8)">
    <rect width="96" height="76" rx="22" fill="#fff" stroke="#28282F" stroke-width="7"/>
    <path d="M22 76l-6 24 28-20" fill="#fff" stroke="#28282F" stroke-width="7"/>
    <path d="M48 20v24" stroke="#3D7EBF" stroke-width="10"/>
    <circle cx="48" cy="57" r="6" fill="#3D7EBF"/>
  </g>
  <path class="sparkle sparkle--one" d="M82 300l7 18 18 7-18 7-7 18-7-18-18-7 18-7 7-18Z" fill="#F0941F" stroke="#28282F" stroke-width="5"/>
  <circle cx="512" cy="256" r="10" fill="#C63D28" stroke="#28282F" stroke-width="5"/>
  <path d="M506 332l4 10 10 4-10 4-4 10-4-10-10-4 10-4 4-10Z" fill="#F0941F" stroke="#28282F" stroke-width="4"/>
`);

const partsArt = svc(`
  <circle cx="300" cy="236" r="204" fill="#F6E0CF"/>
  <circle cx="300" cy="236" r="166" fill="none" stroke="#28282F" stroke-width="2.5" stroke-dasharray="4 14" opacity=".25"/>
  <!-- RAM stick -->
  <g class="float-a" transform="translate(64 96) rotate(-9)">
    <rect width="212" height="66" rx="12" fill="#F0941F" stroke="#28282F" stroke-width="7"/>
    <rect x="22" y="14" width="40" height="26" rx="5" fill="#3E3E4A"/>
    <rect x="72" y="14" width="40" height="26" rx="5" fill="#3E3E4A"/>
    <rect x="122" y="14" width="40" height="26" rx="5" fill="#3E3E4A"/>
    <path d="M30 66v9M50 66v9M70 66v9M90 66v9M110 66v9M130 66v9M150 66v9M170 66v9M190 66v9" stroke="#F0941F" stroke-width="7"/>
  </g>
  <g transform="translate(50 60) rotate(-4)"><rect width="76" height="34" rx="17" fill="#28282F"/><text x="38" y="24" text-anchor="middle" class="svg-label" font-size="19" fill="#fff">RAM</text></g>
  <!-- SSD -->
  <g class="float-b" transform="translate(376 74) rotate(8)">
    <rect width="164" height="102" rx="18" fill="#3E3E4A" stroke="#28282F" stroke-width="7"/>
    <rect x="22" y="22" width="86" height="58" rx="10" fill="#FFFBF3"/>
    <path d="M36 40h44M36 54h28" stroke="#28282F" stroke-width="5" opacity=".4"/>
    <circle cx="132" cy="30" r="7" fill="#F0941F"/>
    <path d="M114 82h30" stroke="#F0941F" stroke-width="7"/>
  </g>
  <g transform="translate(454 194) rotate(5)"><rect width="76" height="34" rx="17" fill="#28282F"/><text x="38" y="24" text-anchor="middle" class="svg-label" font-size="19" fill="#fff">SSD</text></g>
  <!-- battery -->
  <g class="float-c" transform="translate(88 250) rotate(4)">
    <rect x="30" y="0" width="80" height="26" rx="9" fill="#3E3E4A" stroke="#28282F" stroke-width="7"/>
    <rect width="188" height="76" rx="20" fill="#F0941F" stroke="#28282F" stroke-width="7"/>
    <rect x="20" y="20" width="38" height="36" rx="8" fill="#fff" stroke="#28282F" stroke-width="4"/>
    <rect x="66" y="20" width="38" height="36" rx="8" fill="#fff" stroke="#28282F" stroke-width="4"/>
    <path d="M134 10 116 38h18l-10 28 28-38h-18l8-18Z" fill="#28282F"/>
  </g>
  <g transform="translate(218 338) rotate(4)"><rect width="116" height="34" rx="17" fill="#28282F"/><text x="58" y="24" text-anchor="middle" class="svg-label" font-size="19" fill="#fff">BATTERY</text></g>
  <!-- keys -->
  <g class="float-a" transform="translate(384 268)">
    <rect x="0" y="26" width="78" height="70" rx="16" fill="#fff" stroke="#28282F" stroke-width="7"/>
    <text x="39" y="72" text-anchor="middle" class="svg-label" font-size="30" fill="#28282F">A</text>
    <rect x="88" y="26" width="78" height="70" rx="16" fill="#3D7EBF" stroke="#28282F" stroke-width="7"/>
    <text x="127" y="72" text-anchor="middle" class="svg-label" font-size="30" fill="#fff">B</text>
    <rect x="44" y="106" width="78" height="70" rx="16" fill="#C63D28" stroke="#28282F" stroke-width="7"/>
    <text x="83" y="152" text-anchor="middle" class="svg-label" font-size="30" fill="#fff">C</text>
    <path d="M138 10l8 20 20 8-20 8-8 20-8-20-20-8 20-8 8-20Z" fill="#F0941F" stroke="#28282F" stroke-width="5"/>
  </g>
  <path d="M288 40l6 16 16 6-16 6-6 16-6-16-16-6 16-6 6-16Z" fill="#C63D28" stroke="#28282F" stroke-width="5"/>
  <circle cx="56" cy="398" r="9" fill="#3D7EBF" stroke="#28282F" stroke-width="5"/>
  <circle cx="544" cy="372" r="9" fill="#F0941F" stroke="#28282F" stroke-width="5"/>
`);

const businessArt = svc(`
  <circle cx="300" cy="236" r="204" fill="#D8E3EF"/>
  <circle cx="300" cy="236" r="166" fill="none" stroke="#C63D28" stroke-width="2.5" stroke-dasharray="4 14" opacity=".45"/>
  <!-- cloud tag -->
  <g class="float-a" transform="translate(216 22)">
    <rect width="168" height="54" rx="27" fill="#F0941F" stroke="#28282F" stroke-width="7"/>
    <circle cx="34" cy="27" r="8" fill="#28282F"/>
    <text x="102" y="35" text-anchor="middle" class="svg-label" font-size="24" fill="#28282F">One helpdesk</text>
  </g>
  <!-- network line -->
  <path d="M98 366h404" stroke="#28282F" stroke-width="5" stroke-dasharray="2 14"/>
  <circle cx="98" cy="366" r="11" fill="#F0941F" stroke="#28282F" stroke-width="5"/>
  <circle cx="300" cy="366" r="11" fill="#F0941F" stroke="#28282F" stroke-width="5"/>
  <circle cx="502" cy="366" r="11" fill="#3D7EBF" stroke="#28282F" stroke-width="5"/>
  <!-- main monitor -->
  <rect x="196" y="100" width="208" height="148" rx="16" fill="#3E3E4A" stroke="#28282F" stroke-width="7"/>
  <rect x="211" y="115" width="178" height="118" rx="9" fill="#FFFBF3" stroke="#28282F" stroke-width="5"/>
  <rect x="227" y="132" width="66" height="12" rx="6" fill="#3D7EBF"/>
  <rect x="227" y="156" width="34" height="56" rx="7" fill="#F0941F"/>
  <rect x="268" y="174" width="34" height="38" rx="7" fill="#F0941F"/>
  <rect x="309" y="148" width="34" height="64" rx="7" fill="#C63D28"/>
  <circle cx="359" cy="140" r="8" fill="#F0941F"/>
  <path d="M300 248v34" stroke="#28282F" stroke-width="10"/>
  <rect x="256" y="280" width="88" height="16" rx="8" fill="#28282F"/>
  <!-- mini laptop -->
  <g class="float-b">
    <rect x="66" y="220" width="124" height="80" rx="12" fill="#3E3E4A" stroke="#28282F" stroke-width="7"/>
    <rect x="78" y="232" width="100" height="56" rx="7" fill="#E4ECF4"/>
    <rect x="92" y="246" width="48" height="9" rx="4.5" fill="#C63D28"/>
    <rect x="92" y="263" width="34" height="9" rx="4.5" fill="#3D7EBF"/>
    <rect x="48" y="294" width="160" height="22" rx="11" fill="#C63D28" stroke="#28282F" stroke-width="7"/>
  </g>
  <!-- mini printer -->
  <g class="float-c">
    <rect x="432" y="190" width="54" height="64" rx="8" fill="#fff" stroke="#28282F" stroke-width="6"/>
    <path d="M446 208h26M446 222h18" stroke="#3D7EBF" stroke-width="6"/>
    <rect x="414" y="226" width="120" height="86" rx="22" fill="#F0941F" stroke="#28282F" stroke-width="7"/>
    <rect x="424" y="216" width="100" height="26" rx="12" fill="#3E3E4A" stroke="#28282F" stroke-width="6"/>
    <circle cx="448" cy="264" r="7" fill="#28282F"/><circle cx="490" cy="264" r="7" fill="#28282F"/>
    <path d="M456 280q13 12 26 0" stroke="#28282F" stroke-width="6" fill="none"/>
  </g>
  <!-- shield -->
  <g class="float-b" transform="translate(268 316)">
    <path d="M34 2 4 14v26c0 24 14 41 30 48 16-7 30-24 30-48V14L34 2Z" fill="#C63D28" stroke="#28282F" stroke-width="7"/>
    <path d="m20 42 10 10 19-20" stroke="#F0941F" stroke-width="8" fill="none"/>
  </g>
  <path class="sparkle sparkle--one" d="M100 104l7 18 18 7-18 7-7 18-7-18-18-7 18-7 7-18Z" fill="#3D7EBF" stroke="#28282F" stroke-width="5"/>
  <path d="M512 98l5 13 13 5-13 5-5 13-5-13-13-5 13-5 5-13Z" fill="#F0941F" stroke="#28282F" stroke-width="5"/>
`);

export const serviceArt = {
  repair: repairArt,
  print: printArt,
  parts: partsArt,
  business: businessArt,
};

/* ------------------------------------------------------------------ */
/*  PRODUCT ILLUSTRATIONS (240 x 170)                                  */
/* ------------------------------------------------------------------ */

const prod = (inner) =>
  `<svg viewBox="0 0 240 170" xmlns="http://www.w3.org/2000/svg" role="presentation" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;

const productArtData = {
  laptop: prod(`
    <ellipse cx="120" cy="150" rx="98" ry="10" fill="#28282F" opacity=".16"/>
    <g class="float-a">
      <rect x="50" y="16" width="140" height="100" rx="14" fill="#3E3E4A" stroke="#28282F" stroke-width="6"/>
      <rect x="61" y="27" width="118" height="78" rx="8" fill="#E4ECF4" stroke="#28282F" stroke-width="4"/>
      <rect class="eye" x="98" y="50" width="11" height="18" rx="5.5" fill="#28282F"/>
      <rect class="eye" x="131" y="50" width="11" height="18" rx="5.5" fill="#28282F"/>
      <path d="M109 78q11 11 22 0" stroke="#28282F" stroke-width="5.5" fill="none"/>
      <circle cx="88" cy="77" r="5" fill="#3D7EBF" opacity=".5"/><circle cx="152" cy="77" r="5" fill="#3D7EBF" opacity=".5"/>
    </g>
    <rect x="30" y="112" width="180" height="20" rx="10" fill="#C63D28" stroke="#28282F" stroke-width="6"/>
    <path d="M52 122h42" stroke="#F0941F" stroke-width="5"/>
    <circle cx="182" cy="122" r="4.5" fill="#F0941F"/>
    <path d="M202 26l5 13 13 5-13 5-5 13-5-13-13-5 13-5 5-13Z" fill="#F0941F" stroke="#28282F" stroke-width="4"/>
    <path d="M26 50l4 9 9 4-9 4-4 9-4-9-9-4 9-4 4-9Z" fill="#3D7EBF" stroke="#28282F" stroke-width="3.5"/>
  `),
  desktop: prod(`
    <ellipse cx="120" cy="152" rx="98" ry="9" fill="#28282F" opacity=".16"/>
    <g class="float-a">
      <rect x="46" y="16" width="126" height="88" rx="12" fill="#3E3E4A" stroke="#28282F" stroke-width="6"/>
      <rect x="57" y="27" width="104" height="66" rx="7" fill="#FFFBF3" stroke="#28282F" stroke-width="4"/>
      <rect x="68" y="38" width="38" height="9" rx="4.5" fill="#3D7EBF"/>
      <rect x="68" y="55" width="28" height="26" rx="5" fill="#F0941F"/>
      <rect x="102" y="63" width="22" height="18" rx="5" fill="#F0941F"/>
      <rect x="130" y="51" width="20" height="30" rx="5" fill="#C63D28"/>
      <path d="M109 104v18" stroke="#28282F" stroke-width="8"/>
      <rect x="82" y="122" width="54" height="11" rx="5.5" fill="#28282F"/>
    </g>
    <rect x="190" y="64" width="34" height="78" rx="9" fill="#F0941F" stroke="#28282F" stroke-width="6"/>
    <circle cx="207" cy="78" r="4" fill="#28282F"/>
    <path d="M200 96h14M200 108h14M200 120h8" stroke="#28282F" stroke-width="4"/>
    <rect x="24" y="140" width="116" height="17" rx="8" fill="#F0941F" stroke="#28282F" stroke-width="5"/>
    <path d="M38 148h28M74 148h22M104 148h20" stroke="#28282F" stroke-width="4" opacity=".5"/>
    <rect x="150" y="136" width="24" height="23" rx="11" fill="#3D7EBF" stroke="#28282F" stroke-width="5"/>
    <path d="M162 136v8" stroke="#28282F" stroke-width="4"/>
  `),
  "printer-laser": prod(`
    <ellipse cx="120" cy="156" rx="90" ry="8" fill="#28282F" opacity=".16"/>
    <rect x="88" y="14" width="64" height="50" rx="7" fill="#fff" stroke="#28282F" stroke-width="5"/>
    <path d="M102 30h36M102 42h22" stroke="#C63D28" stroke-width="5"/>
    <rect x="60" y="50" width="120" height="28" rx="11" fill="#C63D28" stroke="#28282F" stroke-width="6"/>
    <g class="float-b">
      <rect x="44" y="66" width="152" height="72" rx="20" fill="#3E3E4A" stroke="#28282F" stroke-width="6"/>
      <rect class="eye" x="84" y="82" width="11" height="18" rx="5.5" fill="#E4ECF4"/>
      <rect class="eye" x="140" y="82" width="11" height="18" rx="5.5" fill="#E4ECF4"/>
      <path d="M105 106q14 12 28 0" stroke="#E4ECF4" stroke-width="6" fill="none"/>
      <circle cx="176" cy="82" r="5" fill="#F0941F"/>
    </g>
    <rect x="82" y="130" width="76" height="32" rx="7" fill="#fff" stroke="#28282F" stroke-width="5"/>
    <path d="M96 142h46M96 152h28" stroke="#3D7EBF" stroke-width="5"/>
    <path d="M36 36l4 10 10 4-10 4-4 10-4-10-10-4 10-4 4-10Z" fill="#F0941F" stroke="#28282F" stroke-width="3.5"/>
  `),
  "printer-aio": prod(`
    <ellipse cx="120" cy="156" rx="94" ry="8" fill="#28282F" opacity=".16"/>
    <rect x="46" y="32" width="148" height="32" rx="11" fill="#F0941F" stroke="#28282F" stroke-width="6"/>
    <path d="M66 48h52" stroke="#28282F" stroke-width="5" opacity=".4"/>
    <circle cx="170" cy="48" r="5" fill="#F0941F" stroke="#28282F" stroke-width="3"/>
    <g class="float-a">
      <rect x="34" y="56" width="172" height="76" rx="19" fill="#FFFBF3" stroke="#28282F" stroke-width="6"/>
      <rect class="eye" x="82" y="76" width="11" height="18" rx="5.5" fill="#28282F"/>
      <rect class="eye" x="146" y="76" width="11" height="18" rx="5.5" fill="#28282F"/>
      <path d="M104 100q16 13 32 0" stroke="#28282F" stroke-width="6" fill="none"/>
      <circle cx="70" cy="98" r="5" fill="#3D7EBF" opacity=".5"/><circle cx="170" cy="98" r="5" fill="#3D7EBF" opacity=".5"/>
      <rect x="48" y="94" width="10" height="24" rx="5" fill="#F0941F"/>
    </g>
    <rect x="86" y="122" width="68" height="36" rx="7" fill="#fff" stroke="#28282F" stroke-width="5"/>
    <path d="M98 135h44" stroke="#F0941F" stroke-width="5"/>
    <path d="M98 147h28" stroke="#3D7EBF" stroke-width="5"/>
    <path d="M206 104l4 11 11 4-11 4-4 11-4-11-11-4 11-4 4-11Z" fill="#F0941F" stroke="#28282F" stroke-width="3.5"/>
  `),
  "cart-original": prod(`
    <ellipse cx="120" cy="154" rx="80" ry="8" fill="#28282F" opacity=".16"/>
    <rect x="42" y="64" width="26" height="56" rx="11" fill="#F0941F" stroke="#28282F" stroke-width="6"/>
    <rect x="172" y="64" width="26" height="56" rx="11" fill="#3D7EBF" stroke="#28282F" stroke-width="6"/>
    <g class="float-a">
      <rect x="84" y="22" width="72" height="30" rx="11" fill="#3E3E4A" stroke="#28282F" stroke-width="6"/>
      <rect x="62" y="44" width="116" height="92" rx="22" fill="#F0941F" stroke="#28282F" stroke-width="6"/>
      <rect x="82" y="62" width="76" height="50" rx="11" fill="#FFFBF3" stroke="#28282F" stroke-width="4.5"/>
      <text x="120" y="95" text-anchor="middle" class="svg-label" font-size="25" fill="#28282F">OEM</text>
    </g>
    <circle cx="190" cy="40" r="17" fill="#C63D28" stroke="#28282F" stroke-width="5"/>
    <path d="m182 40 6 6 11-12" stroke="#F0941F" stroke-width="5" fill="none"/>
    <path d="M34 36l4 10 10 4-10 4-4 10-4-10-10-4 10-4 4-10Z" fill="#3D7EBF" stroke="#28282F" stroke-width="3.5"/>
  `),
  "cart-compatible": prod(`
    <ellipse cx="120" cy="154" rx="80" ry="8" fill="#28282F" opacity=".16"/>
    <rect x="42" y="64" width="26" height="56" rx="11" fill="#F0941F" stroke="#28282F" stroke-width="6"/>
    <rect x="172" y="64" width="26" height="56" rx="11" fill="#3D7EBF" stroke="#28282F" stroke-width="6"/>
    <g class="float-b">
      <rect x="84" y="22" width="72" height="30" rx="11" fill="#3E3E4A" stroke="#28282F" stroke-width="6"/>
      <rect x="62" y="44" width="116" height="92" rx="22" fill="#F0941F" stroke="#28282F" stroke-width="6"/>
      <rect x="82" y="62" width="76" height="50" rx="11" fill="#FFFBF3" stroke="#28282F" stroke-width="4.5"/>
      <text x="120" y="95" text-anchor="middle" class="svg-label" font-size="25" fill="#28282F">NEW</text>
    </g>
    <circle cx="190" cy="40" r="17" fill="#F0941F" stroke="#28282F" stroke-width="5"/>
    <path d="m182 40 6 6 11-12" stroke="#28282F" stroke-width="5" fill="none"/>
    <path d="M34 36l4 10 10 4-10 4-4 10-4-10-10-4 10-4 4-10Z" fill="#C63D28" stroke="#28282F" stroke-width="3.5"/>
  `),
  "cart-refilled": prod(`
    <ellipse cx="120" cy="154" rx="80" ry="8" fill="#28282F" opacity=".16"/>
    <rect x="42" y="64" width="26" height="56" rx="11" fill="#F0941F" stroke="#28282F" stroke-width="6"/>
    <rect x="172" y="64" width="26" height="56" rx="11" fill="#F0941F" stroke="#28282F" stroke-width="6"/>
    <g class="float-c">
      <rect x="84" y="22" width="72" height="30" rx="11" fill="#3E3E4A" stroke="#28282F" stroke-width="6"/>
      <rect x="62" y="44" width="116" height="92" rx="22" fill="#3D7EBF" stroke="#28282F" stroke-width="6"/>
      <rect x="82" y="62" width="76" height="50" rx="11" fill="#FFFBF3" stroke="#28282F" stroke-width="4.5"/>
      <text x="120" y="95" text-anchor="middle" class="svg-label" font-size="20" fill="#28282F">REFILL</text>
    </g>
    <g transform="translate(190 40)">
      <circle r="17" fill="#3E3E4A" stroke="#28282F" stroke-width="5"/>
      <path d="M-7 4a8 8 0 0 1 13-6M7-4a8 8 0 0 1-13 6" fill="none" stroke="#F0941F" stroke-width="4"/>
      <path d="M6-9v6h-6M-6 9V3h6" fill="none" stroke="#F0941F" stroke-width="4"/>
    </g>
    <path d="M32 30c3 9 9 15 18 18-9 3-15 9-18 18-3-9-9-15-18-18 9-3 15-9 18-18Z" fill="#F0941F" stroke="#28282F" stroke-width="4"/>
  `),
  drum: prod(`
    <ellipse cx="120" cy="154" rx="88" ry="8" fill="#28282F" opacity=".16"/>
    <rect x="86" y="28" width="68" height="42" rx="14" fill="#F0941F" stroke="#28282F" stroke-width="6"/>
    <path d="M102 48h36" stroke="#28282F" stroke-width="5" opacity=".45"/>
    <g class="float-a">
      <rect x="48" y="58" width="144" height="66" rx="20" fill="#3E3E4A" stroke="#28282F" stroke-width="6"/>
      <path d="M68 78h58M68 94h36" stroke="#F0941F" stroke-width="6"/>
      <circle cx="164" cy="82" r="10" fill="#3D7EBF" stroke="#28282F" stroke-width="4"/>
      <circle cx="164" cy="82" r="3" fill="#F0941F"/>
      <rect x="40" y="112" width="160" height="28" rx="14" fill="#F0941F" stroke="#28282F" stroke-width="6"/>
      <path d="M62 126h116" stroke="#28282F" stroke-width="4" opacity=".25" stroke-dasharray="2 9"/>
    </g>
    <circle cx="206" cy="50" r="15" fill="#F0941F" stroke="#28282F" stroke-width="5"/>
    <path d="M199 50h14M206 43v14" stroke="#28282F" stroke-width="4.5"/>
    <circle cx="34" cy="48" r="9" fill="#3D7EBF" stroke="#28282F" stroke-width="4"/>
  `),
  ram: prod(`
    <ellipse cx="120" cy="152" rx="86" ry="8" fill="#28282F" opacity=".16"/>
    <g class="float-a" transform="translate(42 34) rotate(-8 78 22)">
      <rect width="156" height="40" rx="9" fill="#F0941F" stroke="#28282F" stroke-width="5.5"/>
      <rect x="16" y="9" width="28" height="17" rx="4" fill="#3E3E4A"/>
      <rect x="52" y="9" width="28" height="17" rx="4" fill="#3E3E4A"/>
      <rect x="88" y="9" width="28" height="17" rx="4" fill="#3E3E4A"/>
      <path d="M18 40v8M34 40v8M50 40v8M66 40v8M82 40v8M98 40v8M114 40v8M130 40v8" stroke="#F0941F" stroke-width="6"/>
    </g>
    <g class="float-b" transform="translate(42 88) rotate(-8 78 22)">
      <rect width="156" height="40" rx="9" fill="#C63D28" stroke="#28282F" stroke-width="5.5"/>
      <rect x="16" y="9" width="28" height="17" rx="4" fill="#3E3E4A"/>
      <rect x="52" y="9" width="28" height="17" rx="4" fill="#3E3E4A"/>
      <rect x="88" y="9" width="28" height="17" rx="4" fill="#3E3E4A"/>
      <path d="M18 40v8M34 40v8M50 40v8M66 40v8M82 40v8M98 40v8M114 40v8M130 40v8" stroke="#F0941F" stroke-width="6"/>
    </g>
    <path d="M204 42l5 14 14 5-14 5-5 14-5-14-14-5 14-5 5-14Z" fill="#F0941F" stroke="#28282F" stroke-width="4"/>
  `),
  battery: prod(`
    <ellipse cx="120" cy="152" rx="84" ry="8" fill="#28282F" opacity=".16"/>
    <g class="float-a">
      <rect x="86" y="34" width="68" height="28" rx="10" fill="#3E3E4A" stroke="#28282F" stroke-width="6"/>
      <rect x="46" y="52" width="148" height="78" rx="20" fill="#F0941F" stroke="#28282F" stroke-width="6"/>
      <rect x="64" y="70" width="34" height="42" rx="8" fill="#FFFBF3" stroke="#28282F" stroke-width="4.5"/>
      <rect x="104" y="70" width="34" height="42" rx="8" fill="#FFFBF3" stroke="#28282F" stroke-width="4.5"/>
      <path d="M170 64l-22 36h18l-10 30 30-40h-18l8-26Z" fill="#28282F"/>
    </g>
    <circle cx="44" cy="50" r="15" fill="#3D7EBF" stroke="#28282F" stroke-width="5"/>
    <path d="M37 50h14M44 43v14" stroke="#fff" stroke-width="5"/>
    <path d="M202 112l4 11 11 4-11 4-4 11-4-11-11-4 11-4 4-11Z" fill="#F0941F" stroke="#28282F" stroke-width="3.5"/>
  `),
  accessories: prod(`
    <ellipse cx="120" cy="154" rx="94" ry="8" fill="#28282F" opacity=".16"/>
    <g class="float-a">
      <rect x="46" y="18" width="134" height="86" rx="13" fill="#3E3E4A" stroke="#28282F" stroke-width="6"/>
      <rect x="58" y="30" width="110" height="62" rx="7" fill="#E4ECF4" stroke="#28282F" stroke-width="4"/>
      <rect x="70" y="42" width="36" height="9" rx="4.5" fill="#3D7EBF"/>
      <rect x="70" y="58" width="22" height="22" rx="5" fill="#F0941F"/>
      <rect x="98" y="64" width="22" height="16" rx="5" fill="#F0941F"/>
      <rect x="126" y="54" width="26" height="26" rx="5" fill="#C63D28"/>
      <path d="M113 104v16" stroke="#28282F" stroke-width="8"/>
      <rect x="88" y="120" width="50" height="10" rx="5" fill="#28282F"/>
    </g>
    <rect x="24" y="138" width="118" height="17" rx="8" fill="#FFFBF3" stroke="#28282F" stroke-width="5"/>
    <path d="M38 146h24M68 146h22M96 146h20" stroke="#28282F" stroke-width="4" opacity=".45"/>
    <rect x="154" y="130" width="26" height="26" rx="12" fill="#3D7EBF" stroke="#28282F" stroke-width="5"/>
    <path d="M167 130v9" stroke="#28282F" stroke-width="4"/>
    <g class="float-b" transform="translate(188 58)">
      <rect width="34" height="34" rx="10" fill="#F0941F" stroke="#28282F" stroke-width="5"/>
      <circle cx="11" cy="17" r="2.6" fill="#28282F"/><circle cx="23" cy="17" r="2.6" fill="#28282F"/>
    </g>
    <path d="M28 40l4 11 11 4-11 4-4 11-4-11-11-4 11-4 4-11Z" fill="#F0941F" stroke="#28282F" stroke-width="3.5"/>
  `),
};

export const productArt = productArtData;
