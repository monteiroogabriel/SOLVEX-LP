import * as THREE from "three";
import symbol from "../content/symbol.json";

// The poster and interactive canvas share this exact model, camera and lighting.
export function createHeroModel(scene: THREE.Scene) {
  const group = new THREE.Group();
  scene.add(group);
  const shapes = symbol.polygons.map((points) => {
    const shape = new THREE.Shape();
    points.forEach(([x, y], i) => {
      const a = ((x - symbol.width / 2) / symbol.height) * 3.1,
        b = (-(y - symbol.height / 2) / symbol.height) * 3.1;
      i ? shape.lineTo(a, b) : shape.moveTo(a, b);
    });
    shape.closePath();
    return shape;
  });
  const face = new THREE.MeshPhysicalMaterial({
    color: 0x90ad32,
    metalness: 0.92,
    roughness: 0.16,
    clearcoat: 1,
    clearcoatRoughness: 0.13,
    envMapIntensity: 1.3,
  });
  const edge = new THREE.MeshPhysicalMaterial({
    color: 0xdaff36,
    metalness: 0.55,
    roughness: 0.21,
    clearcoat: 1,
    envMapIntensity: 1.7,
  });
  const geometries = shapes.map(
    (shape) =>
      new THREE.ExtrudeGeometry(shape, {
        depth: 0.48,
        bevelEnabled: true,
        bevelSegments: 5,
        steps: 1,
        bevelSize: 0.05,
        bevelThickness: 0.05,
        curveSegments: 2,
      }),
  );
  const edgeGeometries: THREE.EdgesGeometry[] = [];
  const lines: THREE.LineBasicMaterial[] = [];
  geometries.forEach((geometry, index) => {
    geometry.translate(0, 0, -0.24);
    const mesh = new THREE.Mesh(geometry, [face, edge]);
    mesh.position.z = index === 0 ? 0.025 : -0.025;
    group.add(mesh);
    const lineGeometry = new THREE.EdgesGeometry(geometry, 35);
    edgeGeometries.push(lineGeometry);
    const material = new THREE.LineBasicMaterial({
      color: 0xeeffb0,
      transparent: true,
      opacity: 0.27,
    });
    lines.push(material);
    mesh.add(new THREE.LineSegments(lineGeometry, material));
  });
  scene.add(new THREE.HemisphereLight(0xffffff, 0x263004, 0.6));
  const key = new THREE.DirectionalLight(0xffffff, 3);
  key.position.set(-4, 6, 5);
  scene.add(key);
  const lime = new THREE.PointLight(0xc9ff00, 38, 12);
  lime.position.set(2, -2, 2);
  scene.add(lime);
  const rim = new THREE.DirectionalLight(0xffffff, 4);
  rim.position.set(4, 1, -2);
  scene.add(rim);
  group.rotation.set(0.16, -0.36, -0.1);
  return {
    group,
    dispose() {
      geometries.forEach((g) => g.dispose());
      edgeGeometries.forEach((g) => g.dispose());
      lines.forEach((m) => m.dispose());
      face.dispose();
      edge.dispose();
    },
  };
}
export function configureHeroRenderer(renderer: THREE.WebGLRenderer) {
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
}
