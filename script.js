// Scene
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xffeb3b);

// Camera
const camera = new THREE.PerspectiveCamera(
    70,
    window.innerWidth / 500,
    0.1,
    1000
);
camera.position.set(0, 3, 6);

// Renderer
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, 500);
document.getElementById("viewer").appendChild(renderer.domElement);

// Lighting
scene.add(new THREE.DirectionalLight(0xffffff, 1).position.set(5,5,5));
scene.add(new THREE.AmbientLight(0x404040));

// Crank
const crankGeo = new THREE.CylinderGeometry(0.1, 0.1, 2, 16);
const crankMat = new THREE.MeshStandardMaterial({ color: 0x1565c0 });
const crank = new THREE.Mesh(crankGeo, crankMat);
crank.rotation.z = Math.PI / 2;
scene.add(crank);

// Connecting Rod
const rodGeo = new THREE.CylinderGeometry(0.08, 0.08, 3, 16);
const rodMat = new THREE.MeshStandardMaterial({ color: 0x2e7d32 });
const rod = new THREE.Mesh(rodGeo, rodMat);
rod.rotation.z = Math.PI / 2;
scene.add(rod);

// Slider
const sliderGeo = new THREE.BoxGeometry(0.6, 0.4, 0.4);
const sliderMat = new THREE.MeshStandardMaterial({ color: 0xd32f2f });
const slider = new THREE.Mesh(sliderGeo, sliderMat);
scene.add(slider);

// Ground
const baseGeo = new THREE.BoxGeometry(6, 0.1, 1);
const baseMat = new THREE.MeshStandardMaterial({ color: 0x555555 });
const base = new THREE.Mesh(baseGeo, baseMat);
base.position.y = -0.5;
scene.add(base);

// Simulation Variables
let theta = 0;
const crankLength = 1;
const rodLength = 2;

// Animation Loop
function animate() {
    requestAnimationFrame(animate);

    theta += 0.03;

    // Crank motion
    const crankX = crankLength * Math.cos(theta);
    const crankY = crankLength * Math.sin(theta);
    crank.position.set(crankX / 2, crankY / 2, 0);
    crank.rotation.y = theta;

    // Slider position
    const sliderX = crankX + Math.sqrt(
        rodLength ** 2 - crankY ** 2
    );
    slider.position.set(sliderX - 1.5, 0, 0);

    // Rod position
    rod.position.set(
        (crankX + slider.position.x) / 2,
        crankY / 2,
        0
    );
    rod.rotation.z = Math.atan2(crankY, slider.position.x - crankX);

    // Velocity & acceleration (conceptual)
    const velocity = Math.abs(Math.sin(theta)) * 2;
    const acceleration = Math.abs(Math.cos(theta)) * 5;

    document.getElementById("vel").innerText = velocity.toFixed(2) + " m/s";
    document.getElementById("acc").innerText = acceleration.toFixed(2) + " m/s²";

    renderer.render(scene, camera);
}

animate();

// Resize
window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / 500;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, 500);
});
