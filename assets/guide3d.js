// Hướng dẫn sử dụng: 6 cảnh 3D, người ngồi ghế đẩu rửa chén bên thau (Dùng chung mô hình product3d.js)
import { init } from './product3d.js';

export const STEPS = [
  { t: 'Lắp đặt', d: 'Sạc đầy pin; Kẹp thiết bị lên miệng thau nước xả.' },
  { t: 'Đầu ca', d: 'Đổ nước mới (Không quá vạch MAX); Bấm <b>Lấy mẫu nền</b>.' },
  { t: 'Rửa như bình thường', d: 'Đèn <b class="g">xanh</b> là nước còn sạch.' },
  { t: 'Khi đèn đổi màu', d: 'Đèn <b class="y">vàng</b>: Sắp tới ngưỡng; Đèn <b class="rd">đỏ</b> + còi: Thay nước rồi bấm <b>Lấy mẫu nền</b> lại.' },
  { t: 'Cuối ngày', d: 'Rút lồng đầu dò, lau sạch dầu mỡ bám.' },
  { t: 'Sạc pin', d: 'Khoảng 2–3 tuần một lần (Ước tính): Tháo thiết bị, lau khô, mở nắp cao su và sạc qua cổng USB-C.' }
];

export function guide(el, opt = {}) {
  let st = 0, t0 = performance.now(), api = null, ready = false;
  const D = opt.dur || 7000;
  const clamp = x => Math.max(0, Math.min(1, x)), ez = x => x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2, sg = (u, a, b) => ez(clamp((u - a) / (b - a)));
  let G, V, unit, person, P = {}, rings = [], pitcher, stream, cloth, scrub, charger, cable;

  api = init(el, { noZoom: true, onFrame: (t, dt) => frame(t, dt) });
  G = api.G; V = (x = 0, y = 0, z = 0) => new G.Vector3(x, y, z);
  const { scene, cam, ctr, mat, parts } = api;
  ctr.enabled = false; ctr.autoRotate = false;

  // ---- Gom thiết bị thành 1 khối để di chuyển
  const keep = new Set([parts.fl, parts.basin, parts.water, parts.surf, parts.bowl1, parts.bowl2]);
  unit = new G.Group(); scene.add(unit);
  [...scene.children].forEach(o => { if (o === unit || o.isLight || keep.has(o)) return; unit.attach(o); });
  parts.bowl1.visible = parts.bowl2.visible = false;

  // ---- Nền gạch bông
  const tc = document.createElement('canvas'); tc.width = tc.height = 256; const x = tc.getContext('2d');
  x.fillStyle = '#eadfc8'; x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
    const ox = i * 128, oy = j * 128; x.save(); x.translate(ox + 64, oy + 64); x.fillStyle = '#c99272';
    for (let k = 0; k < 4; k++) { x.rotate(Math.PI / 2); x.beginPath(); x.moveTo(0, -50); x.quadraticCurveTo(22, -22, 0, -4); x.quadraticCurveTo(-22, -22, 0, -50); x.fill(); }
    x.fillStyle = '#6f8f7a'; x.beginPath(); x.arc(0, 0, 8, 0, 7); x.fill(); x.restore();
    x.fillStyle = '#86a291'; [[0, 0], [128, 0], [0, 128], [128, 128]].forEach(([a, b]) => { x.beginPath(); x.arc(ox + a, oy + b, 20, 0, 7); x.fill(); });
    x.strokeStyle = 'rgba(90,70,50,.3)'; x.lineWidth = 2; x.strokeRect(ox + 1, oy + 1, 126, 126);
  }
  const map = new G.CanvasTexture(tc); map.wrapS = map.wrapT = G.RepeatWrapping; map.repeat.set(9, 9); map.colorSpace = G.SRGBColorSpace; map.anisotropy = 8;
  const floor = new G.Mesh(new G.CircleGeometry(260, 72), new G.MeshStandardMaterial({ map, roughness: .9 }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -.05; floor.position.x = 12; floor.receiveShadow = true; scene.add(floor);
  parts.fl.visible = false; scene.fog = new G.Fog(0x0b2622, 210, 420);

  // ---- Đạo cụ
  const M = o => new G.MeshPhysicalMaterial(o), add = (g, m, par = scene) => { const o = new G.Mesh(g, m); o.castShadow = o.receiveShadow = true; par.add(o); return o; };
  const white = M({ color: 0xf6f3ec, roughness: .3, clearcoat: .6, side: G.DoubleSide });
  for (let i = 0; i < 6; i++) { const b = add(parts.bowl1.geometry, white); b.position.set(-30, .2 + i * 1.25, 30); }
  for (let i = 0; i < 4; i++) { const b = add(parts.bowl1.geometry, white); b.position.set(-16, .2 + i * 1.25, 42); }
  scrub = add(parts.bowl1.geometry, white); scrub.scale.setScalar(.9);
  const blueP = M({ color: 0x2f6fb8, roughness: .45, clearcoat: .3 });
  const stool = new G.Group(); scene.add(stool);
  add(new G.BoxGeometry(26, 3, 26), blueP, stool).position.y = 22.5;
  [[-11, -11], [11, -11], [-11, 11], [11, 11]].forEach(([a, b]) => { const l = add(new G.CylinderGeometry(1.4, 2, 21, 10), blueP, stool); l.position.set(a, 10.5, b); });
  // bình đổ nước
  pitcher = new G.Group(); scene.add(pitcher);
  add(new G.CylinderGeometry(4.6, 5.2, 15, 28, 1, true), M({ color: 0x7fd1c8, roughness: .35, transparent: true, opacity: .85, side: G.DoubleSide }), pitcher);
  add(new G.CircleGeometry(5.2, 28), M({ color: 0x7fd1c8, roughness: .35 }), pitcher).rotation.x = Math.PI / 2;
  pitcher.children[1].position.y = -7.5;
  stream = add(new G.CylinderGeometry(.55, .9, 1, 12), M({ color: 0xbfe6f0, roughness: .05, transparent: true, opacity: .55, depthWrite: false })); stream.castShadow = false;
  cloth = add(new G.BoxGeometry(7, 1.4, 6), M({ color: 0xf2cf6a, roughness: 1 }));
  // còi: vòng âm thanh
  for (let i = 0; i < 3; i++) { const r = add(new G.TorusGeometry(2.2, .16, 8, 40), new G.MeshBasicMaterial({ color: 0xff6a5a, transparent: true, opacity: 0 })); r.rotation.y = Math.PI / 2; r.castShadow = false; rings.push(r); }
  // sạc
  charger = add(new G.BoxGeometry(5, 3.4, 6), M({ color: 0xf3f2ee, roughness: .3, clearcoat: .6 }));
  charger.position.set(74, 1.7, 52);
  const OFF6 = V(18, -2, 32);
  const port = V(33.6, 21.6, 3.6).add(OFF6);
  cable = add(new G.TubeGeometry(new G.CatmullRomCurve3([port, port.clone().add(V(0, -6, 0)), V(port.x + 6, 2, port.z + 6), V(72, .8, 50), V(74, 1.7, 52)]), 60, .32, 8), M({ color: 0xeeeeea, roughness: .5 }));

  // ---- Người (Dáng đất sét, nón lá)
  const skin = M({ color: 0xe2bf9f, roughness: .55, sheen: .4 }), shirt = M({ color: 0x8faa94, roughness: .8 }), pants = M({ color: 0x3c4656, roughness: .85 }), dark = M({ color: 0x2a2522, roughness: .7 });
  const straw = M({ color: 0xe6d29c, roughness: .75, side: G.DoubleSide });
  person = new G.Group(); scene.add(person);
  const cyl = (r1, r2, m) => add(new G.CylinderGeometry(r1, r2, 1, 20), m, person), sph = (r, m) => add(new G.SphereGeometry(r, 24, 16), m, person);
  P = { torso: cyl(10.5, 9.4, shirt), pelvis: sph(10, pants), neck: cyl(3.2, 3.4, skin), head: sph(7.6, skin), hair: sph(7.9, dark),
    hat: add(new G.ConeGeometry(15, 7.5, 40, 1, true), straw, person),
    sh: [sph(4.6, shirt), sph(4.6, shirt)], ua: [cyl(3.4, 3.2, shirt), cyl(3.4, 3.2, shirt)], el: [sph(3.1, skin), sph(3.1, skin)], fa: [cyl(2.9, 2.4, skin), cyl(2.9, 2.4, skin)], hd: [sph(2.9, skin), sph(2.9, skin)],
    th: [cyl(5.4, 4.6, pants), cyl(5.4, 4.6, pants)], kn: [sph(4.6, pants), sph(4.6, pants)], sn: [cyl(4.2, 3.2, pants), cyl(4.2, 3.2, pants)], ft: [add(new G.BoxGeometry(4.6, 2.4, 10), dark, person), add(new G.BoxGeometry(4.6, 2.4, 10), dark, person)] };
  P.pelvis.scale.set(1.05, .75, 1);
  const Y = V(0, 1, 0), P0 = V(46, 0, -34), F = V(8, 0, -4).sub(P0).setY(0).normalize(), R = V(-F.z, 0, F.x);
  stool.position.copy(P0); stool.rotation.y = Math.atan2(F.x, F.z);
  const segm = (m, a, b) => { const d = b.clone().sub(a), L = d.length(); m.position.copy(a).add(b).multiplyScalar(.5); m.scale.set(1, L, 1); m.quaternion.setFromUnitVectors(Y, d.normalize()); };
  const ik = (S, T, a, b, pole) => { let d = T.clone().sub(S), L = d.length(); if (L > a + b - .05) { L = a + b - .05; d.setLength(L); } const u = d.clone().normalize(), xx = (a * a - b * b + L * L) / (2 * L), h = Math.sqrt(Math.max(a * a - xx * xx, 0)), w = pole.clone().sub(u.clone().multiplyScalar(pole.dot(u))).normalize(); return [S.clone().add(u.clone().multiplyScalar(xx)).add(w.multiplyScalar(h)), S.clone().add(d)]; };
  function pose(lean, hands) {
    const pel = P0.clone().add(V(0, 33, 0)), neck = pel.clone().add(F.clone().multiplyScalar(24 * lean)).add(V(0, 40 - 9 * lean, 0));
    P.pelvis.position.copy(pel); P.pelvis.rotation.y = stool.rotation.y; segm(P.torso, pel, neck);
    const hb = neck.clone().add(V(0, 4, 0)), head = neck.clone().add(V(0, 9.5, 0)).add(F.clone().multiplyScalar(3 + 3 * lean));
    segm(P.neck, neck.clone().add(V(0, -2, 0)), head); P.head.position.copy(head); P.hair.position.copy(head).add(F.clone().multiplyScalar(-1)).add(V(0, .6, 0));
    P.hat.position.copy(head).add(V(0, 5.2, 0)); P.hat.rotation.set(0, 0, 0); P.hat.rotateOnWorldAxis(R, -.22 * lean);
    [-1, 1].forEach((s, i) => {
      const S = neck.clone().add(R.clone().multiplyScalar(12 * s)).add(V(0, -4, 0)); P.sh[i].position.copy(S);
      const pole = R.clone().multiplyScalar(s).add(V(0, -.6, 0)).add(F.clone().multiplyScalar(-.4));
      const [E, H] = ik(S, hands[i], 26, 25, pole); segm(P.ua[i], S, E); P.el[i].position.copy(E); segm(P.fa[i], E, H); P.hd[i].position.copy(H);
      const hip = pel.clone().add(R.clone().multiplyScalar(7.5 * s)).add(V(0, -2, 0)), ank = P0.clone().add(F.clone().multiplyScalar(30)).add(R.clone().multiplyScalar(10 * s)).add(V(0, 5, 0));
      const [K, A] = ik(hip, ank, 30, 32, V(0, 1, 0).add(F)); segm(P.th[i], hip, K); P.kn[i].position.copy(K); segm(P.sn[i], K, A);
      P.ft[i].position.copy(A).add(F.clone().multiplyScalar(3.5)).add(V(0, -3.6, 0)); P.ft[i].rotation.y = stool.rotation.y;
    });
  }
  const knee = s => P0.clone().add(F.clone().multiplyScalar(22)).add(R.clone().multiplyScalar(9 * s)).add(V(0, 44, 0));

  // ---- Camera theo từng bước
  const CAM = [[[50, 85, 165], [20, 30, -10]], [[60, 60, 125], [22, 24, -4]], [[15, 90, 165], [16, 30, -12]], [[90, 31, 42], [34, 27, 1]], [[45, 85, 160], [22, 34, -10]], [[96, 42, 106], [50, 17, 30]]];
  const cp = V(...CAM[0][0]), ct = V(...CAM[0][1]); cam.position.copy(cp); ctr.target.copy(ct);

  function frame(t) {
    if (!ready) return;
    const u = clamp((performance.now() - t0) / D), off = V(), wl = { h: 14, lv: 0, leds: true };
    let lean = .55, hands = [knee(-1), knee(1)], pv = false, cv = false, sv = false, ring = 0;
    stream.visible = false; cloth.visible = false; scrub.visible = false; charger.visible = cable.visible = st === 5;
    if (st === 0) { // Kẹp lên thau
      const k = sg(u, .12, .7); off.set(10 * (1 - k), 26 * (1 - k), -8 * (1 - k)); wl.h = 0; wl.leds = false; lean = .7;
      if (u < .82) hands = [V(32.4, 23.6, -5.6).add(off), V(35, 28.6, -5.6).add(off)];
    } else if (st === 1) { // Đổ nước, bấm lấy mẫu nền
      const k = sg(u, .05, .55); wl.h = 14 * k; wl.leds = u > .78; lean = .75; pv = u < .62;
      if (pv) { const tilt = sg(u, 0, .12) * (u < .55 ? 1 : 1 - sg(u, .55, .62)); pitcher.position.set(6, 34, -12); pitcher.rotation.set(0, 0, 0); pitcher.rotateOnWorldAxis(R, 1.7 * tilt); pitcher.rotateOnWorldAxis(V(0, 1, 0), 0);
        hands = [pitcher.position.clone().add(V(4, -4, -4)), pitcher.position.clone().add(V(5, 5, 2))];
        if (u > .08 && u < .55) { stream.visible = true; segm(stream, pitcher.position.clone().add(V(-2, -2, 3)), V(4, Math.max(wl.h, .5), -6)); } }
      else if (u < .9) { const p = sg(u, .64, .74) - sg(u, .78, .86); hands = [knee(-1), V(33.6, 27.8, 8.2 - 1.6 * p)]; }
    } else if (st === 2) { // Rửa chén, đèn xanh
      wl.lv = 9 * u; lean = .95; sv = true; const a = t * 2.2, c = V(12 + 4 * Math.cos(a), 13.5 + 1.2 * Math.sin(a * 2), -10 + 4 * Math.sin(a));
      scrub.position.copy(c); scrub.rotation.set(.6 + .2 * Math.sin(a), a * .3, .3); hands = [c.clone().add(R.clone().multiplyScalar(-6)).add(V(0, 2, 0)), c.clone().add(R.clone().multiplyScalar(6)).add(V(0, 3, 0))];
    } else if (st === 3) { // Vàng, đỏ, thay nước
      wl.lv = 9 + 31 * sg(u, .02, .55); ring = u > .4 && u < .72 ? 1 : 0;
      if (u > .72) { const d = sg(u, .72, .84), f = sg(u, .86, .97); wl.h = 14 * (1 - d) + 14 * f; wl.lv = u > .84 ? 0 : wl.lv; }
      if (u > .9) { const p = sg(u, .9, .95) - sg(u, .95, 1); hands = [knee(-1), V(33.6, 27.8, 8.2 - 1.6 * p)]; }
    } else if (st === 4) { // Rút lồng, lau
      const k = sg(u, .05, .35); off.set(4 * k, 20 * k, -7 * k); wl.lv = 12; cv = u > .32; lean = .6;
      const yy = 26 + 6 * Math.sin(t * 5);
      hands = [V(35, 24, -5.6).add(off), cv ? V(23.7 + 4, yy, -7 - 3.6) : V(26, 22, -3.6).add(off)];
      if (cv) { cloth.visible = true; cloth.position.copy(hands[1]).add(V(-2, 0, 1)); cloth.rotation.set(0, stool.rotation.y, .2 * Math.sin(t * 5)); }
    } else { // Sạc
      off.copy(OFF6); wl.lv = 0;
    }
    unit.position.copy(off);
    api.setLevel(wl.lv);
    const pulse = st === 5 ? .5 + .5 * Math.sin(t * 2) : 1;
    parts.leds.forEach((l, i) => { if (!wl.leds) l.on = false; if (st === 5) l.on = i === 2 && pulse > .5; });
    parts.water.visible = parts.surf.visible = wl.h > .3; parts.water.scale.y = Math.max(wl.h, .3) / 14; parts.surf.position.y = Math.max(wl.h, .3) + .02;
    pitcher.visible = pv;
    rings.forEach((r, i) => { const ph = (t * 1.6 + i / 3) % 1; r.position.set(38 + 3 * ph, 27.5, 0).add(off); r.scale.setScalar(1 + 3 * ph); r.material.opacity = ring * (1 - ph) * .9; });
    pose(lean, hands);
    const [p1, t1] = CAM[st]; cp.lerp(V(...p1), .035); ct.lerp(V(...t1), .035); cam.position.copy(cp); ctr.target.copy(ct);
    if (opt.onTick) opt.onTick(st, u, wl.lv);
  }
  ready = true; window.__guide = { api, CAM };
  return {
    go(i) { st = (i + STEPS.length) % STEPS.length; t0 = performance.now(); if (opt.onStep) opt.onStep(st); },
    get step() { return st; }, get u() { return clamp((performance.now() - t0) / D); },
    hold(ms) { t0 += ms; }
  };
}
