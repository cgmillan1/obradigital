import { WebGLRenderer, Scene, OrthographicCamera, AmbientLight, DirectionalLight, HemisphereLight, Box3, Vector3, Group, SRGBColorSpace, ACESFilmicToneMapping } from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

export function mount(stage, url, opt = {}) {
  const canvas = document.createElement('canvas');
  canvas.className = 'pd-3d';
  stage.appendChild(canvas);
  const r = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  r.setPixelRatio(Math.min(2, devicePixelRatio || 1));
  r.outputColorSpace = SRGBColorSpace; r.toneMapping = ACESFilmicToneMapping; r.toneMappingExposure = 1.3;
  const scene = new Scene();
  const cam = new OrthographicCamera(0, 1, 0, -1, -2000, 2000);
  scene.add(new HemisphereLight(0xffffff, 0x2a1a14, 1.4));
  const key = new DirectionalLight(0xfff1e6, 2.6); key.position.set(-300, 400, 600); scene.add(key);
  const rim = new DirectionalLight(0xff6a3d, 1.1); rim.position.set(500, 200, -400); scene.add(rim);
  scene.add(new AmbientLight(0xffffff, .25));
  const pivot = new Group(); scene.add(pivot);      /* pivot = punto donde se ata la soga */
  const holder = new Group(); pivot.add(holder);
  let W = 0, H = 0, ready = false, model = null, size = opt.size || 120, mh = 0, mw = 0;
  const resize = () => {
    const b = stage.getBoundingClientRect(); W = b.width; H = b.height;
    r.setSize(W, H, false);
    cam.left = 0; cam.right = W; cam.top = 0; cam.bottom = -H; cam.updateProjectionMatrix();
  };
  resize();
  const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
  loader.load(url, g => {
    const m = g.scene;
    if (opt.rot) m.rotation.set(...opt.rot);
    const box = new Box3().setFromObject(m), s = new Vector3(); box.getSize(s);
    const k = size / Math.max(s.x, s.y, s.z); m.scale.setScalar(k);
    const b2 = new Box3().setFromObject(m), c = new Vector3(); b2.getCenter(c);
    m.position.set(-c.x, -b2.max.y, -c.z);          /* la parte de arriba queda en la soga */
    const s2 = new Vector3(); b2.getSize(s2); mh = s2.y / size; mw = s2.x / size;
    holder.add(m); model = m; ready = true; opt.onReady && opt.onReady();
  }, undefined, e => opt.onError && opt.onError(e));
  let yaw = 0;
  return {
    resize,
    set(size2) { const k = size2 / size; size = size2; if (model) { model.scale.multiplyScalar(k); model.position.multiplyScalar(k); } },
    get ready() { return ready; },
    dims() { return { h: mh * size, w: mw * size }; },  /* alto y ancho del modelo en px (a escala 1) */
    canvas,
    frame(bx, by, th, om, t, o) {
      if (!ready) return;
      pivot.position.set(bx, -by, 0);
      pivot.rotation.z = th;                         /* cuelga siguiendo la soga */
      yaw += ((om * .35 + Math.sin(t * .7) * .25) - yaw) * .08; /* gira un poco en 3D al balancearse */
      const swingYaw = (opt.baseYaw || 0) + yaw, k = o ? o.mix : 1;
      holder.rotation.set(Math.sin(t * .9) * .05 * k, o ? o.yaw + (swingYaw - o.yaw) * k : swingYaw, 0);
      if (o) holder.scale.setScalar(o.scale); else if (holder.scale.x !== 1) holder.scale.setScalar(1);
      r.render(scene, cam);
    }
  };
}
