// Small editable illustrations for the Cantonese sound pairs.
const ink = '#2e3346',
  red = '#f4764c',
  blue = '#4599dd',
  mint = '#52bc99',
  gold = '#ffca55',
  white = '#fffcf2',
  wood = '#cb7950',
  pink = '#ff93a7'
const path = (d, color = 'none', edge = ink, width = 2.8) =>
  `<path d="${d}" fill="${color}" stroke="${edge}" stroke-width="${width}"/>`
const spot = (x, y, r, color = ink, edge = 'none', w = 2.7) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" stroke="${edge}" stroke-width="${w}"/>`
const oval = (x, y, w, h, color, b = ink) =>
  `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${color}" stroke="${b}" stroke-width="2.8"/>`
const stripes = (d, c = '#fff8dd', w = 2.3) => path(d, 'none', c, w)
const smile = (x, y, dist = 22) =>
  spot(x - dist / 2, y, 2.2) +
  spot(x + dist / 2, y, 2.2) +
  path(`M${x - 3} ${y + 3}q3 4 6 0`, 'none', ink, 1.8)
const art = {
  bun:
    oval(50, 62, 44, 23, '#fff7d4') +
    oval(50, 60, 39, 18, '#fdbd63') +
    path('M12 51C15 6 84 5 89 51Q92 76 49 76Q8 76 12 51Z', '#ed9037') +
    path('M15 46Q18 14 50 14Q80 15 86 45L81 52L71 50L65 58L50 55L39 59L30 51L20 53Z', gold, '#b95829') +
    stripes('M20 32l28 25M33 21l34 33M53 16l30 26M63 19L27 52M47 16L16 44M77 28L49 55', '#c56d26', 2) +
    stripes('M23 31Q27 23 38 20M42 20l2-1', white, 3),
  token:
    spot(50, 54, 38, '#c67120', ink, 3) +
    spot(50, 48, 38, gold, ink, 3) +
    spot(50, 48, 29, '#ffdfa0', '#f7a222', 4) +
    path('M50 25L57 40L74 42L61 53L65 70L50 61L35 70L39 53L26 42L43 40Z', gold, '#ca731d', 3) +
    stripes('M22 34Q26 26 33 22M75 67L72 70', white, 4),
  syu1:
    path('M13 26L51 14L89 25V77L51 88L13 78Z', blue) +
    path('M14 70V18Q37 13 50 25Q69 15 86 19L86 70Q65 66 50 79Q35 68 14 70Z', white) +
    path('M50 25V79') +
    stripes('M22 30L39 34M22 39L35 42M22 48L39 51M60 55L78 51M60 62L72 59', blue, 3) +
    spot(69, 36, 9, gold),
  syu6:
    path('M41 85L46 45H56L60 85Z', wood) +
    path('M43 64C4 72 4 37 24 32C17 6 68-3 73 25C92 26 98 58 79 64Q61 72 43 64Z', mint) +
    path('M51 79V36M51 58L68 43M51 49L35 37') +
    spot(33, 24, 5, red) +
    spot(72, 34, 5, red) +
    spot(23, 46, 5, gold),
  tong4:
    path('M36 37L17 21L8 27L14 52L34 47M66 55L85 49L94 77L86 83L64 68Z', pink) +
    spot(50, 52, 25, red, ink) +
    stripes('M42 33Q68 39 58 63Q50 76 38 60Q32 50 42 44Q50 40 51 52', white, 5) +
    path('M24 37L30 42M71 61L80 66'),
  tong1:
    path('M9 44Q15 80 40 82L43 87H61L63 82Q88 75 92 44Z', blue) +
    oval(50, 43, 41, 14, '#fff8df') +
    oval(50, 46, 35, 9, gold, 'none') +
    path('M62 42L83 16Q90 10 92 20L70 44', wood) +
    stripes('M34 29C23 22 43 19 32 10M51 29C42 20 59 17 50 9', '#c4744a', 3) +
    spot(36, 45, 4, red) +
    spot(58, 48, 3, mint) +
    stripes('M20 61Q48 76 80 61', white, 3),
  jyu4:
    path('M51 34L66 15Q40 12 31 34M67 47L90 32Q85 51 92 70L65 61', gold) +
    path('M9 51Q34 14 74 51Q44 93 9 51Z', red) +
    path('M36 33Q46 51 34 68M41 51L57 45L53 58Z', gold) +
    spot(25, 46, 5, white, ink) +
    spot(24, 46, 2.4) +
    spot(14, 22, 5, blue) +
    spot(23, 14, 3, blue),
  jyu5:
    path('M23 59C3 57 2 29 23 29C27 7 59 4 65 25C94 16 101 55 79 59Z', '#91c9e9') +
    stripes('M25 48Q14 41 24 37M32 28Q37 18 48 20', white, 4) +
    stripes('M30 68L21 83M52 68L41 88M74 68L67 80', blue, 6),
  ji1:
    path('M33 14Q51 29 67 14L89 28L82 49L71 44L74 85H25L28 44L17 49L9 28Z', mint) +
    path('M33 14Q50 48 67 14L58 12Q50 20 41 12Z', white) +
    path('M52 39L67 39V51L60 56L52 51Z', white) +
    stripes('M15 33L23 43M85 33L78 43M29 76H70', gold, 4),
  ji2:
    path('M21 59V86H28L33 59M69 58V86H76V58M37 44V68H41V42', wood) +
    path('M20 13Q50 6 79 13V58H70V39H29V59H20Z', gold) +
    path('M18 49Q49 43 81 49V63H18Z', red) +
    stripes('M28 21Q47 15 68 20', white, 3),
  maa5:
    path(
      'M74 86L36 82L41 55Q19 77 10 59Q7 48 24 40L39 24L38 7L51 16Q73 11 82 39L91 56L79 55L88 72L74 71Z',
      wood,
    ) +
    path('M54 15C82 12 87 39 91 60L77 52L87 72L69 68Q71 39 54 15Z', '#533844') +
    spot(41, 33, 3.3) +
    spot(22, 50, 2.4) +
    path('M17 43L30 61M20 39L35 58', red, red, 4),
  maa1:
    path('M12 82Q18 55 42 58Q78 54 85 82Z', pink) +
    spot(49, 40, 29, '#ffd8b6', ink) +
    path('M20 56Q8 13 41 11Q78 5 80 45L74 54L67 38Q53 31 48 23Q37 39 25 41Z', '#503844') +
    smile(48, 46) +
    spot(74, 66, 15, '#ffdbb8', ink) +
    path('M61 62Q64 49 76 52Q86 54 88 64Q78 58 70 63Z', ink) +
    smile(74, 67, 13) +
    path('M50 90Q65 70 92 81L90 90', blue),
  haai4:
    path('M11 32L19 29Q36 45 49 30Q60 50 81 52Q95 54 90 71L15 72Q10 64 11 32Z', red) +
    path('M11 61Q53 66 91 61V74Q55 80 11 74Z', white) +
    path('M23 40V60M39 43L48 36M47 49L57 41M56 54L64 46', 'none', ink, 3) +
    stripes('M14 54H31L40 58', white, 3),
  haai5:
    path(
      'M27 52Q8 46 7 25L17 33L23 18Q38 33 25 40L34 44M72 51Q95 47 94 25L83 34L77 18Q62 35 74 40L66 45',
      red,
    ) +
    path('M35 57L16 58L8 69M35 65L23 72L19 82M66 59L82 59L91 69M66 67L77 73L80 82', 'none', ink, 4) +
    oval(50, 58, 26, 17, red) +
    spot(39, 41, 7, white, ink) +
    spot(60, 41, 7, white, ink) +
    spot(39, 42, 3) +
    spot(60, 42, 3) +
    path('M45 59Q50 65 55 59'),
  dang1:
    path('M46 47H54V80H46ZM27 85Q33 71 50 74Q70 72 73 85Z', mint) +
    spot(50, 50, 14, '#ffda66', ink) +
    path('M30 14Q52 10 70 14L83 49Q53 56 17 49Z', gold) +
    stripes('M31 27L26 43M71 43L66 26', white, 4) +
    path('M8 58L15 55M25 72L32 63M91 59L85 55M78 71L69 63'),
  dang3:
    path('M20 40H31L24 85H14ZM68 40H79L85 85H75ZM43 38H53L56 71H46Z', wood) +
    path('M13 26L86 26V39Q53 58 13 39Z', red) +
    oval(49, 27, 37, 14, gold) +
    stripes('M26 26Q33 21 44 21', white, 4),
  zi2:
    path('M22 11H61L80 29V86H22Z', white) +
    path('M61 11L80 29H61Z', blue) +
    stripes('M33 39H67M33 51H67M33 63H57M33 75H50', '#9ebfc8', 2),
  zi6:
    path('M15 13H85V85H15Z', white) +
    stripes('M50 15V83M16 49H84M16 15L84 84M84 15L16 84', '#e9a899', 1.8) +
    path('M28 39V69H72V39M50 27V68', 'none', ink, 5),
  ze1:
    path('M51 14V77Q51 94 34 85L32 78', 'none', ink, 5) +
    path('M8 54Q15 17 50 17Q88 17 94 54Q83 46 73 54Q64 46 50 54Q37 46 29 54Q20 46 8 54Z', red) +
    path('M50 17Q31 24 29 54Q40 46 50 54Q63 47 73 54Q70 28 50 17', gold) +
    stripes('M44 27Q37 34 35 41', white, 3),
  ze3:
    path('M22 80L42 19L54 23L35 86ZM44 85L64 28L77 33L59 91Z', '#91bd56') +
    path('M44 21Q33 1 13 15Q35 14 41 27M50 24Q56 6 76 7Q64 10 55 26M64 30Q80 9 95 17Q79 18 74 35', mint) +
    path('M37 35L49 39M29 56L42 60M58 46L71 52M51 67L64 72') +
    oval(29, 83, 7, 4, '#ffe2b1') +
    oval(52, 88, 8, 4, '#ffe2b1'),
}
export const drawing = (id) =>
  `<svg class="ill" viewBox="0 0 100 100" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="50" cy="88" rx="36" ry="5" fill="#582e2d" opacity=".1"/>${art[id]}</svg>`
