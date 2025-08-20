<script setup>
import * as THREE from 'three';
import { Line2 } from 'three/examples/jsm/lines/Line2.js';
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js';
import { LineGeometry } from 'three/examples/jsm/lines/LineGeometry.js';
import {onMounted, onUnmounted, ref} from 'vue';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls';
import useCoord from "@/hooks/useCoord.js"

const texture = new THREE.TextureLoader()
const { getBoundingBox } = useCoord()
const sceneBg = texture.load("/data/map/scene-bg2.png")
const textureMap = texture.load("/data/map/gz-map.jpg")
const texturefxMap = texture.load("/data/map/gz-map-fx.jpg")
const rotatingApertureTexture = texture.load("/data/map/rotatingAperture.png")
const rotatingPointTexture = texture.load("/data/map/rotating-point2.png")
const circlePoint = texture.load("/data/map/circle-point.png")

// 初始化变量
const containerRef = ref(null);
let scene, camera, renderer, mapGroup, controls, centerXY, rotatingApertureMesh, rotatingPointMesh, bottomZ = -0.2;
let highlightedArea = null;// 存储当前高亮区域
let isMounted = true;
let raycaster, mouse = new THREE.Vector2();
let mapData = ref(null);
let isDragging = false;
let mouseDownTime = 0;
const CLICK_MAX_DURATION = 200; // 毫秒，超过这个时间视为拖拽
const CLICK_MAX_MOVEMENT = 5;   // 像素，移动超过这个距离视为拖拽
let mouseDownPosition = new THREE.Vector2();

// 加载JSON数据
const loadMapData = async () => {
  try {
    const response = await fetch('/data/map/aaa.json');
    mapData.value = await response.json();
    createMapLayers();
  } catch (error) {
    console.error('Failed to load map data:', error);
  }
};

// 初始化场景
const initScene = () => {

  // 创建场景
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x020924);
  scene.fog = new THREE.FogExp2(0x020924, 0.002);

  // 创建相机
  camera = new THREE.PerspectiveCamera(
      60,
      containerRef.value.clientWidth / containerRef.value.clientHeight,
      0.1,
      10000
  );

  // 创建渲染器
  renderer = new THREE.WebGLRenderer({antialias: true});
  renderer.setSize(containerRef.value.clientWidth, containerRef.value.clientHeight);
  renderer.setPixelRatio(window.devicePixelRatio);
  renderer.shadowMap.enabled = true;
  containerRef.value.appendChild(renderer.domElement);

  // 添加控制器
  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;
  controls.minDistance = 5;
  controls.maxDistance = 500;
  // controls.minPolarAngle = Math.PI * 0.25; // 45度最小视角
  controls.maxPolarAngle = Math.PI * 0.45; // 接近水平但看不到底部

  // 添加灯光 - 增强发光效果
  const ambientLight = new THREE.AmbientLight(0x404040, 2);
  scene.add(ambientLight);

  const directionalLight = new THREE.DirectionalLight(0xffffff, 1.2);
  directionalLight.position.set(1, 2, 1);
  scene.add(directionalLight);
  directionalLight.distance = 0; // 禁用衰减

  // 添加辉光效果的环境光
  const glowLight = new THREE.AmbientLight(0x00ffff, 0.3);
  scene.add(glowLight);

  // 创建地图组
  mapGroup = new THREE.Group();
  scene.add(mapGroup);

  // 初始化射线检测
  raycaster = new THREE.Raycaster();

  controls = new OrbitControls(camera, renderer.domElement);
  controls.addEventListener('start', () => {
    isDragging = true; // OrbitControls开始操作时标记为拖拽
  });

  // 加载地图数据
  loadMapData();
};

// 初始化旋转光圈
const initRotatingAperture = (scene, width) => {
  let plane = new THREE.PlaneBufferGeometry(width, width)
  let material = new THREE.MeshBasicMaterial({
    map: rotatingApertureTexture,
    transparent: true,
    opacity: 1,
    depthTest: true,
  })
  let mesh = new THREE.Mesh(plane, material)
  mesh.position.set(centerXY[0], -2, 0)
  mesh.scale.set(1.1, 1.1, 1.1)
  mesh.rotation.x = -Math.PI / 2; // 与主地图相同旋转
  scene.add(mesh)
  return mesh
}

// 初始化旋转点
const initRotatingPoint = (scene, width) => {
  let plane = new THREE.PlaneBufferGeometry(width, width)
  let material = new THREE.MeshBasicMaterial({
    map: rotatingPointTexture,
    transparent: true,
    opacity: 1,
    depthTest: true,
  })
  let mesh = new THREE.Mesh(plane, material)
  mesh.position.set(centerXY[0], -2 - 0.02, 0)
  mesh.scale.set(1.1, 1.1, 1.1)
  mesh.rotation.x = -Math.PI / 2; // 与主地图相同旋转
  scene.add(mesh)
  return mesh
}

// 初始化背景
const initSceneBg = (width) => {
  let plane = new THREE.PlaneBufferGeometry(width * 4, width * 4)
  let material = new THREE.MeshPhongMaterial({
    // color: 0x061920,
    color: 0xffffff,
    map: sceneBg,
    transparent: true,
    opacity: 1,
    depthTest: true,
  })

  let mesh = new THREE.Mesh(plane, material)
  mesh.position.set(centerXY[0], -1, 0)
  mesh.rotation.x = -Math.PI / 2; // 与主地图相同旋转
  scene.add(mesh)
}

// 初始化底部圆点
const initCirclePoint = (width) => {
  let plane = new THREE.PlaneBufferGeometry(width, width)
  let material = new THREE.MeshPhongMaterial({
    color: 0x00ffff,
    map: circlePoint,
    transparent: true,
    opacity: 1,
    // depthTest: false,
  })
  let mesh = new THREE.Mesh(plane, material)
  mesh.position.set(centerXY[0], 0, 0)
  mesh.rotation.x = -Math.PI / 2; // 与主地图相同旋转
  scene.add(mesh)
}

// 创建地图层级
const createMapLayers = () => {
  if (!mapData.value) return;

  // 计算整体中心点
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  mapData.value.features.forEach(feature => {
    feature.geometry.coordinates[0].forEach(point => {
      minX = Math.min(minX, point[0]);
      maxX = Math.max(maxX, point[0]);
      minY = Math.min(minY, point[1]);
      maxY = Math.max(maxY, point[1]);
    });
  });
  const center = {x: (minX + maxX) / 2, y: (minY + maxY) / 2};

  // 创建每个区域
  mapData.value.features.forEach(feature => {

    // 创建形状
    const shape = new THREE.Shape();
    const rings = feature.geometry.coordinates[0];

    const firstPoint = rings[0];
    shape.moveTo(
        (firstPoint[0] - center.x) * 80,
        (firstPoint[1] - center.y) * 80
    );

    for (let i = 1; i < rings.length; i++) {
      const point = rings[i];
      shape.lineTo(
          (point[0] - center.x) * 80,
          (point[1] - center.y) * 80
      );
    }

    // 拉伸设置
    const extrudeSettings = {
      depth:  5,
      bevelEnabled: true,
      bevelSegments: 1,
      bevelThickness: 0.1,
    }

    // 创建3D几何体
    const geometry = new THREE.ExtrudeGeometry(shape, extrudeSettings);

    textureMap.wrapS = texturefxMap.wrapS = THREE.RepeatWrapping
    textureMap.wrapT = texturefxMap.wrapT = THREE.RepeatWrapping
    textureMap.flipY = texturefxMap.flipY = false
    textureMap.rotation = texturefxMap.rotation = THREE.MathUtils.degToRad(45)
    const scale = 0.01
    textureMap.repeat.set(scale, scale)
    texturefxMap.repeat.set(scale, scale)
    const topFaceMaterial = new THREE.MeshPhongMaterial({
      map: textureMap,
      color: 0xb4eeea,
      combine: THREE.MultiplyOperation,
      transparent: true,
      opacity: 1,
    })

    const sideMaterial = new THREE.MeshLambertMaterial({
      color: 0x123024,
      transparent: true,
      opacity: 1,
    })

    const mesh = new THREE.Mesh(geometry, [topFaceMaterial, sideMaterial]);
    mesh.rotation.x = -Math.PI / 2; // 旋转到水平面

    // 添加发光边缘
    const edges = new THREE.EdgesGeometry(geometry);
    const edgeMaterial = new THREE.LineBasicMaterial({
      color: '#092d24',
      linewidth: 4,
      transparent: true,
      opacity: 1
    });
    const line = new THREE.LineSegments(edges, edgeMaterial);
    line.position.copy(mesh.position);
    line.rotation.copy(mesh.rotation);

    // 创建区域组
    const areaGroup = new THREE.Group();
    areaGroup.userData = {
      ...feature.properties,
      value: 0,
      clickable: true
    };
    areaGroup.add(mesh);
    areaGroup.add(line);

    // 只有存在centerPoint的区域才创建柱状图和文本
    if (feature.properties.center) {
      const { barGroup } = createBarChartWithLabel(feature, center, 10);
      if (barGroup) {
        areaGroup.add(barGroup);
      }
    }

    mapGroup.add(areaGroup);

  });

  // 自动调整相机
  autoAdjustCamera();

  // 上层轮廓
  createPureOutline(mapData.value, center, 5.2, {
    lineWidth: 0.3,
    color: 0xffffff,
    opacity: 0.9
  });
  // 下层轮廓
  createPureOutline(mapData.value, center, -1.5, {
    lineWidth: 0.8,
    color: 0x61fbfd,
    opacity: 0.7
  });

  //添加各种修饰
  let earthGroupBound = getBoundingBox(mapGroup)
  centerXY = [earthGroupBound.center.x, earthGroupBound.center.y]
  let { size } = earthGroupBound
  let width = size.x < size.y ? size.y + 1 : size.x + 1
  width += 40 //加上40保证各个背景和修饰包围地图
  rotatingApertureMesh = initRotatingAperture(scene, width)
  rotatingPointMesh = initRotatingPoint(scene, width - 2)
  initSceneBg(width)
  initCirclePoint(width)

  //把所有场景上移
  scene.children.forEach(child => {
    if (child.isObject3D) {
      child.position.y += 30;
    }
  });
};

// 创建柱状图和关联文本精灵
const createBarChartWithLabel = (feature, center, height) => {
  if (!feature.properties.center) return null;

  // 柱图参数
  const baseHeight = height;//柱体高度
  const randomHeight = Math.random() * 0.00000000005;//添加一个很小的随机数高度，确保没有高度而报错
  const barHeight = baseHeight + randomHeight;
  const barRadius = 1.2;//柱体粗细

  // 柱体位置
  const centerPoint = feature.properties.center;
  const position = new THREE.Vector3(
      (centerPoint[0] - center.x) * 80,
      0,
      (centerPoint[1] - center.y) * 80
  );

  // 创建柱体几何体（增加高度分段使渐变更平滑）
  const barGeometry = new THREE.CylinderGeometry(
      barRadius,
      barRadius,
      barHeight,
      32,  // 径向分段
      10,  // 高度分段（重要！）
      true // 是否封顶
  );

  // ===================== 关键部分：自定义渐变着色器 =====================
  const barMaterial = new THREE.ShaderMaterial({
    uniforms: {
      colorBottom: { value: new THREE.Color(0x00a8ff) }, // 底部颜色（亮蓝色）
      colorTop: { value: new THREE.Color(0xffffff) },    // 顶部颜色（纯白）
      glowIntensity: { value: 1.5 }                      // 发光强度
    },
    vertexShader: `
      varying vec3 vPosition;
      varying float vHeightRatio;
      void main() {
        vPosition = position;
        // 计算当前顶点在柱体高度中的位置（0~1）
        vHeightRatio = (position.y + ${barHeight/2.0}) / ${barHeight};
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 colorBottom;
      uniform vec3 colorTop;
      uniform float glowIntensity;
      varying float vHeightRatio;

      void main() {
        // 线性渐变混合
        vec3 color = mix(colorBottom, colorTop, vHeightRatio);

        // 添加发光效果
        float glow = glowIntensity * (1.0 - vHeightRatio);
        color += vec3(glow * 0.3); // 蓝色光晕

        gl_FragColor = vec4(color, 0.9);
      }
    `,
    transparent: true,
    side: THREE.DoubleSide // 双面渲染
  });

  // 创建柱体
  const bar = new THREE.Mesh(barGeometry, barMaterial);
  bar.position.copy(position);
  bar.position.y = barHeight / 2 + 5;

  // 顶部发光面
  const topGeometry = new THREE.CircleGeometry(barRadius * 1, 32);
  const topMaterial = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending // 叠加混合模式增强发光
  });
  const top = new THREE.Mesh(topGeometry, topMaterial);
  top.position.copy(position);
  top.position.y = barHeight + 5;
  top.rotation.x = -Math.PI / 2;

  // 创建文本精灵 - 根据柱图高度调整位置
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  const text = feature.properties.name;
  const textWidth = text.length * 30;
  canvas.width = textWidth + 10;
  canvas.height = 60;

  // 绘制文本背景
  context.shadowColor = '#00ffff';
  context.shadowBlur = 10;
  context.fillStyle = 'rgba(0, 0, 0, 0.7)';
  context.fillRect(0, 0, canvas.width, canvas.height);

  // 绘制文本
  context.font = 'Bold 24px Arial';
  context.fillStyle = '#ffffff';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText(text, canvas.width / 2, canvas.height / 2);

  const texture = new THREE.CanvasTexture(canvas);
  const spriteMaterial = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthTest: false
  });
  const textSprite = new THREE.Sprite(spriteMaterial);

  // 设置文本精灵位置和大小
  textSprite.scale.set(canvas.width / 10, canvas.height / 10, 1);
  textSprite.position.copy(position);

  // 关键设置：文本位置随柱图高度变化
  // 基础高度(5) + 柱图高度 + 顶部发光面高度(0.5) + 文本自身半高(3) + 高度距离(2)
  textSprite.position.y = 5 + barHeight + 0.5 + 3 + 2;

  // 创建组包含所有元素
  const barGroup = new THREE.Group();
  barGroup.add(bar);
  barGroup.add(top);
  barGroup.add(textSprite);

  return { barGroup, position };
};

// 创建纯轮廓线
const createPureOutline = (data, center, offsetZ, options = {}) => {
  const {
    lineWidth = 0.2,
    color = 0xffffff,
    opacity = 0.5
  } = options;

  data.features.forEach(feature => {
    // 1. 准备顶点数据
    const points = feature.geometry.coordinates[0].map(p => [
      (p[0] - center.x) * 80,  // X
      (p[1] - center.y) * 80,  // Y
      0                         // Z (由offsetZ统一设置)
    ]).flat();

    // 闭合路径
    points.push(points[0], points[1], points[2]);

    // 2. 创建线几何体
    const geometry = new LineGeometry();
    geometry.setPositions(points);

    // 3. 创建线材质
    const material = new LineMaterial({
      color: new THREE.Color(color),
      linewidth: lineWidth, // 实际像素宽度
      transparent: opacity < 1,
      opacity: opacity,
      depthTest: false,
      worldUnits: true      // 使用世界单位确保线宽一致
    });

    // 4. 创建线对象
    const line = new Line2(geometry, material);
    line.rotation.x = -Math.PI / 2; // 与主地图相同旋转
    line.position.y = offsetZ;      // Z轴偏移实现平行分层

    line.raycast = () => null;

    mapGroup.add(line);
  });
};

// 自动调整相机
const autoAdjustCamera = () => {
  const box = new THREE.Box3().setFromObject(mapGroup);
  // const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());

  // 设置斜向下视角
  camera.position.set(
      -17.38,
      145.27,
      152.11
  );
  camera.lookAt(center);

  controls.target.copy(center);
  controls.update();
};

// 点击事件处理
const onCanvasClick = (event) => {
  if (!containerRef.value || !camera || !raycaster || !mapGroup) return;

  // 计算鼠标位置
  const rect = containerRef.value.getBoundingClientRect();
  mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

  // 射线检测 - 只检测中间地图层的区域组
  raycaster.setFromCamera(mouse, camera);

  // 收集所有中间地图层的可点击对象
  const clickableObjects = [];
  mapGroup.children.forEach(child => {
    if (child.userData?.name) { // 只收集有用户数据的区域组
      clickableObjects.push(child);
      // 也收集区域组内的mesh对象
      child.children.forEach(subChild => {
        if (subChild.isMesh) clickableObjects.push(subChild);
      });
    }
  });

  const intersects = raycaster.intersectObjects(clickableObjects, true);

  if (intersects.length > 0) {
    // 查找包含用户数据的最近对象
    let clickedObject = intersects[0].object;
    while (clickedObject && !clickedObject.userData?.name) {
      clickedObject = clickedObject.parent;
    }

    if (clickedObject && clickedObject.userData?.name) {
      handleAreaClick(clickedObject);
    }
  }
};

// 处理区域点击
const handleAreaClick = (areaGroup) => {
  // 移除之前的高亮
  if (highlightedArea) {
    resetHighlight(highlightedArea);
  }

  // 添加新高亮
  highlightArea(areaGroup);
  highlightedArea = areaGroup;

  // 打印完整信息
  console.group('点击区域信息');
  console.log('区域名称:', areaGroup.userData.name);
  console.log('相机状态:', {
    position: {
      x: camera.position.x.toFixed(2),
      y: camera.position.y.toFixed(2),
      z: camera.position.z.toFixed(2)
    },
    rotation: {
      x: camera.rotation.x.toFixed(2),
      y: camera.rotation.y.toFixed(2),
      z: camera.rotation.z.toFixed(2)
    },
    fov: camera.fov
  });
  console.groupEnd();
};

// 高亮区域
const highlightArea = (areaGroup) => {
  areaGroup.children.forEach(child => {
    if (child.isMesh) {
      // 保存原始材质
      if (!child.userData.originalMaterial) {
        child.userData.originalMaterial = child.material;
      }

      // 应用高亮材质
      child.material = new THREE.MeshPhongMaterial({
        // color: 0x033463,
        // emissive: 0x033463,
        color: new THREE.Color("#0c273e").getHex(), // 高亮颜色
        emissive: new THREE.Color("#15a5e4").getHex(), // 高亮颜色
        emissiveIntensity: 1,  // 发光强度（可调高至2-3增强效果）
        specular: 0x111111,   // 建议添加镜面反射色（默认0x111111）
        shininess: 30,        // 建议添加高光锐度（默认30）
        transparent: true,
        opacity: 0.8          // 根据需求调整透明度
      });
    }
  });
};

// 重置高亮
const resetHighlight = (areaGroup) => {
  areaGroup.children.forEach(child => {
    if (child.isMesh && child.userData.originalMaterial) {
      child.material = child.userData.originalMaterial;
    }
  });
};

// 动画循环
const animate = () => {
  if (!isMounted) return;
  requestAnimationFrame(animate);
  if (rotatingApertureMesh) {
    rotatingApertureMesh.rotation.z += 0.0005
  }
  if (rotatingPointMesh) {
    rotatingPointMesh.rotation.z -= 0.0005
  }
  controls.update();
  renderer.render(scene, camera);
};

// 窗口大小调整
const onWindowResize = () => {
  if (!containerRef.value || !camera || !renderer) return;
  camera.aspect = containerRef.value.clientWidth / containerRef.value.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(containerRef.value.clientWidth, containerRef.value.clientHeight);
};

onMounted(() => {
  initScene();
  animate();
  window.addEventListener('resize', onWindowResize);

  // 修改为以下事件监听方式
  const domElement = renderer.domElement;
  domElement.addEventListener('mousedown', onMouseDown);
  domElement.addEventListener('mousemove', onMouseMove);
  domElement.addEventListener('mouseup', onMouseUp);
});

onUnmounted(() => {
  isMounted = false;
  window.removeEventListener('resize', onWindowResize);

  const domElement = renderer.domElement;
  domElement.removeEventListener('mousedown', onMouseDown);
  domElement.removeEventListener('mousemove', onMouseMove);
  domElement.removeEventListener('mouseup', onMouseUp);

  if (controls) controls.dispose();
  // if (renderer) containerRef.value.removeChild(renderer.domElement);
});

const onMouseDown = (event) => {
  isDragging = false;
  mouseDownTime = Date.now();
  mouseDownPosition.set(event.clientX, event.clientY);
};

const onMouseMove = (event) => {
  // 如果鼠标移动距离超过阈值，则视为拖拽
  const movement = Math.sqrt(
      Math.pow(event.clientX - mouseDownPosition.x, 2) +
      Math.pow(event.clientY - mouseDownPosition.y, 2)
  );

  if (movement > CLICK_MAX_MOVEMENT) {
    isDragging = true;
  }
};

const onMouseUp = (event) => {
  const isClick = !isDragging &&
      (Date.now() - mouseDownTime) < CLICK_MAX_DURATION;

  if (isClick) {
    onCanvasClick(event);
  }

  isDragging = false;
};
</script>

<template>
  <div ref="containerRef" className="map-container"></div>
</template>

<style scoped>
.map-container {
  width: 100%;
  height: 100%;
  overflow: hidden;
}
</style>
