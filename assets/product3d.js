// Mô hình 3D: Cảm biến giám sát nước xả chén dĩa (Đơn vị: cm)
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export const PARTS = [
  { n: 1, tom: 'Chứa toàn bộ mạch điện; Kẹp ngoài thau.', ten: 'Hộp điều khiển IP65', p: [33.6, 30.6, 0], vt: 'Kẹp ngoài thành thau, cao hơn miệng thau; Nắp trong suốt quay về phía người rửa.',
    cn: 'Chứa toàn bộ phần điện tử không chống nước: ESP32, mạch tín hiệu TDS, mạch tín hiệu độ đục, đèn, còi.',
    nc: 'Hộp ABS chuẩn IP65 (Kín bụi, chịu tia nước); Đèn nằm trong hộp, nhìn qua nắp nên không phải khoan lỗ cho đèn.' },
  { n: 2, tom: 'Xanh: Sạch; Vàng: Sắp tới ngưỡng; Đỏ: Thay nước.', ten: '3 đèn LED xanh, vàng, đỏ', p: [36.6, 27, 3.4], vt: 'Trong hộp, sát nắp trong suốt.',
    cn: 'Xanh: Nước còn sạch; Vàng: Sắp tới ngưỡng; Đỏ: Phải thay nước.', nc: 'Không lộ ra ngoài, không cần lỗ khoan.' },
  { n: 3, tom: 'Kêu khi đèn đỏ.', ten: 'Còi 5 V', p: [36.6, 24.2, 3.4], vt: 'Trong hộp.', cn: 'Kêu khi đèn đỏ để người rửa biết dù không nhìn đèn.',
    nc: 'Đặt trong hộp kín; Tín hiệu chính vẫn là đèn, còi là tín hiệu phụ.' },
  { n: 4, tom: 'Lấy mẫu nền; Tắt còi.', ten: '2 nút nhấn PBS-33B (IP55)', p: [33.6, 26.6, 5.9], vt: 'Mặt bên hộp, không đặt mặt trên để nước không đọng.',
    cn: 'Nút "Lấy mẫu nền": Bấm khi vừa thay nước mới; Nút "Tắt còi".', nc: 'Nút chống nước IP55, có gioăng siết vào vách hộp.' },
  { n: 5, tom: 'Đưa 3 dây cảm biến vào hộp.', ten: '3 ốc siết cáp PG7 (IP68)', p: [33.6, 21.4, -3.6], vt: 'Mặt đáy hộp, quay xuống dưới.',
    cn: 'Đưa 3 dây cảm biến vào hộp.', nc: 'Ốc chuẩn IP68 ôm chặt dây; Quay xuống nên nước không đọng ở miệng ốc.' },
  { n: 6, tom: 'Dây võng xuống cho nước nhỏ ra ngoài.', ten: 'Vòng nhỏ giọt', p: [32.6, 19.6, 1.2], vt: 'Đoạn dây võng xuống ngay dưới ốc PG7.',
    cn: 'Nước chảy theo dây sẽ nhỏ xuống ở điểm thấp nhất, không chảy ngược vào hộp.', nc: 'Cách đi dây phổ biến trong lắp điện ngoài trời.' },
  { n: 7, tom: 'Giữ hộp ngoài thau, lồng trong thau.', ten: 'Kẹp chữ C inox', p: [28.8, 21.8, 0], vt: 'Kẹp lên miệng thau, siết bằng vít.',
    cn: 'Giữ hộp bên ngoài thau và giữ lồng đầu dò bên trong thau; Tháo lắp không cần dụng cụ.', nc: 'Inox không gỉ.' },
  { n: 8, tom: 'Che chắn đầu dò, giữ đúng độ sâu.', ten: 'Lồng ống nhựa có lỗ', p: [23.7, 5.2, 3.3], vt: 'Bên trong thau, cách đáy ≈ 3 cm, cách thành thau.',
    cn: 'Chén va vào không trúng đầu dò; Giữ đầu dò cố định độ sâu; Nước qua lỗ nên đo đúng nước trong thau; Thân ống che bớt ánh sáng ngoài cho cảm biến độ đục; Cách đáy để vụn thức ăn lắng không phủ đầu dò.', nc: 'Ống nhựa, không có linh kiện điện.' },
  { n: 9, tom: 'Mực nước tối đa khi đổ nước.', ten: 'Vạch mực nước tối đa', p: [23.7, 15, 3.3], vt: 'Vạch đỏ trên lồng.', cn: 'Đổ nước không quá vạch này.',
    nc: 'Phần trên (Không chống nước) của cảm biến độ đục luôn cao hơn vạch.' },
  { n: 10, tom: 'Đo dầu mỡ, vụn thức ăn lơ lửng.', ten: 'Cảm biến độ đục SEN0189', p: [25.2, 11.4, -1.6], vt: 'Trong lồng; Khe đo ngập 1,5–3,5 cm dưới mặt nước.',
    cn: 'Chiếu ánh sáng hồng ngoại qua khe; Nước có dầu mỡ, vụn thức ăn thì đục, ánh sáng tới đầu thu yếu đi.', nc: 'Phần dưới chịu nước; Phần trên không chống nước nên đặt cao hơn vạch MAX và bịt thêm keo AB + ống co nhiệt.' },
  { n: 11, tom: 'Bịt kín đỉnh cảm biến độ đục.', ten: 'Mối bịt keo AB + ống co nhiệt', p: [24.6, 18.9, 0], vt: 'Đỉnh cảm biến độ đục, chỗ dây đi ra.',
    cn: 'Lớp bảo vệ thứ hai, phòng nước bắn hoặc mực nước dâng.', nc: 'Hai lớp: Đặt cao hơn mặt nước + bịt kín.' },
  { n: 12, tom: 'Đo chất tẩy hòa tan (ppm).', ten: 'Cảm biến TDS SEN0244', p: [21.6, 6.4, 1.6], vt: 'Trong lồng, ngập hẳn trong nước.',
    cn: 'Đo tổng chất rắn hòa tan (ppm): Nước rửa chén tan vào nước xả làm số ppm tăng. Đã kiểm chứng nguyên lý bằng bút TDS (TN-A, B, C).', nc: 'Đầu dò chống nước theo hãng; Dùng cho nước ≤ 55 °C.' },
  { n: 13, tom: 'Đo nhiệt để quy TDS về 25 °C.', ten: 'Cảm biến nhiệt DS18B20', p: [21.6, 7.4, -2.0], vt: 'Trong lồng, cạnh đầu dò TDS.',
    cn: 'Đo nhiệt độ nước để quy số TDS về 25 °C, vì nước nóng làm số TDS cao giả.', nc: 'Vỏ inox chống nước.' },
  { n: 14, tom: 'Đọc cảm biến, so mẫu nền, bật đèn, gửi chỉ số.', ten: 'ESP32 + mạch tín hiệu', p: [32.4, 25.6, -1.6], vt: 'Trong hộp, trên tấm mạch hàn.',
    cn: 'Đọc 3 cảm biến, lọc nhiễu (Trung vị nhiều lần đo), so với mẫu nền, bật đèn và còi; Gửi chỉ số lên mạng qua WiFi để khách quét QR.', nc: 'Nằm trong hộp IP65.' },
  { n: 15, tom: 'Hút hơi ẩm trong hộp.', ten: 'Gói hút ẩm', p: [32.2, 23.9, -3.4], vt: 'Đáy hộp.', cn: 'Hút hơi ẩm bốc lên từ thau nước.', nc: 'Thay khi gói đổi màu.' },
  { n: 16, tom: 'Chạy pin; Ước tính 2–3 tuần sạc một lần.', ten: 'Pin 18650 + mạch sạc, tăng áp 5 V', p: [33.6, 24.4, -1], vt: 'Trong hộp, nằm ở đáy.',
    cn: 'Cấp điện không cần dây cắm; Thiết bị ngủ giữa các lần đo (Đo mỗi phút, gửi chỉ số mỗi 10 phút), chỉ cấp điện cho cảm biến độ đục lúc đo, nên ước tính 2–3 tuần mới phải sạc (Ước tính theo thông số hãng, chưa đo).', nc: 'Pin nằm trong hộp IP65; Không có dây điện vắt qua khu nước.' },
  { n: 17, tom: 'Sạc bằng củ sạc điện thoại.', ten: 'Cổng sạc USB-C có nắp cao su', p: [33.6, 21.5, 3.6], vt: 'Mặt đáy hộp, quay xuống.',
    cn: 'Sạc pin bằng củ sạc điện thoại; Tháo thiết bị khỏi thau, lau khô rồi mới sạc.', nc: 'Nắp cao su đậy kín khi không sạc; Cổng quay xuống nên nước không đọng.' }
];

export const NGUONG = { vang: 21.5, do: 30.7 }; // ppm cao hơn mẫu nền

export function init(el, opt = {}) {
  const shot = opt.shot;
  const W = () => el.clientWidth, H = () => el.clientHeight;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: !!shot });
  renderer.setPixelRatio(Math.min(devicePixelRatio, shot ? 2 : 2));
  renderer.setSize(W(), H());
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  el.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  const cam = new THREE.PerspectiveCamera(32, W() / H(), 0.5, 600);
  cam.position.set(80, 46, 64);
  const ctr = new OrbitControls(cam, renderer.domElement);
  ctr.target.set(22, 13, 0); ctr.enableDamping = true; ctr.autoRotate = !!opt.autoRotate; ctr.autoRotateSpeed = 0.9; if (opt.noZoom) ctr.enableZoom = false; ctr.minDistance = 12; ctr.maxDistance = 190; ctr.maxPolarAngle = Math.PI * 0.49;

  scene.add(new THREE.HemisphereLight(0xdfe8ff, 0x1a1f2e, 0.7));
  const sun = new THREE.DirectionalLight(0xffffff, 1.6); sun.position.set(40, 90, 50); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -70, right: 70, top: 70, bottom: -70 }); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.04;
  scene.add(sun);
  const rim = new THREE.DirectionalLight(0x6f8fff, 0.8); rim.position.set(-60, 30, -40); scene.add(rim);

  const M = (o) => new THREE.MeshPhysicalMaterial(o);
  const mat = {
    basin: M({ color: 0xcdd6e4, roughness: .5, transparent: true, opacity: .42, side: THREE.DoubleSide, depthWrite: false }),
    water: M({ color: 0x8fd0e0, roughness: .08, transparent: true, opacity: .16, side: THREE.DoubleSide, depthWrite: false }),
    surf: M({ color: 0x9fd3e0, roughness: .05, transparent: true, opacity: .3, depthWrite: false, clearcoat: 1 }),
    inox: M({ color: 0xcfd3d9, metalness: 1, roughness: .26 }),
    abs: M({ color: 0x2b2e34, roughness: .38, clearcoat: .8, clearcoatRoughness: .25 }),
    lid: M({ color: 0x1c1e22, roughness: .22, transparent: true, opacity: .93, clearcoat: 1, clearcoatRoughness: .1 }),
    board: M({ color: 0x2f6a49, roughness: .7 }), esp: M({ color: 0x15171c, roughness: .5 }),
    blue: M({ color: 0x2154b8, roughness: .5 }), shield: M({ color: 0xbfc4cc, metalness: 1, roughness: .35 }),
    pvc: M({ color: 0xeef1f4, roughness: .4, transparent: true, opacity: .34, side: THREE.DoubleSide, depthWrite: false }),
    rubber: M({ color: 0x14161a, roughness: .8 }), cable: M({ color: 0x24272d, roughness: .6 }),
    gland: M({ color: 0x3b414b, roughness: .5 }), red: M({ color: 0xd2312b, roughness: .35, clearcoat: .6 }),
    clear: M({ color: 0xe9f4ff, roughness: .05, transparent: true, opacity: .55, clearcoat: 1 }),
    epoxy: M({ color: 0xd9a92c, roughness: .1, transparent: true, opacity: .8, clearcoat: 1 }),
    pin: M({ color: 0xd9dde3, metalness: 1, roughness: .2 }), white: M({ color: 0xf3f2ee, roughness: .35, clearcoat: .5 }),
    floor: new THREE.ShadowMaterial({ opacity: .22 })
  };
  const G = THREE;
  let TAG = 'basin';
  const add = (geo, m, x = 0, y = 0, z = 0, par = scene) => { const o = new G.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; o.userData.k = TAG; par.add(o); return o; };
  const box = (x0, x1, y0, y1, z0, z1, m, par) => add(new G.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), m, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, par);
  const cyl = (r, y0, y1, m, x, z, par, seg = 32, open = false) => add(new G.CylinderGeometry(r, r, y1 - y0, seg, 1, open), m, x, (y0 + y1) / 2, z, par);

  // Sàn nhận bóng
  TAG = 'floor'; const fl = add(new G.PlaneGeometry(400, 400), mat.floor, 0, -0.08, 0); fl.rotation.x = -Math.PI / 2; fl.castShadow = false;

  // Thau
  TAG = 'basin';
  const prof = [[0, 0], [22, 0], [22.6, .4], [28, 19.6], [28.9, 20.3], [29.1, 20.8], [28.4, 21]].map(([r, y]) => new G.Vector2(r, y));
  const basin = add(new G.LatheGeometry(prof, 96), mat.basin); basin.castShadow = basin.receiveShadow = false;
  const wprof = [[0, .35], [22.1, .35], [26.2, 14], [0, 14]].map(([r, y]) => new G.Vector2(r, y));
  const water = add(new G.LatheGeometry(wprof, 96), mat.water); water.castShadow = water.receiveShadow = false;
  const surf = add(new G.CircleGeometry(26.15, 96), mat.surf, 0, 14.02, 0); surf.rotation.x = -Math.PI / 2; surf.castShadow = surf.receiveShadow = false;
  // Chén trong thau
  const bowlP = []; for (let i = 0; i <= 16; i++) { const t = i / 16; bowlP.push(new G.Vector2(1.6 + 5.6 * Math.sin(t * Math.PI / 2), 3.4 * (1 - Math.cos(t * Math.PI / 2)))); }
  const bowl1 = add(new G.LatheGeometry(bowlP, 48), mat.white, -9, 1.2, 7); bowl1.material = bowl1.material.clone(); bowl1.material.side = G.DoubleSide; bowl1.rotation.z = .35;
  const bowl2 = bowl1.clone(); bowl2.position.set(-1, 1.6, -11); bowl2.rotation.set(.25, 0, -.15); scene.add(bowl2);

  // Kẹp chữ C inox
  TAG = 'clamp'; const clamp = new G.Group(); scene.add(clamp);
  box(26.55, 30.9, 20.95, 21.35, -1.6, 1.6, mat.inox, clamp);
  box(26.55, 26.9, 15.5, 21.35, -1.6, 1.6, mat.inox, clamp);
  box(30.55, 30.9, 17, 25.2, -1.6, 1.6, mat.inox, clamp);
  const screw = add(new G.CylinderGeometry(.25, .25, 3.4, 16), mat.inox, 29.2, 18.2, 0, clamp); screw.rotation.z = Math.PI / 2;
  const knob = add(new G.CylinderGeometry(.9, .9, .5, 24), mat.inox, 31.2, 18.2, 0, clamp); knob.rotation.z = Math.PI / 2;
  // Lồng ống nhựa giữ đầu dò
  const TX = 23.7, TZ = 0; TAG = 'cage';
  const strap = add(new G.TorusGeometry(3.15, .18, 10, 48), mat.inox, TX, 19, TZ, clamp); strap.rotation.x = Math.PI / 2;
  box(26.6, 26.9, 18.6, 19.4, -.4, .4, mat.inox, clamp);
  const tube = cyl(3, 3, 21, mat.pvc, TX, TZ, scene, 48, true); tube.castShadow = false;
  cyl(3.2, 21, 21.6, mat.abs, TX, TZ);
  const holes = new G.InstancedMesh(new G.CylinderGeometry(.32, .32, .1, 12), mat.rubber, 48); let k = 0;
  for (const y of [4.5, 6.5, 8.5, 10.5, 12.5, 13.6]) for (let a = 0; a < 8; a++) {
    const th = a / 8 * Math.PI * 2 + (y % 2) * .2, m4 = new G.Matrix4(), q = new G.Quaternion().setFromUnitVectors(new G.Vector3(0, 1, 0), new G.Vector3(Math.cos(th), 0, Math.sin(th)));
    m4.compose(new G.Vector3(TX + 3.02 * Math.cos(th), y, TZ + 3.02 * Math.sin(th)), q, new G.Vector3(1, 1, 1)); holes.setMatrixAt(k++, m4);
  }
  holes.userData.k = 'cage'; scene.add(holes);
  const maxLine = add(new G.TorusGeometry(3.04, .09, 8, 64), new G.MeshBasicMaterial({ color: 0xff4d4d }), TX, 15, TZ); maxLine.rotation.x = Math.PI / 2;

  // Đầu dò
  const probes = new G.Group(); scene.add(probes);
  TAG = 'turb'; const tb = new G.Group(); probes.add(tb); tb.position.set(TX + .9, 0, TZ - .6);
  cyl(1.5, 16.6, 18.2, mat.rubber, 0, 0, tb);
  cyl(1.56, 18.2, 18.7, mat.epoxy, 0, 0, tb);
  cyl(.5, 18.7, 20.2, mat.rubber, 0, 0, tb);
  cyl(1.5, 12.6, 16.6, mat.clear, 0, 0, tb);
  box(-1.3, 1.3, 10.4, 12.6, -1.35, -.3, mat.clear, tb); box(-1.3, 1.3, 10.4, 12.6, .3, 1.35, mat.clear, tb);
  box(-.25, .25, 11.2, 11.7, -.45, -.3, mat.red, tb); box(-.25, .25, 11.2, 11.7, .3, .45, mat.rubber, tb);
  const beam = add(new G.CylinderGeometry(.08, .08, .6, 8), new G.MeshBasicMaterial({ color: 0xff6262, transparent: true, opacity: .8 }), 0, 11.45, 0, tb); beam.rotation.x = Math.PI / 2;
  TAG = 'tds'; const tds = new G.Group(); probes.add(tds); tds.position.set(TX - 1.6, 0, TZ + 1.0);
  cyl(.65, 7, 13.2, mat.rubber, 0, 0, tds); cyl(.1, 5.9, 7, mat.pin, -.3, 0, tds); cyl(.1, 5.9, 7, mat.pin, .3, 0, tds);
  TAG = 'ds'; const ds = new G.Group(); probes.add(ds); ds.position.set(TX - 1.3, 0, TZ - 1.5);
  cyl(.3, 6, 11.2, mat.inox, 0, 0, ds); cyl(.33, 11.2, 12, mat.rubber, 0, 0, ds);

  // Hộp điều khiển
  TAG = 'box'; const dev = new G.Group(); scene.add(dev);
  box(31, 31.3, 23, 29.8, -5, 5, mat.abs, dev); box(31, 36, 29.5, 29.8, -5, 5, mat.abs, dev); box(31, 36, 23, 23.3, -5, 5, mat.abs, dev);
  box(31, 36, 23, 29.8, -5, -4.7, mat.abs, dev); box(31, 36, 23, 29.8, 4.7, 5, mat.abs, dev);
  const lid = box(36, 36.3, 23, 29.8, -5, 5, mat.lid, dev); lid.castShadow = false;
  const edge = new G.LineSegments(new G.EdgesGeometry(lid.geometry), new G.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: .25 })); edge.userData.k = 'box'; lid.add(edge);
  [[24, -4.4], [24, 4.4], [28.8, -4.4], [28.8, 4.4]].forEach(([y, z]) => { const sc = add(new G.CylinderGeometry(.28, .28, .2, 12), mat.inox, .2, y - 26.4, z, lid); sc.rotation.z = Math.PI / 2; });
  TAG = 'inside'; const inside = new G.Group(); dev.add(inside);
  box(31.35, 31.5, 23.6, 29.2, -4.4, 4.4, mat.board, inside);
  box(31.5, 31.7, 23.9, 27.3, -4.2, .9, mat.esp, inside); box(31.7, 32.0, 24.6, 26.6, -3.6, -1.3, mat.shield, inside);
  box(31.5, 31.65, 27.6, 29.0, -4.2, -1.6, mat.blue, inside); box(31.5, 31.65, 27.6, 29.0, -1.2, 1.4, mat.blue, inside);
  box(31.5, 32.2, 23.5, 24.3, -3.9, -2.6, mat.white, inside);
  box(32.4, 34.8, 23.35, 23.9, -4.4, 2.3, mat.esp, inside);
  TAG = 'battery'; const bat = add(new G.CylinderGeometry(.93, .93, 6.4, 28), new G.MeshPhysicalMaterial({ color: 0x2f74d6, roughness: .35, clearcoat: .8 }), 33.6, 24.4, -1.05, inside); bat.rotation.x = Math.PI / 2;
  [-4.25, 2.15].forEach(z => { const c = add(new G.CylinderGeometry(.6, .6, .12, 20), mat.pin, 33.6, 24.4, z, inside); c.rotation.x = Math.PI / 2; });
  box(32.0, 34.4, 25.6, 26.4, -4.65, -4.5, mat.blue, inside); box(32.0, 34.4, 27.2, 28.0, -4.65, -4.5, mat.board, inside);
  TAG = 'inside'; const ledC = [0xff3b30, 0xffcc00, 0x2fe07a], ledY = [28.3, 26.9, 25.5], leds = [];
  ledC.forEach((c, i) => {
    const stem = add(new G.CylinderGeometry(.18, .18, 2.6, 8), mat.pin, 34.3, ledY[i], 3.4, inside); stem.rotation.z = Math.PI / 2;
    const m = new G.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0, roughness: .25, transparent: true, opacity: .92 });
    const dome = add(new G.SphereGeometry(.5, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), m, 35.6, ledY[i], 3.4, inside); dome.rotation.z = -Math.PI / 2;
    const body = add(new G.CylinderGeometry(.5, .5, .5, 20), m, 35.35, ledY[i], 3.4, inside); body.rotation.z = Math.PI / 2;
    const glow = new G.PointLight(c, 0, 8); glow.position.set(37, ledY[i], 3.4); dev.add(glow);
    TAG = 'box'; const dm = new G.MeshStandardMaterial({ color: 0x111111, emissive: c, emissiveIntensity: 0, roughness: .3 });
    const disc = add(new G.CircleGeometry(.62, 32), dm, .17, ledY[i] - 26.4, 3.4, lid); disc.rotation.y = Math.PI / 2; disc.castShadow = false;
    const ring = add(new G.RingGeometry(.62, .78, 32), mat.inox, .17, ledY[i] - 26.4, 3.4, lid); ring.rotation.y = Math.PI / 2; ring.castShadow = false; TAG = 'inside';
    leds.push({ m, glow, dm, c: new G.Color(c) });
  });
  const bz = add(new G.CylinderGeometry(.6, .6, 1, 24), mat.esp, 33.2, 24.2, 3.4, inside); bz.rotation.z = Math.PI / 2;
  TAG = 'button'; [25.5, 27.8].forEach(y => { const n = add(new G.CylinderGeometry(.9, .9, .35, 6), mat.gland, 33.6, y, 5.2, dev); n.rotation.x = Math.PI / 2;
    const b = add(new G.CylinderGeometry(.6, .6, .5, 24), mat.red, 33.6, y, 5.6, dev); b.rotation.x = Math.PI / 2; });
  const GZ = [-3.6, -1.2, 1.2];
  TAG = 'usb'; box(32.8, 34.4, 22.2, 23, 2.9, 4.3, mat.rubber, dev); box(33.0, 34.2, 21.8, 22.2, 3.0, 4.2, mat.rubber, dev);
  TAG = 'gland'; GZ.forEach(z => { add(new G.CylinderGeometry(.9, .9, .4, 6), mat.gland, 33.6, 22.8, z, dev); cyl(.7, 21.7, 22.6, mat.gland, 33.6, z, dev); });

  // Dây (Có vòng nhỏ giọt)
  TAG = 'cable'; const tubeLine = (pts, r = .22) => add(new G.TubeGeometry(new G.CatmullRomCurve3(pts.map(p => new G.Vector3(...p))), 90, r, 10), mat.cable);
  const ends = [[TX + .9, 20.2, TZ - .6], [TX - 1.6, 13.2, TZ + 1], [TX - 1.3, 12, TZ - 1.5]];
  ends.forEach((e, i) => tubeLine([e, [e[0], 21.4, e[2]], [e[0] + .3, 22.4, e[2] * .5], [26.8, 22.6, (i - 1) * .5], [29.5, 22.2, (i - 1) * .7], [31.4, 20.2, GZ[i] * .6], [32.6, 19.2, GZ[i]], [33.6, 20.4, GZ[i]], [33.6, 21.7, GZ[i]]]));

  // ---------- Điều khiển tương tác
  const hot = document.createElement('div'); hot.className = 'p3-hot'; el.appendChild(hot);
  const dots = PARTS.map(p => { const d = document.createElement('button'); d.className = 'p3-dot'; d.textContent = p.n; d.title = p.ten; d.onclick = () => opt.onPick && opt.onPick(p); hot.appendChild(d); return d; });
  const chip = document.createElement('div'); chip.className = 'p3-chip'; hot.appendChild(chip); let sel = null;
  const v = new G.Vector3();
  function placeDots() {
    const w = W(), h = H();
    PARTS.forEach((p, i) => { v.set(...p.p).project(cam); const vis = v.z < 1 && Math.abs(v.x) < 1.05 && Math.abs(v.y) < 1.05;
      dots[i].style.display = vis && opt.showDots ? 'grid' : 'none'; dots[i].style.left = ((v.x + 1) / 2 * w) + 'px'; dots[i].style.top = ((1 - v.y) / 2 * h) + 'px'; });
  }
  function chipPos() { if (!sel) { chip.style.display = 'none'; return; } v.set(...sel.p).project(cam); chip.style.display = v.z < 1 ? 'block' : 'none'; chip.style.left = ((v.x + 1) / 2 * W()) + 'px'; chip.style.top = ((1 - v.y) / 2 * H()) + 'px'; }
  function focusPart(p) { sel = p; chip.textContent = p.ten; if (!p) return; const t = new G.Vector3(...p.p); const dir = cam.position.clone().sub(ctr.target).normalize(); const dist = p.n === 16 ? 44 : 34; tw = { p0: cam.position.clone(), t0: ctr.target.clone(), p1: t.clone().add(dir.multiplyScalar(dist)), t1: t, s: performance.now() }; focusT = (p.n >= 8 && p.n <= 13) ? 1 : 0; }
  const VIEWS = { all: [[80, 46, 64], [22, 13, 0]], box: [[56, 31, 24], [33.5, 26, 0]], cage: [[12, 30, 30], [23.7, 11, 0]], side: [[30, 26, 75], [26, 14, 0]], hero: [[74, 50, 58], [20, 11, 0]] };
  let tw = null, focus = 0, focusT = 0;
  function view(k, now) { sel = null; const [p, t] = VIEWS[k]; focusT = k === 'cage' ? 1 : 0; if (now) focus = focusT; if (now) { cam.position.set(...p); ctr.target.set(...t); return; } tw = { p0: cam.position.clone(), t0: ctr.target.clone(), p1: new G.Vector3(...p), t1: new G.Vector3(...t), s: performance.now() }; }
  let exploded = 0, expT = 0;
  function explode(on) { expT = on ? 1 : 0; }
  let level = 0;
  function setLevel(x) {
    level = x; const s = Math.min(x / 40, 1);
    mat.water.color.lerpColors(new G.Color(0x8fd0e0), new G.Color(0xb39a5c), s); mat.water.opacity = .16 + .3 * s;
    mat.surf.color.lerpColors(new G.Color(0xa6dbe8), new G.Color(0xc2a86a), s);
    const st = x >= NGUONG.do ? 0 : x >= NGUONG.vang ? 1 : 2;
    leds.forEach((l, i) => { l.on = i === st; });
    return st;
  }
  setLevel(0);
  const COL = { graphite: [0x2b2e34, 0x1c1e22], pearl: [0xe9e5db, 0xd8d2c4], sage: [0x5e7a6a, 0x485f52] };
  function setColor(k) { const c = COL[k] || COL.graphite; mat.abs.color.setHex(c[0]); mat.lid.color.setHex(c[1]); }
  function isolate(keys) {
    const bb = new G.Box3(); let any = false;
    scene.traverse(o => { if (!o.userData.k || o.userData.k === 'floor') return; o.visible = !keys || keys.includes(o.userData.k);
      if (keys && o.visible && o.isMesh) { o.geometry.computeBoundingBox(); const b = o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld); bb.union(b); any = true; } });
    if (!keys || !any) return view('all');
    const c = bb.getCenter(new G.Vector3()), r = bb.getSize(new G.Vector3()).length() * .5, d = Math.max(r * 3.2, 9);
    focusT = 0; tw = { p0: cam.position.clone(), t0: ctr.target.clone(), p1: c.clone().add(new G.Vector3(.75, .45, .62).normalize().multiplyScalar(d)), t1: c, s: performance.now() };
  }
  if (opt.color) setColor(opt.color);
  if (opt.start) view(opt.start, true);
  const clock = new G.Clock(); let lastT = 0; const dt0 = () => { const n = clock.elapsedTime, d = n - lastT; lastT = n; return Math.min(d, .1); };
  function project(p) { v.set(...p).project(cam); return { x: (v.x + 1) / 2 * W(), y: (1 - v.y) / 2 * H(), vis: v.z < 1 }; }
  function loop() {
    const t = clock.getElapsedTime();
    if (tw) { const a = Math.min((performance.now() - tw.s) / 900, 1), e = a < .5 ? 2 * a * a : 1 - Math.pow(-2 * a + 2, 2) / 2;
      cam.position.lerpVectors(tw.p0, tw.p1, e); ctr.target.lerpVectors(tw.t0, tw.t1, e); if (a >= 1) tw = null; }
    exploded += (expT - exploded) * .08;
    lid.position.x = 36.15 + 5 * exploded; inside.position.x = 2.2 * exploded;
    tb.position.z = TZ - .6 - 3.5 * exploded; tds.position.z = TZ + 1 + 3.5 * exploded; ds.position.x = TX - 1.3 - 3 * exploded;
    focus += (focusT - focus) * .08; mat.pvc.opacity = .34 - .26 * exploded - .12 * focus; mat.basin.opacity = .42 - .22 * exploded - .3 * focus; mat.surf.opacity = .3 - .2 * focus;
    leds.forEach(l => { const k2 = l.on ? (.75 + .25 * Math.sin(t * (level >= NGUONG.do ? 9 : 3))) : 0; l.m.emissiveIntensity = 1.8 * k2; l.m.toneMapped = !l.on; l.m.color.copy(l.c).multiplyScalar(l.on ? 1 : .22); l.glow.intensity = 6 * k2; l.dm.emissiveIntensity = 2.6 * k2; l.dm.color.setHex(l.on ? 0x222222 : 0x111111); });
    if (opt.onFrame) opt.onFrame(t, dt0());
    ctr.update(); renderer.render(scene, cam); placeDots(); chipPos();
    if (!shot) requestAnimationFrame(loop);
  }
  const fit = () => { cam.aspect = W() / H(); cam.fov = cam.aspect < 1.3 ? Math.min(72, 32 * 1.3 / cam.aspect) : 32; cam.updateProjectionMatrix(); }; fit();
  new ResizeObserver(() => { fit(); renderer.setSize(W(), H()); if (shot) { ctr.update(); renderer.render(scene, cam); } }).observe(el);
  if (shot) { setLevel(opt.level ?? 0); if (opt.explode) { expT = exploded = 1; } for (let i = 0; i < 3; i++) loop(); window.__ready = true; } else loop();
  scene.updateMatrixWorld(true);
  if (opt.only) { focus = focusT = 0; isolate(opt.only); }
  return { view, explode, setLevel, setColor, isolate, renderer, focus: focusPart, project, scene, cam, ctr, mat, G, parts: { dev, clamp, probes, tube, holes, maxLine, water, surf, basin, bowl1, bowl2, fl, lid, inside, leds } };
}
