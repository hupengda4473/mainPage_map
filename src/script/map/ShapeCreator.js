import * as THREE from "three";

export const createPolygon = (scene,points) => {
    function createExtrudeFromPoints(points, depth = 5) {
        const shape = new THREE.Shape(points.map(p => new THREE.Vector2(p[0], p[1])));
        const extrudeSettings = {
            depth,
            bevelEnabled: false
        };
        return new THREE.ExtrudeGeometry(shape, extrudeSettings);
    }

// 生成
    const geometry = createExtrudeFromPoints(points, 2);
    // const color = new THREE.Color().setHSL(Math.random(), 0.5, 0.5);
    // const material = new THREE.MeshLambertMaterial({ color });
    const material = new THREE.MeshBasicMaterial({
        color: 0x00aaff,
        transparent: true,
        opacity: 0.6,
        side: THREE.DoubleSide
    });
    const mesh = new THREE.Mesh(geometry, material);
    addOutline(mesh);
    mesh.rotation.x = -Math.PI / 2
    scene.add(mesh);
    return mesh;
}

export const createMap = (scene,polygons) => {
    const meshes = [];
    polygons.forEach(item => {
        const plot = createPolygon(scene,item);
        plot.name = "plot";
        meshes.push(plot);
    });
    return meshes;
}

function addOutline(mesh) {
    const edges = new THREE.EdgesGeometry(mesh.geometry);
    const line = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({
        color: 0x00ffff,
        linewidth: 2,
        transparent: true,
        opacity: 0.8
    }));
    line.name = "plot_outline";
    mesh.add(line);
}

export const createBox = (scene,position) => {
    const geometry = new THREE.BoxGeometry( 1, 1, 1 );
    const material = new THREE.MeshBasicMaterial( { color: 0x00ff00 } );
    const cube = new THREE.Mesh( geometry, material );
    cube.position.set(position[0],position[1],position[2]);
    scene.add( cube );
}