<script setup>
import * as THREE from "three";
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import {onMounted, ref} from "vue";
import mapData from "@/assets/mapData.js";
import {generateMapPolygons, randomBoundaryPolygon} from "@/script/map/MapGenerator.js";
import {createMap, createPolygon} from "@/script/map/ShapeCreator.js";
import {MapEvent} from "@/script/map/Event.js";
defineProps({
  msg: {
    type: String,
    required: true,
  },
})

const $canvas = ref();


onMounted( () => {

  let polygon_list = mapData.features.map(item => item.geometry.coordinates);

  const canvas = $canvas.value;

  // 1. 初始化场景、相机、渲染器
  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0x333333)

  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000)
  camera.position.set(50, 50, 50)

  const event = new MapEvent(scene, camera);
  event.addClickEvent();


  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,      // ✅ 指定已有 canvas
    antialias: true
  })
  renderer.setSize(window.innerWidth, window.innerHeight)

// 2. 添加地面地图
//   const planeGeometry = new THREE.PlaneGeometry(200, 200, 10, 10)
//   const planeMaterial = new THREE.MeshStandardMaterial({ color: 0xcccccc, wireframe: false })

  // const plane = new THREE.Mesh(planeGeometry, planeMaterial)
  // plane.rotation.x = -Math.PI / 2
  // scene.add(plane)

// 3. 添加辅助线
//   const axesHelper = new THREE.AxesHelper(100)
//   scene.add(axesHelper)
//
//   const gridHelper = new THREE.GridHelper(200, 20)
//   scene.add(gridHelper)

// 4. 光照
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
  scene.add(ambientLight)

  const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8)
  directionalLight.position.set(100, 100, 100)
  scene.add(directionalLight)

// 5. OrbitControls（围绕中心旋转）
  const controls = new OrbitControls(camera, canvas)
  controls.target.set(0, 0, 0) // 设置中心点为 (0,0,0)
  controls.update()

  const boundary = randomBoundaryPolygon(0, 0, 25, 20); // 外边界
  const polygons = generateMapPolygons(boundary, 24);   // 12 个区域
  const map_meshes = createMap (scene,polygons);

// 6. 动画循环
  let time = 0;
  function animate() {
    time += 0.01;
    requestAnimationFrame(animate)

    event.handleMove();
    // controls.update()   // ← 这一步让鼠标交互生效！
    renderer.render(scene, camera)
    map_meshes.forEach(mesh => {
      mesh.material.opacity = 0.5 + Math.sin(time * 2) * 0.3;
    });
  }
  animate()

// 7. 响应式窗口大小调整
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight
    camera.updateProjectionMatrix()
    renderer.setSize(window.innerWidth, window.innerHeight)
  })

})

</script>

<template>
  <canvas ref="$canvas" class="scene"></canvas>
</template>

<style scoped>
.scene {
  width: 100%;
  height: 100%;
  background: #1890ff;
}
</style>
