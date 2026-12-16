import* as THREE from "https://cdn.skypack.dev/three@0.129.0/build/three.module.js";
import{GLTFLoader} from "https://cdn.skypack.dev/three@0.129.0/examples/jsm/loaders/GLTFLoader.js";
import{OrbitControls} from "https://cdn.skypack.dev/three@0.129.0/examples/jsm/controls/OrbitControls.js";
function createModel(containerId,modelPath,scale,cameraZ){
const scene=new THREE.Scene();
const container=document.getElementById(containerId);
const camera=new THREE.PerspectiveCamera(75,container.clientWidth/container.clientHeight,0.1,1000);
let object;
const loader=new GLTFLoader();
loader.load(modelPath,function(gltf){
    object=gltf.scene;
    object.scale.set(scale,scale,scale);
    object.position.y = -0.5;
    scene.add(object);
},
function(xhr){
    console.log((xhr.loaded/xhr.total*100)+'% loaded');
});
const renderer=new THREE.WebGLRenderer({alpha:true});
renderer.setSize(container.clientWidth,container.clientHeight);
container.appendChild(renderer.domElement);
camera.position.z=cameraZ;
const controls=new OrbitControls(camera,renderer.domElement);
controls.autoRotate=true;
controls.autoRotateSpeed=3;
controls.enableZoom=false;
controls.enablePan=false;
controls.addEventListener("start",()=>{
controls.autoRotate=false;
});
controls.addEventListener("end",()=>{
controls.autoRotate=true;
});
const topLight=new THREE.DirectionalLight(0xffffff,1);
topLight.position.set(500,500,500);
scene.add(topLight);
const ambientLight=new THREE.AmbientLight(0xffffff,2);
scene.add(ambientLight);
function animate(){
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene,camera);
}
window.addEventListener("resize",function(){
    const container=document.getElementById(containerId)
    camera.aspect=container.clientWidth/container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth,container.clientHeight);
});
animate();
}
createModel("character3d", "characters/loki.glb",2,5.8);
createModel("character3d2","characters/doctor.glb",2,5.2);
createModel("character3d3","characters/ant-man.glb",0.05,6);
createModel("character3d4","characters/black_widow.glb",5,4.2);
createModel("character3d5","characters/scarlet.glb",3,7.1);
const music=document.getElementById("backmusic");
const musicbutton=document.getElementById("musicbutton");
musicbutton.textContent="Music on"
musicbutton.addEventListener("click",async()=>{
    if(music.paused){
        try{
            await music.play();
        } catch (error) {
            console.error("Error playing music:", error);
        }
        musicbutton.textContent="Music off"
    }
    else{
        music.pause();
        musicbutton.textContent="Music on";
    }
});