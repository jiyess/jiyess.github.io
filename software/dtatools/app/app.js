// DTATools Web: the desktop application's workspace as a page. A model is one JSON document - the request, the
// assistant's reply, the workspace (design features, analyses), the monitors and the surface of the result with
// its fields - read from ./data (examples computed beforehand with the DTATools solver) or returned by a
// DTATools service (tools/service in the repository) when one is connected. Nothing is solved in the browser.
import * as THREE from "three";
import { OrbitControls } from "./lib/OrbitControls.js";

const $ = id => document.getElementById(id);

// ---------------------------------------------------------------- texts
const TEXT = {
  en: {
    "tab.design": "Design", "tab.analysis": "Analysis", "badge.demo": "web demo · precomputed", "badge.live": "connected",
    "ribbon.examples": "Examples", "ribbon.run": "Run", "ribbon.field": "Contour", "ribbon.deformation": "Deformation ×",
    "ribbon.probe": "Probe", "ribbon.edges": "Patch edges", "group.file": "File", "group.solve": "Solve", "group.results": "Results",
    "group.view": "View", "view.fit": "Fit", "view.iso": "Iso", "view.image": "Image", "props.title": "Properties",
    "out.assistant": "Assistant", "out.log": "Log", "ask.send": "Send", "close": "Close",
    "empty.text": "Choose an example to see how a request in plain language becomes a spline model and its analysis.",
    "gallery.title": "Examples",
    "gallery.note": "Each example is a request to the modelling assistant. The model reply was recorded; DTATools built the model from it and solved it. Nothing is computed in your browser.",
    "server.title": "DTATools server",
    "server.note": "Without a server this page shows precomputed examples. With the address of a running DTATools service (tools/service in the repository) your own requests are built and solved there.",
    "server.url": "Server address", "server.token": "Access token", "server.save": "Connect", "server.clear": "Use the examples only",
    "tree.design": "Design tree", "tree.analysis": "Analysis tree", "features": "Features", "geometry": "Analysis geometry",
    "boundaries": "Boundary groups", "material": "Material", "constraints": "Constraints", "loads": "Loads", "discretization": "Discretization",
    "study": "Study", "monitors": "Monitors", "results": "Results", "patches": "Patches", "interfaces": "Interfaces", "sides": "side(s)",
    "boundary": "boundary", "notrun": "not run", "static": "Static", "degree": "degree", "magnitude": "magnitude",
    "p.results": "Results", "p.lastrun": "display of the solved model", "p.field": "Field", "p.range": "Range", "p.monitors": "Monitors",
    "p.probes": "Probes (click the result with Probe on)", "p.clear": "Clear", "p.value": "value", "p.solution": "Solution",
    "p.unknowns": "Unknowns", "p.elements": "Elements", "p.solver": "Solver", "p.seconds": "Solve time [s]",
    "p.runfirst": "Press Run to see the results.", "p.select": "Select an item of the tree.", "p.parameters": "Parameters", "p.inputs": "Inputs",
    "p.answer": "The assistant answered without building a model.",
    "ask.demo": "Your own requests need a DTATools server (the gear, top right). The examples run without one.",
    "ask.live": "Describe a part and what you want to know…", "ask.change": "change the current model",
    "ask.examplesonly": "This server runs its examples only; free requests are switched off there.",
    "log.opened": "Opened example", "log.geometry": "Geometry", "log.patch": "patch(es)", "log.interface": "interface(s)", "log.group": "boundary group(s)",
    "log.solved": "solved", "log.dofs": "dofs", "log.elements": "elements", "log.nonzeros": "non-zeros", "log.pre": "precomputed with DTATools",
    "log.recorded": "The assistant's reply is a recorded one (no model call).", "log.answer": "An answer without a model.",
    "log.sent": "Request sent to", "log.wait": "waiting", "log.work": "the server is working…", "log.failed": "failed",
    "status.demo": "Results computed beforehand with the DTATools solver", "status.live": "Server", "status.none": "No model",
    "edit.changed": "changed · press Run to solve", "edit.reset": "Reset", "edit.resetdone": "The model is the opened one again.",
    "edit.hint": "Values can be changed here; Run solves the changed model on the server.",
    "edit.noserver": "To change the model, connect a DTATools server that solves models sent to it (the gear, top right).",
    "edit.number": "a number is expected", "edit.solving": "Changed model sent to", "edit.set": "set",
    "edit.onegroup": "at least one boundary group",
    "server.ok": "The server answers", "server.bad": "No answer from this address", "server.https": "This page is served over https: the server must be too.",
  },
  zh: {
    "tab.design": "设计", "tab.analysis": "分析", "badge.demo": "网页演示 · 预先算好", "badge.live": "已连接",
    "ribbon.examples": "示例", "ribbon.run": "运行", "ribbon.field": "云图", "ribbon.deformation": "变形 ×",
    "ribbon.probe": "探针", "ribbon.edges": "片边界", "group.file": "文件", "group.solve": "求解", "group.results": "结果",
    "group.view": "视图", "view.fit": "适应", "view.iso": "轴测", "view.image": "截图", "props.title": "属性",
    "out.assistant": "建模助手", "out.log": "日志", "ask.send": "发送", "close": "关闭",
    "empty.text": "选一个示例，看一句话的描述怎样变成样条模型和它的分析结果。",
    "gallery.title": "示例",
    "gallery.note": "每个示例是给建模助手的一条请求。模型的回复是录下来的；DTATools 据此建模并求解。浏览器里不做任何计算。",
    "server.title": "DTATools 服务器",
    "server.note": "没有服务器时，本页显示预先算好的示例。填入一个正在运行的 DTATools 服务（仓库里的 tools/service）的地址后，你自己的请求会在那里建模和求解。",
    "server.url": "服务器地址", "server.token": "访问令牌", "server.save": "连接", "server.clear": "只用示例",
    "tree.design": "设计树", "tree.analysis": "分析树", "features": "特征", "geometry": "分析几何",
    "boundaries": "边界组", "material": "材料", "constraints": "约束", "loads": "载荷", "discretization": "离散",
    "study": "研究", "monitors": "监测量", "results": "结果", "patches": "片", "interfaces": "交界面", "sides": "个面",
    "boundary": "边界", "notrun": "未运行", "static": "静态", "degree": "次数", "magnitude": "模",
    "p.results": "结果", "p.lastrun": "已求解模型的显示", "p.field": "场", "p.range": "范围", "p.monitors": "监测量",
    "p.probes": "探针（打开探针后点击结果）", "p.clear": "清除", "p.value": "值", "p.solution": "求解信息",
    "p.unknowns": "未知数", "p.elements": "单元", "p.solver": "求解器", "p.seconds": "求解时间 [s]",
    "p.runfirst": "点“运行”查看结果。", "p.select": "在树中选择一项。", "p.parameters": "参数", "p.inputs": "输入",
    "p.answer": "助手直接作了回答，没有建模。",
    "ask.demo": "自己输入请求需要一个 DTATools 服务器（右上角的齿轮）。示例不需要。",
    "ask.live": "描述一个零件和想知道的结果…", "ask.change": "在当前模型上修改",
    "ask.examplesonly": "这个服务器只运行它的示例，没有开放自由输入。",
    "log.opened": "打开示例", "log.geometry": "几何", "log.patch": "片", "log.interface": "交界面", "log.group": "边界组",
    "log.solved": "已求解", "log.dofs": "自由度", "log.elements": "单元", "log.nonzeros": "非零元", "log.pre": "由 DTATools 预先算好",
    "log.recorded": "助手的回复是录下的（没有调用模型）。", "log.answer": "只有回答，没有模型。",
    "log.sent": "请求已发送到", "log.wait": "排队", "log.work": "服务器正在计算…", "log.failed": "失败",
    "status.demo": "结果由 DTATools 求解器预先算好", "status.live": "服务器", "status.none": "没有模型",
    "edit.changed": "已修改 · 点“运行”求解", "edit.reset": "还原", "edit.resetdone": "模型已还原为打开时的样子。",
    "edit.hint": "这里的数值可以修改；点“运行”由服务器求解修改后的模型。",
    "edit.noserver": "要修改模型，需要连接一个接受直接求解的 DTATools 服务器（右上角的齿轮）。",
    "edit.number": "需要一个数", "edit.solving": "修改后的模型已发送到", "edit.set": "设为",
    "edit.onegroup": "至少选一个边界组",
    "server.ok": "服务器有应答", "server.bad": "这个地址没有应答", "server.https": "本页通过 https 提供：服务器也必须是 https。",
  },
};
let lang = "en";
try { lang = localStorage.getItem("lang") === "zh" ? "zh" : "en"; } catch (e) { /* (no storage: English) */ }
const t = key => TEXT[lang][key] ?? TEXT.en[key] ?? key;

// ---------------------------------------------------------------- state
const state = { index: null, model: null, tab: "design", solved: false, field: null, scale: 0, selected: null, probes: [], server: null, serverMode: null,
  direct: false, dirty: false, original: null, busy: false };
try { state.server = JSON.parse(localStorage.getItem("dta.server") || "null"); } catch (e) { /* (no storage) */ }

function stamp() { return new Date().toTimeString().slice(0, 8); }
function log(line) { $("out-log").textContent += `${stamp()}  ${line}\n`; $("out-log").scrollTop = 1e9; }
function say(text, kind = "") {
  const p = document.createElement("p");
  p.className = "msg " + kind;
  p.textContent = text;
  $("chat").appendChild(p);
  $("chat").scrollTop = 1e9;
  return p;
}
function fmt(v) {
  if (typeof v !== "number") return typeof v === "string" ? v : JSON.stringify(v);
  if (v === 0) return "0";
  const a = Math.abs(v);
  return a >= 1e5 || a < 1e-3 ? v.toExponential(4) : String(parseFloat(v.toPrecision(6)));
}

// ---------------------------------------------------------------- the 3D view
const canvas = $("canvas");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.autoClear = false;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(32, 1, 0.01, 100);
const headlight = new THREE.DirectionalLight(0xffffff, 1.6);
camera.add(headlight);
headlight.position.set(0.4, 0.6, 1);
scene.add(camera, new THREE.AmbientLight(0xffffff, 1.5));
const controls = new OrbitControls(camera, canvas);
controls.addEventListener("change", draw);
const part = new THREE.Group();
scene.add(part);
// (the triad of the lower left corner: its own little scene, turned with the camera)
const triadScene = new THREE.Scene();
const triadCamera = new THREE.OrthographicCamera(-1.4, 1.4, 1.4, -1.4, 0.1, 10);
triadScene.add(new THREE.AxesHelper(1));
let meshes = [], center = new THREE.Vector3(), radius = 1, pending = false;

function draw() {
  if (pending) return;
  pending = true;
  requestAnimationFrame(() => {
    pending = false;
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (canvas.width !== Math.round(w * renderer.getPixelRatio()) || canvas.height !== Math.round(h * renderer.getPixelRatio())) {
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
    }
    renderer.setViewport(0, 0, w, h);
    renderer.clear();
    renderer.render(scene, camera);
    if (state.model?.view) {
      const d = camera.position.clone().sub(controls.target).normalize().multiplyScalar(4);
      triadCamera.position.copy(d);
      triadCamera.up.copy(camera.up);
      triadCamera.lookAt(0, 0, 0);
      renderer.clearDepth();
      renderer.setViewport(8, 8, 76, 76);
      renderer.render(triadScene, triadCamera);
    }
  });
}
new ResizeObserver(draw).observe($("viewport"));

// The colour map of the desktop application's contours: blue - white - red.
const STOPS = [[0.230, 0.299, 0.754], [0.552, 0.690, 0.996], [0.865, 0.865, 0.865], [0.958, 0.603, 0.482], [0.706, 0.016, 0.150]];
function colour(s) {
  const x = Math.min(Math.max(s, 0), 1) * (STOPS.length - 1), i = Math.min(Math.floor(x), STOPS.length - 2), f = x - i;
  return STOPS[i].map((c, k) => c + f * (STOPS[i + 1][k] - c));
}

// The fields a result offers: a scalar as it is, a vector by its magnitude and by its components.
function fieldChoices(view) {
  const out = [];
  for (const [name, f] of Object.entries(view.fields || {})) {
    if (f.components === 1) out.push({ key: name, name, component: -1, label: name });
    else {
      out.push({ key: name, name, component: -1, label: `${name} · ${t("magnitude")}` });
      "xyz".slice(0, f.components).split("").forEach((c, k) => out.push({ key: `${name}.${c}`, name, component: k, label: `${name} · ${c}` }));
    }
  }
  return out;
}
function valuesOf(face, view, choice) {
  const n = face.nu * face.nv, c = view.fields[choice.name].components, data = face.fields[choice.name], out = new Float32Array(n);
  for (let p = 0; p < n; ++p) {
    if (c === 1) out[p] = data[p];
    else if (choice.component >= 0) out[p] = data[c * p + choice.component];
    else { let s = 0; for (let k = 0; k < c; ++k) s += data[c * p + k] ** 2; out[p] = Math.sqrt(s); }
  }
  return out;
}

function buildScene() {
  for (const m of [...part.children]) { part.remove(m); m.geometry.dispose(); m.material.dispose(); }
  meshes = [];
  const view = state.model?.view;
  $("legend").hidden = true;
  if (!view) { draw(); return; }
  const showing = state.tab === "analysis" && state.solved;
  const choice = showing ? fieldChoices(view).find(c => c.key === state.field) : null;
  const displacement = showing && view.fields.displacement ? "displacement" : null;
  const scale = displacement ? state.scale : 0;
  const all = choice ? view.faces.map(f => valuesOf(f, view, choice)) : null;
  let lo = Infinity, hi = -Infinity;
  if (all) for (const v of all) for (const x of v) { if (x < lo) lo = x; if (x > hi) hi = x; }
  const span = hi - lo || 1;
  const lines = [];
  view.faces.forEach((face, fi) => {
    const { nu, nv } = face, n = nu * nv;
    const position = new Float32Array(3 * n), colours = new Float32Array(3 * n);
    const dc = displacement ? view.fields.displacement.components : 0;
    for (let p = 0; p < n; ++p) {
      for (let k = 0; k < 3; ++k) position[3 * p + k] = face.points[3 * p + k] + (scale && k < dc ? scale * face.fields.displacement[dc * p + k] : 0);
      const c = all ? colour((all[fi][p] - lo) / span) : [0.56, 0.71, 0.92];
      colours.set(c, 3 * p);
    }
    const index = [];
    for (let j = 0; j + 1 < nv; ++j) for (let i = 0; i + 1 < nu; ++i) {
      const a = i + nu * j;
      index.push(a, a + 1, a + nu + 1, a, a + nu + 1, a + nu);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(position, 3));
    g.setAttribute("color", new THREE.BufferAttribute(colours, 3));
    g.setIndex(index);
    g.computeVertexNormals();
    const mesh = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }));
    mesh.userData = { face, values: all ? all[fi] : null };
    part.add(mesh);
    meshes.push(mesh);
    // (the face's four edges: the outline of its patch)
    const at = p => [position[3 * p], position[3 * p + 1], position[3 * p + 2]];
    for (let i = 0; i + 1 < nu; ++i) lines.push(...at(i), ...at(i + 1), ...at(i + nu * (nv - 1)), ...at(i + 1 + nu * (nv - 1)));
    for (let j = 0; j + 1 < nv; ++j) lines.push(...at(nu * j), ...at(nu * (j + 1)), ...at(nu - 1 + nu * j), ...at(nu - 1 + nu * (j + 1)));
  });
  if ($("edges").checked) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(lines, 3));
    part.add(new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0x1c2430, transparent: true, opacity: 0.75 })));
  }
  if (choice) legend(choice.label, lo, hi);
  draw();
}

function legend(title, lo, hi) {
  $("legend").hidden = false;
  $("legendtitle").textContent = title;
  const c = $("legendbar").getContext("2d");
  for (let y = 0; y < 200; ++y) {
    const [r, g, b] = colour(1 - y / 199);
    c.fillStyle = `rgb(${Math.round(255 * r)},${Math.round(255 * g)},${Math.round(255 * b)})`;
    c.fillRect(0, y, 14, 1);
  }
  $("legendticks").replaceChildren(...[1, 0.75, 0.5, 0.25, 0].map(s => {
    const d = document.createElement("span");
    d.textContent = fmt(lo + s * (hi - lo));
    return d;
  }));
}

function lookFrom(direction) {
  const view = state.model?.view;
  if (!view) return;
  const b = view.bounds;
  center.set((b[0] + b[1]) / 2, (b[2] + b[3]) / 2, (b[4] + b[5]) / 2);
  radius = Math.max(Math.hypot(b[1] - b[0], b[3] - b[2], b[5] - b[4]) / 2, 1e-9);
  const planar = view.dimension === 2;
  const d = new THREE.Vector3(...(direction || (planar ? [0, 0, 1] : [1.1, -1.4, 0.9]))).normalize();
  camera.up.set(0, planar || Math.abs(d.z) > 0.99 ? 1 : 0, planar || Math.abs(d.z) > 0.99 ? 0 : 1);
  const distance = radius / Math.sin((camera.fov * Math.PI) / 360) * 1.15;
  camera.position.copy(center).addScaledVector(d, distance);
  camera.near = distance / 100;
  camera.far = distance * 100;
  camera.updateProjectionMatrix();
  controls.target.copy(center);
  controls.update();
  draw();
}

// Probing: the value at the vertex nearest to the point under the pointer.
const ray = new THREE.Raycaster();
function probeAt(event) {
  if (!$("probe").checked || !meshes.length || !meshes[0].userData.values) return null;
  const r = canvas.getBoundingClientRect();
  ray.setFromCamera(new THREE.Vector2(((event.clientX - r.left) / r.width) * 2 - 1, -((event.clientY - r.top) / r.height) * 2 + 1), camera);
  const hit = ray.intersectObjects(meshes, false)[0];
  if (!hit) return null;
  const { face, values } = hit.object.userData, position = hit.object.geometry.getAttribute("position");
  let best = hit.face.a, dist = Infinity;
  for (const p of [hit.face.a, hit.face.b, hit.face.c]) {
    const d = hit.point.distanceToSquared(new THREE.Vector3().fromBufferAttribute(position, p));
    if (d < dist) { dist = d; best = p; }
  }
  return { x: face.points[3 * best], y: face.points[3 * best + 1], z: face.points[3 * best + 2], value: values[best] };
}
canvas.addEventListener("pointermove", e => {
  const p = probeAt(e), tip = $("tip");
  tip.hidden = !p;
  if (p) {
    const r = $("viewport").getBoundingClientRect();
    tip.style.left = e.clientX - r.left + "px";
    tip.style.top = e.clientY - r.top + "px";
    tip.textContent = fmt(p.value);
  }
});
canvas.addEventListener("pointerleave", () => { $("tip").hidden = true; });
let down = null;
canvas.addEventListener("pointerdown", e => { down = [e.clientX, e.clientY]; });
canvas.addEventListener("pointerup", e => {
  if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 4) return;  // (a drag turns the view)
  const p = probeAt(e);
  if (p) { state.probes.push(p); select({ kind: "results" }); }
});

// ---------------------------------------------------------------- the tree and the properties
const CONSTRAINTS = new Set(["dirichlet", "displacement", "symmetry", "edge_support", "fixed", "clamped", "periodic"]);
function flat(object, prefix = "") {
  const out = [];
  for (const [k, v] of Object.entries(object || {})) {
    if (v && typeof v === "object" && !Array.isArray(v)) out.push(...flat(v, prefix + k + "."));
    else out.push([prefix + k, v]);
  }
  return out;
}
function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

function node(title, count, leaves) {
  const n = el("div", "node"), head = el("div", "node__head");
  head.append(el("span", "", title), el("span", "count", count ?? ""));
  head.onclick = () => n.classList.toggle("closed");
  n.append(head);
  for (const leaf of leaves) {
    const l = el("div", "leaf" + (leaf.off ? " off" : ""));
    l.append(el("span", "name", leaf.name), el("span", "what", leaf.what ?? ""));
    if (state.selected && leaf.item && JSON.stringify(leaf.item) === JSON.stringify(state.selected)) l.classList.add("on");
    l.onclick = () => select(leaf.item);
    n.append(l);
  }
  return n;
}

function renderTree() {
  const tree = $("tree"), m = state.model;
  $("treetitle").textContent = t(state.tab === "design" ? "tree.design" : "tree.analysis");
  tree.replaceChildren();
  if (!m?.workspace) return;
  const w = m.workspace, g = m.geometry || {}, a = (w.analyses || [])[0] || {};
  if (state.tab === "design") {
    const features = w.design?.features || [];
    tree.append(node(t("features"), features.length, features.map((f, i) => ({ name: `${i + 1} · ${f.name || f.id}`, what: f.type, item: { kind: "feature", i } }))));
    tree.append(node(t("geometry"), g.dimension ? `${g.dimension}D` : "", [
      { name: t("patches"), what: g.patches ?? "", item: { kind: "geometry" } },
      { name: t("interfaces"), what: g.interfaces ?? "", item: { kind: "geometry" } }]));
    const b = g.boundaries || [];
    tree.append(node(t("boundaries"), b.length, b.map(x => ({ name: `${x.id} · ${x.name}`, what: `${x.sides} ${t("sides")}`, item: { kind: "boundary", id: x.id } }))));
    return;
  }
  const bcs = a.boundary_conditions || [];
  const leaf = (c, i) => ({ name: c.type, what: `${t("boundary")} ${(c.boundaries || []).join(", ")}`, item: { kind: "bc", i } });
  const constraints = bcs.map((c, i) => [c, i]).filter(([c]) => CONSTRAINTS.has(c.type));
  const loads = bcs.map((c, i) => [c, i]).filter(([c]) => !CONSTRAINTS.has(c.type));
  const material = flat(a.material);
  tree.append(node(t("material"), material.length, material.map(([k, v]) => ({ name: k, what: fmt(v), item: { kind: "material" } }))));
  tree.append(node(t("constraints"), constraints.length, constraints.map(([c, i]) => leaf(c, i))));
  const sources = a.source != null ? [{ name: "source", what: fmt(a.source), item: { kind: "source" } }] : [];
  tree.append(node(t("loads"), loads.length + sources.length, [...sources, ...loads.map(([c, i]) => leaf(c, i))]));
  const d = a.discretization || {};
  tree.append(node(t("discretization"), "", [{ name: `p${d.degree ?? "?"} · ${[].concat(d.subdivisions ?? "?").join(" × ")}`, what: a.problem, item: { kind: "discretization" } }]));
  tree.append(node(t("study"), "", [{ name: a.study || t("static"), what: a.problem, item: { kind: "discretization" } }]));
  const monitors = a.monitors || [];
  tree.append(node(t("monitors"), monitors.length, monitors.map((x, i) => ({
    name: x.name || x.type, what: state.solved && m.monitors && x.name in m.monitors ? fmt(m.monitors[x.name]) : x.type, item: { kind: "monitor", i } }))));
  const fields = state.solved && m.view ? Object.entries(m.view.fields) : [];
  tree.append(node(t("results"), state.solved ? fields.length : t("notrun"), fields.map(([name, f]) => ({
    name, what: f.components === 1 ? "" : `${f.components} components`, item: { kind: "results", field: name } }))));
}

function kv(pairs) {
  const d = el("div", "kv");
  for (const [k, v] of pairs) d.append(el("div", "k", k), el("div", "v", fmt(v)));
  return d;
}

// Editing: the values of an object of the workspace as inputs (a number stays a number, a text - an expression, a
// list written "0 0 0" - stays a text; a list is edited entry by entry). Keys of `fixed` are shown, not edited.
const canEdit = () => !!state.server && state.direct && !state.busy;
function changed(what) {
  state.dirty = true;
  state.solved = false;
  if (what) log(what);
  refresh();
}
function input(holder, key, label) {
  const old = holder[key], box = el("input", "edit");
  box.value = typeof old === "number" ? String(old) : old;
  box.spellcheck = false;
  box.setAttribute("aria-label", label);
  box.onchange = () => {
    const text = box.value.trim();
    let value = text;
    if (typeof old === "number") {
      value = Number(text);
      if (text === "" || !Number.isFinite(value)) { box.classList.add("bad"); box.title = t("edit.number"); return; }
    } else if (text === "") { box.classList.add("bad"); return; }
    if (value === old) return;
    holder[key] = value;
    changed(`${label} ${t("edit.set")} ${fmt(value)}`);
  };
  return box;
}
function fields(object, fixed = [], prefix = "") {
  if (!canEdit()) return kv(flat(object).filter(([k]) => !fixed.includes(k)));
  const d = el("div", "kv");
  const walk = (o, path) => {
    for (const [k, v] of Object.entries(o || {})) {
      const name = path + k;
      if (fixed.includes(name)) continue;
      if (v && typeof v === "object" && !Array.isArray(v)) { walk(v, name + "."); continue; }
      const editable = x => typeof x === "number" || typeof x === "string";
      if (Array.isArray(v) && v.length && v.every(editable)) {
        const row = el("div", "many");
        v.forEach((_, i) => row.append(input(v, i, `${prefix}${name}[${i + 1}]`)));
        d.append(el("div", "k", name), row);
      } else if (editable(v)) d.append(el("div", "k", name), input(o, k, prefix + name));
      else d.append(el("div", "k", name), el("div", "v", fmt(v)));
    }
  };
  walk(object, "");
  return d;
}
// The boundary groups a condition acts on: chosen by name.
function groups(condition, label) {
  const all = state.model.geometry?.boundaries || [];
  if (!canEdit() || !all.length || !Array.isArray(condition.boundaries)) return null;
  const d = el("div", "groups");
  for (const g of all) {
    const l = el("label", "check"), c = el("input");
    c.type = "checkbox";
    c.checked = condition.boundaries.includes(g.id);
    c.onchange = () => {
      const now = all.map(x => x.id).filter(id => (id === g.id ? c.checked : condition.boundaries.includes(id)));
      if (!now.length) { c.checked = true; d.title = t("edit.onegroup"); return; }
      condition.boundaries = now;
      changed(`${label}: ${t("boundary")} ${now.join(", ")}`);
    };
    l.append(c, el("span", "", ` ${g.id} · ${g.name}`));
    d.append(l);
  }
  return d;
}
function editNote(box) {
  if (!state.model?.view && !state.dirty) return;
  if (state.dirty) {
    const p = el("p", "hint changed", t("edit.changed") + " · ");
    const b = el("button", "linkish", t("edit.reset"));
    b.onclick = reset;
    p.append(b);
    box.append(p);
  } else box.append(el("p", "hint", canEdit() ? t("edit.hint") : t("edit.noserver")));
}
function reset() {
  if (!state.original) return;
  const m = JSON.parse(state.original);
  const keep = { tab: state.tab, selected: state.selected };
  load(m, m.live, true);
  log(t("edit.resetdone"));
  state.tab = keep.tab;
  document.querySelectorAll(".tab").forEach(b => b.classList.toggle("on", b.dataset.tab === keep.tab));
  state.selected = keep.selected;
  refresh();
}
function table(head, rows, numeric) {
  const tb = el("table", "values"), hr = tb.insertRow();
  head.forEach((h, i) => { const th = el("th", numeric.includes(i) ? "num" : "", h); hr.append(th); });
  for (const r of rows) { const tr = tb.insertRow(); r.forEach((c, i) => { const td = tr.insertCell(); td.textContent = typeof c === "number" ? fmt(c) : c; if (numeric.includes(i)) td.className = "num"; }); }
  return tb;
}

function renderProps() {
  const box = $("props"), m = state.model, s = state.selected;
  box.replaceChildren();
  if (!m) { box.append(el("p", "hint", t("p.select"))); return; }
  if (!m.workspace) { box.append(el("p", "hint", t("p.answer"))); return; }
  const w = m.workspace, a = (w.analyses || [])[0] || {};
  if (!s) { box.append(el("p", "hint", state.tab === "analysis" && !state.solved ? t("p.runfirst") : t("p.select"))); return; }
  if (s.kind === "feature") {
    const f = w.design.features[s.i];
    box.append(el("h3", "", f.name || f.id), el("p", "sub", f.type));
    if (f.inputs && Object.keys(f.inputs).length) box.append(el("h4", "", t("p.inputs")), kv(Object.entries(f.inputs).map(([k, v]) => [k, [].concat(v).join(", ")])));
    box.append(el("h4", "", t("p.parameters")), fields(f.parameters || {}, [], `${f.name || f.id}.`));
    editNote(box);
  } else if (s.kind === "geometry" || s.kind === "boundary") {
    const g = m.geometry || {};
    box.append(el("h3", "", t("geometry")), el("p", "sub", `${g.dimension}D`));
    const b = g.bounds || [];
    box.append(kv([[t("patches"), g.patches], [t("interfaces"), g.interfaces], ["x", `${fmt(b[0])} … ${fmt(b[1])}`], ["y", `${fmt(b[2])} … ${fmt(b[3])}`], ["z", `${fmt(b[4])} … ${fmt(b[5])}`]]));
    box.append(el("h4", "", t("boundaries")), table(["id", "name", t("sides")], (g.boundaries || []).map(x => [String(x.id), x.name, String(x.sides)]), []));
  } else if (s.kind === "material") {
    box.append(el("h3", "", t("material")), el("p", "sub", a.problem), fields(a.material, ["out_of_plane"], "material."));
    if (a.material?.out_of_plane) box.append(kv([["out_of_plane", a.material.out_of_plane]]));
    if (a.units) box.append(el("h4", "", "units"), kv([["units", a.units]]));
    editNote(box);
  } else if (s.kind === "bc") {
    const c = a.boundary_conditions[s.i];
    box.append(el("h3", "", c.type), el("p", "sub", `${t("boundary")} ${(c.boundaries || []).join(", ")}`));
    const g = groups(c, c.type);
    if (g) box.append(el("h4", "", t("boundaries")), g, el("h4", "", t("p.parameters")));
    box.append(fields(c, g ? ["type", "boundaries"] : ["type"], `${c.type}.`));
    editNote(box);
  } else if (s.kind === "source") {
    box.append(el("h3", "", "source"), el("p", "sub", a.problem), fields(a, Object.keys(a).filter(k => k !== "source")));
    editNote(box);
  } else if (s.kind === "discretization") {
    box.append(el("h3", "", t("discretization")), el("p", "sub", a.problem), fields(a.discretization, [], "discretization."),
      kv([["study", a.study || t("static")], ["dimension", a.dimension]]));
    editNote(box);
  } else if (s.kind === "monitor") {
    const x = a.monitors[s.i];
    box.append(el("h3", "", x.name || x.type), el("p", "sub", x.type), kv(flat(x).filter(([k]) => k !== "name")));
    if (state.solved && m.monitors && x.name in m.monitors) box.append(el("h4", "", t("p.value")), kv([[x.name, m.monitors[x.name]]]));
  } else if (s.kind === "results") {
    if (!state.solved) { box.append(el("p", "hint", t("p.runfirst"))); return; }
    box.append(el("h3", "", t("p.results")), el("p", "sub", `${a.name || w.name || ""} · ${t("p.lastrun")}`));
    const choice = m.view ? fieldChoices(m.view).find(c => c.key === state.field) : null;
    if (choice) {
      const r = m.view.fields[choice.name].range;
      box.append(kv([[t("p.field"), choice.label], [t("p.range"), `${fmt(r[0])} … ${fmt(r[1])}`]]));
    }
    box.append(el("h4", "", t("p.monitors")), table(["", t("p.value")], Object.entries(m.monitors || {}), [1]));
    const so = m.solution || {};
    box.append(el("h4", "", t("p.solution")), kv([[t("p.unknowns"), so.ndof], [t("p.elements"), so.elements], [t("p.solver"), so.backend ?? ""], [t("p.seconds"), so.seconds ?? ""]].filter(([, v]) => v !== undefined)));
    const head = el("h4", "", t("p.probes") + " ");
    const clear = el("button", "linkish", t("p.clear"));
    clear.onclick = () => { state.probes = []; renderProps(); };
    head.append(clear);
    box.append(head, table(["x", "y", "z", t("p.value")], state.probes.map(p => [p.x, p.y, p.z, p.value]), [0, 1, 2, 3]));
  }
}

function select(item) {
  state.selected = item;
  if (item?.kind === "results" && item.field && state.model?.view) {
    const first = fieldChoices(state.model.view).find(c => c.name === item.field);
    if (first) { state.field = first.key; $("field").value = first.key; buildScene(); }
  }
  renderTree();
  renderProps();
}

// ---------------------------------------------------------------- the model, the tabs, the run
function setTab(tab) {
  state.tab = tab;
  document.querySelectorAll(".tab").forEach(b => b.classList.toggle("on", b.dataset.tab === tab));
  state.selected = tab === "analysis" && state.solved ? { kind: "results" } : null;
  refresh();
}

function refresh() {
  const m = state.model, has = !!m?.view, showing = has && state.solved && state.tab === "analysis";
  $("empty").hidden = !!m?.view;
  $("run").disabled = !(has || state.dirty) || state.busy;
  $("run").classList.toggle("primary", state.dirty);
  $("open").classList.toggle("primary", !state.dirty);
  $("field").disabled = $("probe").disabled = !showing;
  $("scale").disabled = !showing || !m.view.fields.displacement;
  if (!showing) $("probe").checked = false;
  $("docname").textContent = m ? (m.title || m.workspace?.name || "") + (state.dirty ? " *" : "") : "";
  status();
  renderTree();
  renderProps();
  buildScene();
}

function status() {
  const m = state.model, so = m?.solution, ix = state.index;
  $("statusleft").textContent = !m ? t("status.none")
    : m.live ? `${t("status.live")}: ${state.server?.url || ""}`
    : `${t("status.demo")}${ix ? ` (${ix.dtatools_commit}, ${ix.generated})` : ""}`;
  $("statusright").textContent = so && state.solved ? `DOFs ${so.ndof} · ${t("log.elements")} ${so.elements} · ${so.backend || ""}` : "";
  $("badge").textContent = state.server ? `${t("badge.live")}: ${hostOf(state.server.url)}` : t("badge.demo");
  $("badge").classList.toggle("live", !!state.server);
}

function load(model, live = false, again = false) {
  model.live = live;
  state.model = model;
  state.dirty = false;
  if (!again) state.original = JSON.stringify(model);  // (what Reset goes back to)
  state.solved = false;
  state.probes = [];
  state.selected = null;
  const view = model.view;
  const select = $("field");
  select.replaceChildren();
  if (view) {
    const choices = fieldChoices(view);
    for (const c of choices) { const o = el("option", "", c.label); o.value = c.key; select.append(o); }
    const prefer = choices.find(c => c.key === "von_mises") || choices.find(c => c.key === "u") || choices.find(c => c.key === "displacement") || choices[0];
    state.field = prefer?.key || null;
    select.value = state.field;
    // (a deformation that shows: a tenth of the part's size for the largest displacement)
    const b = view.bounds, size = Math.hypot(b[1] - b[0], b[3] - b[2], b[5] - b[4]), most = view.fields.displacement?.range[1] || 0;
    state.scale = most > 0 ? parseFloat((0.1 * size / most).toPrecision(2)) : 0;
    $("scale").value = state.scale;
    const g = model.geometry || {};
    log(`${t("log.geometry")}: ${g.patches ?? "?"} ${t("log.patch")}, ${g.interfaces ?? 0} ${t("log.interface")}, ${(g.boundaries || []).length} ${t("log.group")}`);
  } else log(t("log.answer"));
  state.tab = "design";
  document.querySelectorAll(".tab").forEach(b => b.classList.toggle("on", b.dataset.tab === "design"));
  refresh();
  lookFrom();
}

// The changed model: checked and solved by the server as it is (no assistant, no model call).
async function solveChanged() {
  const before = state.model, keep = { selected: state.selected, field: state.field, scale: state.scale };
  state.busy = true;
  refresh();
  log(`${t("edit.solving")} ${hostOf(state.server.url)}`);
  try {
    const job = await finished((await api("/api/jobs", { workspace: before.workspace })).id, () => {});
    state.busy = false;
    if (job.status === "failed") { log(`${t("log.failed")}: ${job.error || ""}`); say(`${t("log.failed")}: ${job.error || ""}`, "bad"); refresh(); return; }
    const original = state.original;
    load({ ...job, request: before.request, reply: before.reply, title: before.title, id: before.id }, true, true);
    state.original = original;
    if (!job.view) return;
    if (fieldChoices(job.view).some(c => c.key === keep.field)) { state.field = keep.field; $("field").value = keep.field; }
    run();
    if (keep.selected && keep.selected.kind !== "results") { state.selected = keep.selected; renderTree(); renderProps(); }
  } catch (err) { state.busy = false; log(`${t("log.failed")}: ${err.message || err}`); say(String(err.message || err), "bad"); refresh(); }
}

function run() {
  if (state.dirty) { if (canEdit()) solveChanged(); return; }
  const m = state.model;
  if (!m?.view) return;
  const so = m.solution || {};
  state.solved = true;
  log(`${m.workspace?.analyses?.[0]?.name || "Analysis-1"} ${t("log.solved")}: ${so.ndof} ${t("log.dofs")}, ${so.elements} ${t("log.elements")}, ${so.nonzeros ?? "?"} ${t("log.nonzeros")}`
    + ` (${so.backend || ""}${so.seconds != null ? `, ${Number(so.seconds).toFixed(3)} s` : ""}${m.live ? "" : `; ${t("log.pre")} ${state.index?.dtatools_commit || ""}, ${state.index?.generated || ""}`})`);
  for (const [k, v] of Object.entries(m.monitors || {})) log(`  ${k} = ${fmt(v)}`);
  setTab("analysis");
}

async function openExample(id) {
  $("gallery").close();
  const e = state.index.examples.find(x => x.id === id);
  $("chat").replaceChildren();
  say(e.request, "user");
  log(`${t("log.opened")} ${id}`);
  try {
    const model = await (await fetch(`data/${id}.json`)).json();
    say((model.reply || "").replace(/\*\*/g, ""));
    say(t("log.recorded"), "note");
    load(model);
    $("chat").scrollTop = 0;  // (read from the request down)
  } catch (err) { say(String(err), "bad"); }
}

// ---------------------------------------------------------------- a DTATools server (optional)
function hostOf(url) { try { return new URL(url).host; } catch (e) { return url; } }
async function api(path, body) {
  const headers = { "content-type": "application/json" };
  if (state.server.token) headers.authorization = "Bearer " + state.server.token;
  const r = await fetch(state.server.url.replace(/\/+$/, "") + path, body ? { method: "POST", headers, body: JSON.stringify(body) } : { headers });
  const j = await r.json();
  if (!r.ok) throw new Error(j.error || r.statusText);
  return j;
}
async function finished(id, waiting) {
  for (;;) {
    const job = await api("/api/jobs/" + id);
    if (job.status === "done" || job.status === "failed") return job;
    waiting(job);
    await new Promise(r => setTimeout(r, state.dirty ? 300 : 1000));
  }
}
function askState() {
  const live = !!state.server, open = live && state.serverMode !== "examples";
  $("request").disabled = $("send").disabled = !open;
  $("request").placeholder = !live ? t("ask.demo") : open ? t("ask.live") : t("ask.examplesonly");
}
async function connect(quiet) {
  state.serverMode = null;
  state.direct = false;
  if (state.server) {
    try { const h = await api("/api/health"); state.serverMode = h.mode || "open"; state.direct = !!h.direct; if (!quiet) log(`${t("server.ok")}: ${state.server.url} (${state.serverMode})`); }
    catch (e) { if (!quiet) log(`${t("server.bad")}: ${state.server.url}`); state.serverMode = "down"; }
  }
  askState();
  refresh();
}
$("ask").addEventListener("submit", async e => {
  e.preventDefault();
  const request = $("request").value.trim();
  if (!request || !state.server) return;
  $("send").disabled = true;
  say(request, "user");
  const note = say(t("log.work"), "note");
  try {
    const body = { request };
    if ((state.model?.live || state.dirty) && state.model.workspace) body.workspace = state.model.workspace;  // (go on with the model made or changed here)
    const { id } = await api("/api/jobs", body);
    log(`${t("log.sent")} ${hostOf(state.server.url)}`);
    const job = await finished(id, j => { note.textContent = j.status === "queued" ? `${t("log.wait")} (${j.ahead || 0})` : t("log.work"); });
    note.remove();
    say(job.reply || "");
    if (job.status === "failed") { say(`${t("log.failed")}: ${job.error || ""}`, "bad"); log(`${t("log.failed")}: ${job.error || ""}`); }
    else { $("request").value = ""; job.title = job.workspace?.name; load(job, true); if (job.view) run(); }
  } catch (err) { note.remove(); say(String(err.message || err), "bad"); }
  askState();
});
$("request").addEventListener("keydown", e => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) $("ask").requestSubmit(); });

$("settings").onclick = () => {
  $("serverurl").value = state.server?.url || "";
  $("servertoken").value = state.server?.token || "";
  $("serverstate").textContent = location.protocol === "https:" ? t("server.https") : "";
  $("server").showModal();
};
$("server").addEventListener("close", () => {
  const how = $("server").returnValue;
  if (how === "save" && $("serverurl").value.trim()) state.server = { url: $("serverurl").value.trim(), token: $("servertoken").value };
  else if (how === "clear") state.server = null;
  else return;
  try { state.server ? localStorage.setItem("dta.server", JSON.stringify(state.server)) : localStorage.removeItem("dta.server"); } catch (e) { /* (no storage) */ }
  connect(false);
});

// ---------------------------------------------------------------- the controls
function gallery() {
  $("cards").replaceChildren(...(state.index?.examples || []).map(e => {
    const c = el("button", "card");
    c.append(el("b", "", e.title), el("small", "", e.model ? `${e.problem} · ${e.dimension}D` : "—"), el("span", "", e.request));
    c.onclick = () => openExample(e.id);
    return c;
  }));
  $("gallery").showModal();
}
$("open").onclick = $("open2").onclick = gallery;
$("run").onclick = run;
document.querySelectorAll(".tab").forEach(b => { b.onclick = () => setTab(b.dataset.tab); });
document.querySelectorAll(".otab").forEach(b => { b.onclick = () => {
  document.querySelectorAll(".otab").forEach(x => x.classList.toggle("on", x === b));
  $("out-assistant").hidden = b.dataset.out !== "assistant";
  $("out-log").hidden = b.dataset.out !== "log";
}; });
document.querySelector('.otab[data-out="assistant"]').click();
$("field").onchange = () => { state.field = $("field").value; state.probes = []; buildScene(); renderProps(); };
$("scale").onchange = () => { state.scale = Math.max(parseFloat($("scale").value) || 0, 0); buildScene(); };
$("edges").onchange = buildScene;
document.querySelectorAll("[data-view]").forEach(b => { b.onclick = () => {
  lookFrom({ fit: null, iso: [1.1, -1.4, 0.9], x: [1, 0, 0], y: [0, -1, 0], z: [0, 0, 1] }[b.dataset.view]);
}; });
$("shot").onclick = () => {
  renderer.render(scene, camera);
  canvas.toBlob(blob => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `dtatools-${state.model?.id || "view"}.png`;
    a.click();
  });
};

function applyLanguage() {
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach(e => { e.textContent = t(e.dataset.i18n); });
  document.querySelectorAll(".langs button").forEach(b => b.classList.toggle("on", b.dataset.lang === lang));
  if (state.model?.view) {  // (the field names of the list carry a translated word)
    const choices = fieldChoices(state.model.view);
    [...$("field").options].forEach((o, i) => { o.textContent = choices[i].label; });
  }
  askState();
  refresh();
}
document.querySelectorAll(".langs button").forEach(b => { b.onclick = () => {
  lang = b.dataset.lang;
  try { localStorage.setItem("lang", lang); } catch (e) { /* (no storage) */ }
  applyLanguage();
}; });

// ---------------------------------------------------------------- start
applyLanguage();
fetch("data/index.json").then(r => r.json()).then(index => {
  state.index = index;
  status();
  const wanted = new URLSearchParams(location.search).get("example");
  if (wanted && index.examples.some(e => e.id === wanted)) openExample(wanted).then(() => { if (new URLSearchParams(location.search).has("run")) run(); });
}).catch(err => say(String(err), "bad"));
connect(true);
