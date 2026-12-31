import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { SSAOPass } from 'three/addons/postprocessing/SSAOPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';

export class RendererSystem {
  constructor(host) {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x253449);
    this.scene.fog = new THREE.FogExp2(0x26364b, 0.00062);
    this.camera = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, 0.1, 1600);
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.6));
    this.renderer.setSize(innerWidth, innerHeight);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    host.appendChild(this.renderer.domElement);

    const sky = new Sky(); sky.scale.setScalar(10000); this.scene.add(sky);
    sky.material.uniforms.turbidity.value = 7;
    sky.material.uniforms.rayleigh.value = 1.7;
    sky.material.uniforms.mieCoefficient.value = 0.004;
    sky.material.uniforms.mieDirectionalG.value = 0.78;
    const sun = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(88), THREE.MathUtils.degToRad(210));
    sky.material.uniforms.sunPosition.value.copy(sun);

    this.scene.add(new THREE.HemisphereLight(0x9bc8e8, 0x11151c, 1.15));
    const key = new THREE.DirectionalLight(0xffd2a0, 2.2); key.position.set(-160, 260, 180); key.castShadow = true;
    key.shadow.mapSize.set(2048,2048); key.shadow.camera.left=-320;key.shadow.camera.right=320;key.shadow.camera.top=320;key.shadow.camera.bottom=-320;key.shadow.bias=-0.00018;this.scene.add(key);
    this.scene.add(new THREE.AmbientLight(0x607d9c, 0.34));

    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.ssao = new SSAOPass(this.scene, this.camera, innerWidth, innerHeight); this.ssao.kernelRadius=7; this.ssao.minDistance=0.003; this.ssao.maxDistance=0.12; this.composer.addPass(this.ssao);
    this.bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth,innerHeight),0.48,0.55,0.82); this.composer.addPass(this.bloom);
    this.resize = () => { this.camera.aspect=innerWidth/innerHeight;this.camera.updateProjectionMatrix();this.renderer.setSize(innerWidth,innerHeight);this.composer.setSize(innerWidth,innerHeight);this.ssao.setSize(innerWidth,innerHeight); };
    addEventListener('resize',this.resize);
  }
  render(){this.composer.render();}
}
