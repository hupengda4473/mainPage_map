import {polygonContains} from "d3-polygon";
import {Delaunay} from "d3-delaunay";

/**
 * 生成不规则边界多边形
 */
export const randomBoundaryPolygon = (centerX, centerY, radius, segments) => {
    const points = [];
    for (let i = 0; i < segments; i++) {
        const angle = (i / segments) * Math.PI * 2;
        const r = radius * (0.8 + Math.random() * 0.4); // 半径波动
        points.push([centerX + Math.cos(angle) * r, centerY + Math.sin(angle) * r]);
    }
    return points;
}

/**
 * 在边界内生成随机点
 */
function generatePointsInBoundary(boundary, numPoints) {
    const points = [];
    const bounds = boundary.reduce((acc, [x, y]) => {
        acc.minX = Math.min(acc.minX, x);
        acc.maxX = Math.max(acc.maxX, x);
        acc.minY = Math.min(acc.minY, y);
        acc.maxY = Math.max(acc.maxY, y);
        return acc;
    }, { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity });

    while (points.length < numPoints) {
        const x = Math.random() * (bounds.maxX - bounds.minX) + bounds.minX;
        const y = Math.random() * (bounds.maxY - bounds.minY) + bounds.minY;
        if (polygonContains(boundary, [x, y])) {
            points.push([x, y]);
        }
    }
    return points;
}

/**
 * 曲线化多边形边缘
 */
function jitterPolygon(polygon, segmentsPerEdge = 3, jitterAmount = 0.5) {
    const newPoly = [];
    for (let i = 0; i < polygon.length; i++) {
        const p1 = polygon[i];
        const p2 = polygon[(i + 1) % polygon.length];
        for (let j = 0; j < segmentsPerEdge; j++) {
            const t = j / segmentsPerEdge;
            let x = p1[0] + (p2[0] - p1[0]) * t;
            let y = p1[1] + (p2[1] - p1[1]) * t;
            x += (Math.random() - 0.5) * jitterAmount;
            y += (Math.random() - 0.5) * jitterAmount;
            newPoly.push([x, y]);
        }
    }
    return newPoly;
}

/**
 * 生成随机地图多边形
 */
export const generateMapPolygons = (boundary, numPoints) => {
    const points = generatePointsInBoundary(boundary, numPoints);

    const delaunay = Delaunay.from(points);
    const voronoi = delaunay.voronoi([
        Math.min(...boundary.map(p => p[0])),
        Math.min(...boundary.map(p => p[1])),
        Math.max(...boundary.map(p => p[0])),
        Math.max(...boundary.map(p => p[1]))
    ]);

    const polygons = [];
    for (let i = 0; i < numPoints; i++) {
        const cell = voronoi.cellPolygon(i);
        if (!cell) continue;
        // 只保留在边界内部的点
        const clipped = cell.filter(p => polygonContains(boundary, p));
        if (clipped.length > 2) {
            polygons.push(jitterPolygon(clipped, 4, 1.0)); // 曲线化
        }
    }
    return polygons;
}

export const generateVoronoiPolygons = (width, height, numPoints) => {
    // 生成随机点
    const points = Array.from({ length: numPoints }, () => [
        Math.random() * width,
        Math.random() * height
    ]);

    // 创建 Voronoi
    const delaunay = Delaunay.from(points);
    const voronoi = delaunay.voronoi([0, 0, width, height]);

    // 输出多边形数组，每个多边形是 [ {x,y}, {x,y}, ... ]
    const polygons = [];
    for (let i = 0; i < numPoints; i++) {
        const cell = voronoi.cellPolygon(i);
        if (!cell) continue;
        polygons.push(cell.map(([x, y]) => ({ x, y })));
    }
    return polygons;
}