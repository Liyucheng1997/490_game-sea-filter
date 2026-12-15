const $ = (id) => document.getElementById(id),
  ink = "#102f4c",
  white = "#fff",
  gold = "#ffd94b";
const P = (d, f = "none", s = "none", w = 3) =>
    `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`,
  E = (x, y, r, h, f, s = "none", w = 3) =>
    `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`,
  R = (x, y, w, h, r, f, s = "none", b = 3) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${b}"/>`,
  G = (x, y, z, a, b) =>
    `<g transform="translate(${x} ${y}) rotate(${a}) scale(${z})" stroke-linejoin="round" stroke-linecap="round">${b}</g>`,
  rep = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join(""),
  grad = (id, ...c) =>
    `<linearGradient id="${id}" x2="0" y2="100%">${c.map((v, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${v}"/>`).join("")}</linearGradient>`,
  icon = (name, size = 80) =>
    `<svg viewBox="-${size / 2} -${size / 2} ${size} ${size}">${G(0, 0, 1, 0, A[name])}</svg>`;
const log =
  R(-29, -9, 58, 18, 6, "#ad5528", ink) +
  R(-26, -6, 48, 7, 3, "#eb9842") +
  P("M-16 4h15M6 3h7", "none", "#793a21", 2) +
  E(23, 0, 7, 9, "#ffcb71", ink, 2) +
  E(24, 0, 3, 4, "#bc682c");
const A = {
  wood:
    G(0, 11, 1, 0, log) +
    G(-4, -5, 1, 0, log) +
    G(4, -18, 0.92, 0, log) +
    P("M-13 -26Q-20 -6 -11 19M9 -26Q2 -6 11 19", "none", ink, 9) +
    P("M-13 -26Q-20 -6 -11 19M9 -26Q2 -6 11 19", "none", "#ffda7c", 5),
  metal:
    P("M-34 2L-19 -15L22 -22L35 -7L34 11L-12 23L-34 14Z", "#6482a3", ink, 4) +
    P("M-32 2L-18 -13L21 -20L10 -5L-10 9Z", "#e7fcff") +
    P("M-10 9L34 -7V10L-10 21Z", "#9ebdd6", ink, 2) +
    P("M-25 -1L-14 -10L5 -13", "none", white, 4),
  water:
    P("M0 -34Q10 -17 20 -3A24 24 0 1 1 -20 -3Z", "#169eff", ink, 4) +
    E(0, 3, 18, 18, "#43e4ff") +
    E(-8, 0, 5, 8, white) +
    P("M0 20Q12 18 15 8", "none", "#99ffff", 4),
  sun:
    rep(8, (i) => G(0, 0, 1, i * 45, R(-4, -38, 8, 12, 4, gold))) +
    E(0, 0, 21, 21, gold, "#ff9b24") +
    E(-6, -7, 7, 5, "#fff5b0"),
  flag:
    P("M-20 31V-29", "none", white, 7) +
    P("M-16 -28Q0 -38 28 -21L13 -5L28 6Q4 -2 -16 7Z", gold),
  pause: R(-22, -26, 15, 52, 5, white) + R(7, -26, 15, 52, 5, white),
  sound:
    P("M-32 -11H-17L1 -28V28L-17 11H-32Z", white) +
    P("M12 -13Q25 0 12 13M22 -24Q44 0 22 24", "none", white, 6),
  mute:
    P("M-32 -11H-17L1 -28V28L-17 11H-32Z", white) +
    P("M13 -10L33 10M13 10L33 -10", "none", white, 6),
  crate:
    R(-28, -28, 56, 56, 5, "#b75a27", ink, 4) +
    R(-23, -23, 46, 46, 2, "#de8030", "#ffcc65", 5) +
    P("M-20 0H20M0 -20V20M-21 -21L21 21M21 -21L-21 21", "none", "#8f421f", 4) +
    P("M-20 20L20 -20", "none", "#ffbc51", 8) +
    rep(4, (i) => G(0, 0, 1, i * 90, E(23, 23, 2, 2, ink))),
  hook:
    E(0, -29, 7, 7, "#fff", ink, 4) +
    P(
      "M-5 -22V10C-5 25 15 26 16 11L9 12L23 -6Q35 33 8 34Q-15 35 -15 12V-22Z",
      "#a0bbc9",
      ink,
      4,
    ) +
    P("M-10 -15V10Q-9 29 7 28", "none", white, 4) +
    R(-19, -24, 18, 13, 3, "#ff852a", ink) +
    P("M-15 -19H-5", "none", gold),
  hammer: G(
    0,
    0,
    1,
    38,
    R(-8, -15, 16, 52, 5, "#db7d2f", ink, 4) +
      R(-5, -9, 5, 40, 2, "#ffcf6a") +
      P("M-30 -30H10Q26 -29 30 -9L10 -12L5 -6H-30Z", "#aac4d7", ink, 4) +
      P("M-25 -25H10", "none", white, 5) +
      R(-33, -32, 10, 28, 3, "#e1f8ff", ink),
  ),
  filter:
    R(-31, -22, 62, 52, 8, "#385471", ink, 4) +
    R(-36, -12, 13, 33, 5, "#ffc038", ink) +
    R(23, -12, 13, 33, 5, "#ffc038", ink) +
    R(-22, -24, 44, 49, 9, "#d7f6fb", ink) +
    R(-17, -18, 34, 36, 6, "#009cef", ink) +
    R(-14, -14, 28, 27, 5, "#4de9ff") +
    G(0, 0, 0.4, 0, P("M0 -29L17 -5A20 20 0 1 1 -17 -5Z", white)) +
    R(-14, -39, 28, 12, 4, "#ff8531", ink) +
    R(-28, -30, 56, 11, 4, "#ffc83a", ink) +
    R(-31, 21, 62, 13, 5, "#ffab28", ink) +
    P("M-22 27H-9M9 27H21", "none", "#774321", 4),
  fish: P("M-22 0Q-1 -25 24 0Q-1 25 -22 0L-34 11V-11Z", "#064980"),
};
A.gear =
  G(-4, 3, 0.89, -20, A.hook) +
  P("M10 -5V-21H1L19 -38L36 -21H27V-5Z", "#8dfc50", ink, 3);
const person =
  R(-18, -16, 16, 16, 5, "#604233", ink) +
  R(3, -16, 16, 16, 5, "#604233", ink) +
  R(-20, -47, 40, 37, 12, "#158ac5", ink) +
  R(-22, -48, 44, 26, 8, "#ff7625", ink) +
  P("M-14 -43V-29M14 -43V-29", "none", gold, 6) +
  E(-23, -29, 7, 10, "#ffc083", ink) +
  E(23, -29, 7, 10, "#ffc083", ink) +
  E(0, -68, 34, 29, "#673c29", ink) +
  R(-30, -75, 60, 37, 18, "#ffc384", ink) +
  P("M-26 -68L-11 -64L-6 -73L9 -67L13 -75L27 -67V-83H-26Z", "#56362b") +
  [-1, 1]
    .map(
      (k) =>
        E(k * 13, -59, 3.8, 6, ink) +
        E(k * 14, -61, 1.3, 1.3, white) +
        E(k * 21, -51, 5, 2.5, "#ff8b67"),
    )
    .join("") +
  P("M-4 -50Q0 -46 4 -50", "none", ink, 2) +
  E(0, -89, 29, 25, "#ffb122", ink) +
  P("M-20 -95Q-18 -103 -8 -106", "none", "#fff39b", 5) +
  R(-38, -90, 76, 15, 7, "#ff8525", ink) +
  R(-34, -87, 68, 5, 3, "#ffcb42") +
  E(0, -90, 11, 11, "#385372", ink) +
  E(0, -90, 7, 7, "#fffab3", white);
const raft = (n) =>
  rep(6 + n * 2, (i) =>
    G(
      (i - 2.5 - n) * 36,
      0,
      1,
      0,
      R(-18, -12, 36, 24, 7, "#a04c29", ink) +
        R(-17, -17, 34, 19, 4, "#f2a04a", ink) +
        P("M-12 -12H11", "none", "#ffdc7f", 4) +
        E(0, 6, 5, 3, "#723922"),
    ),
  ) +
  rep(2, (i) =>
    G(
      (i ? 1 : -1) * (74 + 36 * n),
      -4,
      1,
      0,
      R(-8, -14, 16, 29, 4, "#ffdc86", ink) +
        P("M-6 -6L6 -11M-6 2L6 -3M-6 10L6 5", "none", "#ab622a", 2),
    ),
  ) +
  G(-48, -17, 1, 0, person) +
  G(
    0,
    -21,
    1,
    0,
    E(0, -5, 17, 17, "#668098", ink) +
      E(0, -5, 11, 11, "#f5c262", ink) +
      E(0, -5, 4, 4, ink),
  );

const cloud = P(
  "M-100 0Q-103 -19 -72 -17Q-63 -48 -32 -36C-23 -91 54 -82 51 -36Q80 -40 85 -16Q112 -12 109 0Z",
  "#ffffffdb",
);
const palm =
  P("M-10 0Q4 -32 -4 -75Q11 -52 5 0Z", "#965332") +
  rep(5, (i) =>
    G(
      0,
      -69,
      1,
      i * 44 - 177,
      P(
        "M0 0Q40 -47 57 7L42 -2L42 4L24 -4L24 0Z",
        i % 2 ? "#24b67f" : "#65cf65",
      ),
    ),
  );
const island =
  P("M-113 0Q-76 -34 11 -23Q63 -23 113 0Z", "#ffdf8d") +
  G(15, -19, 1, 16, palm) +
  G(-24, -15, 0.69, -19, palm) +
  rep(6, (i) =>
    E(i * 20 - 50, -14, 18, 8 + (i % 3) * 5, i % 2 ? "#29b885" : "#7fda59"),
  );
const coral = (c) =>
  P(
    "M0 0Q-12 -42 1 -89M-4 -29Q-39 -30 -38 -68M-35 -47Q-18 -51 -22 -74M-3 -50Q22 -55 18 -86M-5 -19Q39 -22 38 -66M32 -40Q21 -41 22 -55",
    "none",
    c,
    10,
  );
let seed = 3;
function rnd() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
function background(w, h, y, s) {
  seed = 7;
  let horizon = y - 36 * s;
  $("sea").innerHTML =
    `<defs>${grad("sky", "#37bffa", "#bdf7ff")}${grad("blue", "#19e0ec", "#079ed2", "#0869aa", "#063769", "#062448")}<radialGradient id="halo"><stop stop-color="#fff47a" stop-opacity=".85"/><stop offset="1" stop-color="#ffce39" stop-opacity="0"/></radialGradient></defs>` +
    R(0, 0, w, y, 0, "url(#sky)") +
    rep(6, (i) =>
      G(
        w * (i * 0.21),
        horizon - (i % 3) * 21 * s,
        (0.45 + rnd() * 0.8) * s,
        0,
        cloud,
      ),
    ) +
    rep(16, (i) =>
      E((i * w) / 15, horizon, w / 16, rnd() * 24 * s, "#7fd8ee"),
    ) +
    G(0.83 * w, horizon, s * 0.82, 0, island) +
    G(0.13 * w, horizon, 0.48 * s, 0, island) +
    R(0, horizon, w, y - horizon + 2, 0, "#2fd5e1") +
    rep(48, (i) =>
      R(
        w * rnd(),
        horizon + rnd() * 36 * s,
        rnd() * 55 * s + 9,
        3 * s,
        2,
        "#bfffffd9",
      ),
    ) +
    R(0, y, w, h - y, 0, "url(#blue)") +
    rep(15, (i) => {
      let x = rnd() * w;
      return P(`M${x} ${y}l${rnd() * 130} 0l-350 ${h}h-220Z`, "#a5ffff0e");
    }) +
    rep(100, (i) =>
      E(rnd() * w, y + rnd() * (h - y), rnd() * 2 + 0.4, 1.5, "#cfffff56"),
    ) +
    rep(5, (i) =>
      G(
        w * rnd(),
        y + (h - y) * (0.2 + 0.58 * rnd()),
        0.5 * s,
        0,
        '<g opacity=".36">' +
          rep(7, (j) =>
            G(
              rnd() * 240 - 120,
              rnd() * 100 - 50,
              rnd() * 0.7 + 0.4,
              0,
              A.fish,
            ),
          ) +
          "</g>",
      ),
    ) +
    rep(3, (k) =>
      rep(22, (i) => {
        let x = (i * w) / 21,
          b =
            h -
            (h - y) *
              (0.13 -
                0.058 * k +
                Math.pow(Math.abs(x / w - 0.5) * 2, 4) * 0.24);
        let c = ["#085488", "#063c70", "#042951"][k];
        return (
          E(x, b + 120, w / 14 + 35, 120 + rnd() * 55, c) +
          G(x, b - 10, (0.3 + rnd() * 0.75) * s, 0, coral(c))
        );
      }),
    ) +
    rep(2, (i) =>
      G(
        w * i,
        h - 22 * s,
        s,
        0,
        rep(9, (j) =>
          G(
            (i ? -1 : 1) * j * 22,
            20,
            (1.9 - j * 0.14) * rnd() + 0.35,
            rnd() * 42 - 21,
            coral(["#127dae", "#0ca9af", "#fa7468", "#725bc8"][j % 4]),
          ),
        ),
      ),
    ) +
    rep(36, (i) => E((w * i) / 35, y, w / 35, 3 + rnd() * 5, "#abffffb0"));
}
