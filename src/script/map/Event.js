// 创建 Raycaster 和 鼠标向量
import * as THREE from "three";

const validPlot = (intersects) => {
    if (intersects.length > 0) {
        const intersect = intersects[0].object;
        switch(intersect.name){
            case "plot":
                return intersect;
            case "plot_outline":
                return intersect.parent;
        }
    }
}

export const MapEvent =  class {

    constructor(scene, camera) {
        this.raycaster = new THREE.Raycaster();
        this.mouse = new THREE.Vector2();
        this.hoveredMesh = null;

        this.scene = scene;
        this.camera = camera;
    }
    onMouseMove(event) {
        // 将鼠标位置转为 -1 ~ 1 的归一化坐标
        this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    }

    onMouseClick(event) {
        // 同样更新鼠标位置
        this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

        this.raycaster.setFromCamera(this.mouse, this.camera);
        const intersects = this.raycaster.intersectObjects(this.scene.children, true);
        console.log(intersects);
        const intersect = validPlot(intersects);
        intersect?.material.color.set(0xff0000); // 点击后变红
    }

    addClickEvent () {
        window.addEventListener('mousemove', event => this.onMouseMove(event));
        window.addEventListener('click', event => this.onMouseClick(event));
    }

    handleMove(){
        // this.raycaster.setFromCamera(this.mouse, this.camera);
        // const intersects = this.raycaster.intersectObjects(this.scene.children, true);
        //
        // // 恢复之前高亮的 Mesh
        // if (this.hoveredMesh) {
        //     this.hoveredMesh.material.emissive.setHex(this.hoveredMesh.currentHex);
        //     this.hoveredMesh = null;
        // }
        //
        // if (intersects.length > 0) {
        //     const mesh = intersects[0].object;
        //     this.hoveredMesh = mesh;
        //     this.hoveredMesh.currentHex = this.hoveredMesh.material.emissive.getHex();
        //     this.hoveredMesh.material.emissive.setHex(0x444444); // 聚焦变亮
        // }
    }

    addMouseMoveEvent () {
        window.addEventListener('mousemove', this.onMouseMove);
    }

};
