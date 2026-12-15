const key = "bay-v1",
  fresh = () => ({
    wood: 0,
    metal: 0,
    water: 0,
    level: 0,
    home: 0,
    filter: false,
    time: 0,
    silent: false,
  });
let p = fresh();
try {
  Object.assign(p, JSON.parse(localStorage.getItem(key)));
} catch {}
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(p));
  } catch {}
}
let w,
  h,
  y,
  s,
  x,
  loot = [],
  phase = "idle",
  angle = 0,
  len = 0,
  t = 0,
  caught = null,
  audio,
  timer,
  last = performance.now();
const world = $("world"),
  panel = $("panel"),
  costs = [
    [4, 2, 2],
    [9, 4, 5],
    [14, 7, 9],
  ],
  homes = ["晾晒平台", "海上小屋", "蓝湾灯塔"];
function beep(f = 440) {
  if (p.silent) return;
  try {
    audio ??= new AudioContext();
    let a = audio.createOscillator(),
      b = audio.createGain();
    a.type = "sine";
    a.frequency.value = f;
    a.connect(b);
    b.connect(audio.destination);
    b.gain.value = 0.09;
    b.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.23);
    a.start();
    a.stop(audio.currentTime + 0.24);
  } catch {}
}
function toast(msg) {
  $("toast").textContent = msg;
  $("toast").style.opacity = 1;
  clearTimeout(timer);
  timer = setTimeout(() => ($("toast").style.opacity = 0), 1800);
}
const cost = (build) =>
  build
    ? costs[p.home]
    : [
        [3, 1, 0],
        [6, 3, 2],
        [9, 5, 4],
      ][p.level];
const enough = (c) => c && p.wood >= c[0] && p.metal >= c[1] && p.water >= c[2];
function ui() {
  $("day").innerHTML =
    icon("sun") + "第 " + (1 + Math.floor(p.time / 90)) + " 天";
  $("stock").innerHTML = ["wood", "metal", "water"]
    .map(
      (k, i) =>
        `<div class="pill" title="${["木材", "金属", "淡水"][i]}">${icon(k)}${p[k]}</div>`,
    )
    .join("");
  $("mission").innerHTML =
    icon("flag") +
    (!p.filter
      ? "打捞海水过滤器"
      : p.home < 3
        ? "建造" + homes[p.home]
        : "蓝湾重建完成");
  $("pause").innerHTML = icon("pause");
  $("sound").innerHTML = icon(p.silent ? "mute" : "sound");
  for (let b of [false, true]) {
    let el = $(b ? "build" : "gear");
    el.firstChild.innerHTML = icon(b ? "hammer" : "gear");
    el.classList.toggle("ready", !!enough(cost(b)) && (!b || p.filter));
  }
  $("cast").innerHTML =
    icon("hook") +
    (phase === "idle" ? "打捞" : phase === "out" ? "收钩" : "回收中");
}
const hut =
  R(-40, -63, 80, 63, 3, "#ea9951", ink) +
  R(-10, -40, 24, 40, 3, "#78452d", ink) +
  R(-33, -39, 18, 20, 2, "#83ecff", ink) +
  P("M-51 -58L-34 -87H34L51 -58Z", "#fc6140", ink) +
  P("M-37 -72H37", "none", "#ffa953", 5);
const tower =
  R(-14, -126, 28, 30, 3, gold, ink) +
  P("M-22 0L-13 -98H13L22 0Z", white, ink) +
  P("M-16 -76H16L18 -55H-18ZM-19 -32H19L21 -10H-21Z", "#ed5140") +
  P("M-21 -126L0 -144L21 -126Z", "#ed5140", ink);
function deck() {
  $("deck").innerHTML =
    raft(p.home) +
    (p.filter ? G(52, -49, 1, 0, A.filter) : "") +
    (p.home ? G(103, -38, 0.73, 0, A.crate) : "") +
    (p.home >= 2 ? G(-126, -17, 0.85, 0, hut) : "") +
    (p.home >= 3 ? G(166, -17, 0.78, 0, tower) : "");
}
function item(k) {
  let special = k === "filter";
  return (
    (special
      ? E(0, 0, 85, 85, "url(#halo)") +
        E(0, 0, 49, 49, "#fff68624", "#ffed74", 3) +
        rep(5, (i) =>
          G(
            0,
            0,
            1,
            i * 72,
            P(
              "M0 -70Q1 -59 8 -58Q1 -57 0 -46Q-1 -57 -8 -58Q-1 -59 0 -70",
              "#fff995",
            ),
          ),
        )
      : "") +
    G(0, 0, special ? 1.09 : 1, k === "filter" ? 0 : rnd() * 40 - 20, A[k]) +
    (special
      ? R(-70, -92, 140, 31, 15, "#74451b", "#ffe46a", 2) +
        '<text y="-70" font-size="18" text-anchor="middle" fill="#fff595">海水过滤器</text>'
      : "")
  );
}
function layout() {
  w = innerWidth;
  h = innerHeight;
  x = w / 2;
  s = Math.min(
    1.42,
    w / (p.home > 1 ? 460 : 375),
    h / 700,
    Math.max(0.66, w / 900),
  );
  y = Math.min(h * 0.34, Math.max(145, h * 0.258, 134 * s + 78));
  if (h < 550) y = h * 0.31;
  background(w, h, y, s);
  phase = "idle";
  caught = null;
  len = 56 * s;
  let spots = [
    [0.5, 0.51, "filter"],
    [0.32, 0.27, "wood"],
    [0.69, 0.29, "crate"],
    [0.23, 0.54, "metal"],
    [0.77, 0.57, "wood"],
    [0.37, 0.67, "crate"],
    [0.62, 0.67, "metal"],
    [0.12, 0.76, "wood"],
    [0.9, 0.76, "crate"],
  ];
  if (w / h < 1)
    spots = [
      [0.5, 0.49, "filter"],
      [0.19, 0.28, "wood"],
      [0.8, 0.29, "crate"],
      [0.14, 0.6, "metal"],
      [0.84, 0.61, "wood"],
      [0.36, 0.79, "crate"],
      [0.66, 0.8, "metal"],
    ];
  else if (w / h > 1.3) spots.push([0.09, 0.43, "metal"], [0.91, 0.43, "wood"]);
  loot = spots.map(([u, v, k], i) => ({
    x: u * w,
    y: Math.min(y + v * (h - y), h - (h < 550 ? 107 : w < 750 ? 126 : 165)),
    k: !i && p.filter ? "crate" : k,
    wait: 0,
    i,
  }));
  world.innerHTML =
    '<g id="bubbles">' +
    rep(38, (i) =>
      E(
        rnd() * w,
        0,
        1 + rnd() * 5,
        1 + rnd() * 5,
        "#bdfaff14",
        "#bdfaff70",
        1.2,
      ),
    ) +
    "</g>" +
    loot.map((o) => `<g id="l${o.i}">${item(o.k)}</g>`).join("") +
    '<path id="guide" stroke="#fff9" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 13"/><path id="rope" stroke="#103b55" stroke-width="4"/><path id="line" stroke="#ffe0a2" stroke-width="1.7"/><g id="deck"></g><g id="claw">' +
    A.hook +
    "</g>";
  deck();
  ui();
}
function cast() {
  if (panel.open || document.hidden) return;
  if (phase === "idle") {
    phase = "out";
    beep(540);
  } else if (phase === "out") {
    phase = "in";
    beep(340);
  }
  ui();
}
world.onclick = $("cast").onclick = cast;
$("sound").onclick = () => {
  p.silent = !p.silent;
  ui();
  save();
  beep();
};
function collect(o) {
  let msg = "";
  if (o.k === "filter") {
    p.filter = true;
    p.start = p.time;
    deck();
    msg = "过滤器已安装，每 5 秒产出 1 份淡水";
  } else {
    let a = o.k === "metal" ? 0 : o.k === "wood" ? 4 : 2,
      b = o.k === "wood" ? 0 : o.k === "metal" ? 3 : 1;
    p.wood += a;
    p.metal += b;
    msg = (a ? "木材 +" + a + "  " : "") + (b ? "金属 +" + b : "");
  }
  toast(msg);
  beep(880);
  o.wait = 4;
  o.k = ["wood", "metal", "crate"][Math.floor(rnd() * 3)];
  $("l" + o.i).innerHTML = item(o.k);
  $("l" + o.i).style.display = "none";
  save();
}
function frame(now) {
  let dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  requestAnimationFrame(frame);
  if (panel.open || document.hidden) return;
  if (phase === "idle") t += dt;
  let prev = p.time;
  p.time += dt;
  if (
    Math.floor((prev - (p.start || 0)) / 5) !==
    Math.floor((p.time - (p.start || 0)) / 5)
  ) {
    if (p.filter) p.water += 1 + (p.home >= 2 ? 1 : 0);
    ui();
    save();
  }
  let bob = 3 * s * Math.sin(p.time * 2),
    top = y + bob;
  $("deck").setAttribute("transform", `translate(${x} ${top}) scale(${s})`);
  Array.from($("bubbles").children).forEach((el, i) =>
    el.setAttribute(
      "cy",
      h - ((p.time * (12 + (i % 9) * 3) + i * 73) % (h - y)),
    ),
  );
  for (let o of loot) {
    if (o === caught) continue;
    let el = $("l" + o.i);
    if (o.wait > 0) {
      o.wait -= dt;
      continue;
    }
    el.style.display = "";
    o.cx = o.x + Math.sin(p.time * 0.65 + o.i * 3) * 12 * s;
    o.cy = o.y + Math.cos(p.time * 1.6 + o.i) * 6 * s;
    el.setAttribute("transform", `translate(${o.cx} ${o.cy}) scale(${s})`);
  }
  if (phase === "idle")
    angle =
      Math.sin(t * 1.12) * Math.min(1.34, Math.atan((w / (h - y)) * 1.26));
  let speed = Math.max(h, w * 0.66) * (0.65 + 0.14 * p.level);
  if (phase === "out") len += dt * speed;
  if (phase === "in")
    len = Math.max(56 * s, len - dt * speed * (caught ? 0.85 : 1.35));
  let reach = len + 32 * s,
    a = x + Math.sin(angle) * reach,
    b = top + Math.cos(angle) * reach;
  if (phase === "out") {
    caught = loot.find(
      (o) =>
        o.wait <= 0 &&
        Math.hypot(a - o.cx, b - o.cy) <
          s * ((o.k === "filter" ? 52 : 35) + 6 * p.level),
    );
    if (caught || a < 12 || a > w - 12 || b > h - 46 * s) {
      phase = "in";
      beep(caught ? 730 : 210);
      ui();
    }
  }
  if (caught)
    $("l" + caught.i).setAttribute(
      "transform",
      `translate(${a} ${b + 7 * s}) scale(${s * 0.86})`,
    );
  if (phase === "in" && len <= 56 * s) {
    if (caught) collect(caught);
    caught = null;
    phase = "idle";
    ui();
  }
  $("guide").setAttribute(
    "d",
    phase === "idle"
      ? `M${a} ${b}l${Math.sin(angle) * 83 * s} ${Math.cos(angle) * 83 * s}`
      : "",
  );
  for (let id of ["line", "rope"])
    $(id).setAttribute(
      "d",
      `M${x} ${top - 24 * s}L${x} ${top}L${x + Math.sin(angle) * len} ${top + Math.cos(angle) * len}`,
    );
  $("claw").setAttribute(
    "transform",
    `translate(${a} ${b}) rotate(${-angle * 57.296}) scale(${0.84 * s}) translate(0 -12)`,
  );
}

function modal(pic, title, body, label, action, disabled = false) {
  panel.innerHTML =
    icon(pic, 90) +
    "<h2>" +
    title +
    "</h2><p>" +
    body +
    '</p><button class="big" id="ok">' +
    label +
    '</button><button class="close" id="close">返回海面</button>';
  if (!panel.open) panel.showModal();
  $("close").onclick = () => panel.close();
  $("ok").disabled = disabled;
  $("ok").onclick = action;
}
function shop(b) {
  let c = cost(b),
    lv = b ? p.home : p.level;
  let title =
    (b ? "建造" : "打捞钩") +
    " · " +
    (b ? homes[lv] || "蓝湾港" : "Lv." + (lv + 1));
  let detail = b
    ? [
        "扩建木筏，增加储物平台",
        "增建小屋，淡水产量翻倍",
        "点亮灯塔，完成蓝湾重建",
        "灯塔已点亮，继续探索海底吧",
      ][lv]
    : "提高收放速度，扩大钩子捕捉范围";
  let need = c
    ? "<br>木材 " +
      p.wood +
      "/" +
      c[0] +
      "　金属 " +
      p.metal +
      "/" +
      c[1] +
      (c[2] ? "　淡水 " + p.water + "/" + c[2] : "")
    : "";
  let lock = b && !p.filter;
  modal(
    b ? "hammer" : "gear",
    title,
    detail + need,
    !c
      ? "已满级"
      : lock
        ? "请先打捞过滤器"
        : !enough(c)
          ? "资源不足"
          : b
            ? "确认建造"
            : "确认升级",
    () => {
      p.wood -= c[0];
      p.metal -= c[1];
      p.water -= c[2];
      if (b) p.home++;
      else p.level++;
      panel.close();
      save();
      if (b) layout();
      else ui();
      beep(980);
      if (p.home === 3 && b)
        modal(
          "sun",
          "蓝湾灯塔已点亮",
          "历时 " + Math.ceil(p.time) + " 秒，你把小木筏建成了海上家园。",
          "继续打捞",
          () => panel.close(),
        );
      else toast(b ? "建造完成" : "打捞钩升级成功");
    },
    !enough(c) || lock,
  );
}
$("build").onclick = () => shop(true);
$("gear").onclick = () => shop(false);
function pause() {
  modal(
    "sun",
    "蓝湾漂流记",
    "看准方向，点击海面或按空格下钩。<br>再次点击可提前收钩。<br>木箱里有木材和金属，过滤器会自动产水。升级打捞钩，建造灯塔！",
    "继续游戏",
    () => panel.close(),
  );
  $("close").textContent = "重新开始";
  $("close").onclick = () =>
    modal(
      "flag",
      "重新开始？",
      "当前建造和物资进度将被清空。",
      "确认重新开始",
      () => {
        p = fresh();
        t = 0;
        save();
        layout();
        panel.close();
      },
    );
}
$("pause").onclick = pause;
addEventListener("keydown", (e) => {
  if (panel.open || e.repeat) return;
  if (e.code === "Space") {
    e.preventDefault();
    cast();
  }
  if (e.code === "Escape") pause();
});
addEventListener("resize", layout);
addEventListener("pagehide", save);
layout();
requestAnimationFrame(frame);
