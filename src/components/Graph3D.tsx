import React, { useRef, useState, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree, ThreeEvent } from '@react-three/fiber';
import { OrbitControls, Html } from '@react-three/drei';
import * as THREE from 'three';
import { forceSimulation, forceLink, forceManyBody, forceCenter, forceCollide, forceRadial } from 'd3-force-3d';
import { useGraphStore } from '../store/graphStore';
import { GraphNode, EdgeType, EDGE_TYPE_LABELS } from '../types/graph';
import { getNodeAbbr } from '../utils/abbr';

interface SimNode extends GraphNode {
  x?: number;
  y?: number;
  z?: number;
  vx?: number;
  vy?: number;
  vz?: number;
  degree?: number;
}

interface SimEdge {
  source: string | SimNode;
  target: string | SimNode;
  type: string;
  weight: number;
}

// 颜色缓存
const colorCache: Record<string, THREE.Color> = {};
const getColor = (hex: string): THREE.Color => {
  if (!colorCache[hex]) {
    colorCache[hex] = new THREE.Color(hex);
  }
  return colorCache[hex];
};

// 缩写纹理缓存 - 用Canvas生成文字纹理贴在Sprite上
const textureCache = new Map<string, THREE.Texture>();

function getAbbrTexture(abbr: string): THREE.Texture {
  if (textureCache.has(abbr)) return textureCache.get(abbr)!;

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 256, 256);

  // 强阴影确保在任何颜色球体上可读
  ctx.font = 'bold 130px Arial, sans-serif';
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(0,0,0,1)';
  ctx.shadowBlur = 20;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 0;
  ctx.fillText(abbr, 128, 128);
  // 再画一遍增强白字
  ctx.shadowBlur = 8;
  ctx.fillText(abbr, 128, 128);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  textureCache.set(abbr, texture);
  return texture;
}

// 计算节点连接度
function computeDegrees(nodes: SimNode[], edges: SimEdge[]): Map<string, number> {
  const degreeMap = new Map<string, number>();
  nodes.forEach((n) => degreeMap.set(n.id, 0));
  edges.forEach((e) => {
    const s = typeof e.source === 'string' ? e.source : e.source.id;
    const t = typeof e.target === 'string' ? e.target : e.target.id;
    degreeMap.set(s, (degreeMap.get(s) || 0) + 1);
    degreeMap.set(t, (degreeMap.get(t) || 0) + 1);
  });
  return degreeMap;
}

interface GraphSceneProps {
  onNodeClick: (node: GraphNode) => void;
  onNodeHover: (node: GraphNode | null) => void;
  focusNode: GraphNode | null;
}

// Sprite缩写组件 - 只为可见节点（热门+关联）渲染，性能优化
const AbbrSprites: React.FC<{
  simNodesRef: React.MutableRefObject<SimNode[]>;
  maxStars: number;
  nodeSizeScale: number;
  fontSizeScale: number;
  hoveredIdRef: React.MutableRefObject<string | null>;
  connectedIds: Set<string>;
  hotNodeIds: Set<string>;
  forceUpdate: () => void;
}> = ({ simNodesRef, maxStars, nodeSizeScale, fontSizeScale, hoveredIdRef, connectedIds, hotNodeIds, forceUpdate }) => {
  const groupRef = useRef<THREE.Group>(null);

  // 预计算所有缩写纹理
  const textures = useMemo(() => {
    const map = new Map<string, THREE.Texture>();
    simNodesRef.current.forEach((node) => {
      const abbr = getNodeAbbr(node.name);
      if (!map.has(abbr)) {
        map.set(abbr, getAbbrTexture(abbr));
      }
    });
    return map;
  }, [simNodesRef.current.length]);

  useFrame(() => {
    const group = groupRef.current;
    if (!group) return;
    const simNodes = simNodesRef.current;
    const hoveredId = hoveredIdRef.current;

    simNodes.forEach((node, i) => {
      const sprite = group.children[i] as THREE.Sprite;
      if (!sprite) return;

      // 只为可见节点更新和显示（热门节点 + 悬停关联节点）
      const isVisible = hoveredId
        ? connectedIds.has(node.id)
        : hotNodeIds.has(node.id);

      if (!isVisible) {
        const material = sprite.material as THREE.SpriteMaterial;
        if (material.opacity !== 0) material.opacity = 0;
        return;
      }

      const baseSize = 0.5 + (node.stars / maxStars) * 1.8;
      const size = baseSize * nodeSizeScale;
      const isHovered = hoveredId === node.id;
      const isConnected = hoveredId && connectedIds.has(node.id) && !isHovered;

      // Sprite位置 = 球体位置
      sprite.position.set(node.x || 0, node.y || 0, node.z || 0);

      // Sprite大小 = 球体直径 * 缩放因子，文字覆盖整个球体
      const spriteScale = size * 2.5 * fontSizeScale;
      sprite.scale.set(spriteScale, spriteScale, 1);

      // 透明度
      const material = sprite.material as THREE.SpriteMaterial;
      material.opacity = isHovered ? 1 : (isConnected ? 0.95 : 0.85);
    });
  });

  return (
    <group ref={groupRef}>
      {simNodesRef.current.map((node) => {
        const abbr = getNodeAbbr(node.name);
        const texture = textures.get(abbr);
        return (
          <sprite key={`abbr-${node.id}`}>
            <spriteMaterial
              map={texture || undefined}
              transparent
              depthTest={false}
              depthWrite={false}
            />
          </sprite>
        );
      })}
    </group>
  );
};

const GraphScene: React.FC<GraphSceneProps> = ({ onNodeClick, onNodeHover, focusNode }) => {
  const { filteredNodes, filteredEdges, forceStrength, nodeSizeScale, fontSizeScale, filters, theme } = useGraphStore();

  const nodes = useMemo(() => filteredNodes(), [filteredNodes, filters]);
  const edges = useMemo(() => filteredEdges(), [filteredEdges, filters]);

  const [, forceUpdate] = useState(0);
  const simNodesRef = useRef<SimNode[]>([]);
  const simulationRef = useRef<any>(null);
  const hoveredIdRef = useRef<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const { camera } = useThree();
  const controlsRef = useRef<any>(null);
  const [cameraPos, setCameraPos] = useState({ x: 30, y: 25, z: 30 });

  const maxStars = useMemo(() => Math.max(...nodes.map((n) => n.stars), 1), [nodes]);

  // 计算节点连接度
  const degreeMap = useMemo(() => {
    const simEdges = edges.map((e) => ({ ...e }));
    return computeDegrees(nodes, simEdges);
  }, [nodes, edges]);

  const maxDegree = useMemo(() => Math.max(...Array.from(degreeMap.values()), 1), [degreeMap]);

  // 热门节点集合（用于默认显示标签）
  const hotNodeIds = useMemo(() => {
    const sorted = [...nodes].sort((a, b) => b.stars - a.stars);
    return new Set(sorted.slice(0, 25).map((n) => n.id));
  }, [nodes]);

  // InstancedMesh refs
  const nodeMeshRef = useRef<THREE.InstancedMesh>(null);
  const glowMeshRef = useRef<THREE.InstancedMesh>(null);
  const edgeGeometryRef = useRef<THREE.BufferGeometry>(null);

  // 计算悬停节点的关联节点集合
  const connectedIds = useMemo(() => {
    if (!hoveredId) return new Set<string>();
    const ids = new Set<string>([hoveredId]);
    edges.forEach((e) => {
      if (e.source === hoveredId) ids.add(e.target);
      if (e.target === hoveredId) ids.add(e.source);
    });
    return ids;
  }, [hoveredId, edges]);

  // 预建节点索引映射，避免每帧find（O(n)→O(1)）
  const nodeIndexMap = useMemo(() => {
    const map = new Map<string, SimNode>();
    simNodesRef.current.forEach((n) => map.set(n.id, n));
    return map;
  }, [nodes]);

  // 预分配边数据的TypedArray（避免每帧创建新数组）
  const edgePositionsRef = useRef<Float32Array>(new Float32Array(edges.length * 6));
  const edgeColorsRef = useRef<Float32Array>(new Float32Array(edges.length * 6));
  const edgeDirtyRef = useRef(true);

  // 初始化和更新模拟
  useEffect(() => {
    const existingPositions = new Map(
      simNodesRef.current.map((n) => [n.id, { x: n.x, y: n.y, z: n.z }])
    );

    const simNodes: SimNode[] = nodes.map((n) => ({
      ...n,
      x: existingPositions.get(n.id)?.x,
      y: existingPositions.get(n.id)?.y,
      z: existingPositions.get(n.id)?.z,
      degree: degreeMap.get(n.id) || 0,
    }));

    const simEdges: SimEdge[] = edges.map((e) => ({
      source: e.source,
      target: e.target,
      type: e.type,
      weight: e.weight,
    }));

    simNodesRef.current = simNodes;
    // 重建索引映射
    nodeIndexMap.clear();
    simNodes.forEach((n) => nodeIndexMap.set(n.id, n));
    // 重新分配TypedArray
    edgePositionsRef.current = new Float32Array(edges.length * 6);
    edgeColorsRef.current = new Float32Array(edges.length * 6);
    edgeDirtyRef.current = true;

    // 优化的力导向参数 - 更快收敛
    const simulation = forceSimulation(simNodes, 3)
      // 链接力：关联节点拉近，距离根据权重调整
      .force('link', forceLink(simEdges)
        .id((d: any) => d.id)
        .distance((d: any) => 10 + 8 / d.weight)
        .strength(0.6)
      )
      // 排斥力：适度排斥，限制作用范围
      .force('charge', forceManyBody()
        .strength((d: any) => -20 - (d.degree || 1) * 5)
        .distanceMax(40)
        .distanceMin(3)
      )
      // 向心力：温和拉向中心
      .force('center', forceCenter(0, 0, 0).strength(0.08))
      // 径向力：热门节点靠近中心，冷门节点外推
      .force('radial', forceRadial((d: any) => {
        const importance = (d.stars / maxStars) * 0.5 + (d.degree || 0) / maxDegree * 0.5;
        return 30 - importance * 25;
      }, 0, 0, 0).strength(0.15))
      // 碰撞检测
      .force('collide', forceCollide((d: any) => {
        const baseSize = 0.5 + (d.stars / maxStars) * 1.8;
        return baseSize * nodeSizeScale + 0.8;
      }).strength(0.8).iterations(2))
      .alphaDecay(0.06)  // 更快收敛（0.04→0.06）
      .velocityDecay(0.5); // 更快稳定（0.45→0.5）

    simulation.on('tick', () => {
      edgeDirtyRef.current = true;  // 标记边数据需要更新
      forceUpdate((n) => n + 1);
    });

    simulationRef.current = simulation;

    return () => {
      simulation.stop();
    };
  }, [nodes, edges, forceStrength, nodeSizeScale, maxStars, maxDegree, degreeMap]);

  // 聚焦节点 - 监听focusNode变化
  useEffect(() => {
    if (!controlsRef.current) return;
    const duration = 800;
    const startTime = performance.now();

    if (!focusNode) {
      // 重置视图到原点
      const startX = camera.position.x, startY = camera.position.y, startZ = camera.position.z;
      const startTx = controlsRef.current.target.x, startTy = controlsRef.current.target.y, startTz = controlsRef.current.target.z;
      const animate = () => {
        const elapsed = performance.now() - startTime;
        const t = Math.min(elapsed / duration, 1);
        const ease = 1 - Math.pow(1 - t, 3);
        camera.position.set(
          startX + (30 - startX) * ease,
          startY + (25 - startY) * ease,
          startZ + (30 - startZ) * ease,
        );
        controlsRef.current.target.set(
          startTx + (0 - startTx) * ease,
          startTy + (0 - startTy) * ease,
          startTz + (0 - startTz) * ease,
        );
        controlsRef.current.update();
        if (t < 1) requestAnimationFrame(animate);
      };
      animate();
      return;
    }

    const targetNode = simNodesRef.current.find((n) => n.id === focusNode.id);
    if (!targetNode || targetNode.x === undefined) return;

    const tx = targetNode.x, ty = targetNode.y, tz = targetNode.z;
    const offset = 15;
    const startX = camera.position.x, startY = camera.position.y, startZ = camera.position.z;
    const startTx = controlsRef.current.target.x, startTy = controlsRef.current.target.y, startTz = controlsRef.current.target.z;

    const animate = () => {
      const elapsed = performance.now() - startTime;
      const t = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      camera.position.set(
        startX + (tx + offset - startX) * ease,
        startY + (ty + offset - startY) * ease,
        startZ + (tz + offset - startZ) * ease,
      );
      controlsRef.current.target.set(
        startTx + (tx - startTx) * ease,
        startTy + (ty - startTy) * ease,
        startTz + (tz - startTz) * ease,
      );
      controlsRef.current.update();
      if (t < 1) requestAnimationFrame(animate);
    };
    animate();
  }, [focusNode, camera]);

  // 每帧更新相机坐标显示
  useFrame(() => {
    if (camera) {
      setCameraPos((prev) => {
        if (Math.abs(prev.x - camera.position.x) < 0.1 &&
            Math.abs(prev.y - camera.position.y) < 0.1 &&
            Math.abs(prev.z - camera.position.z) < 0.1) return prev;
        return { x: camera.position.x, y: camera.position.y, z: camera.position.z };
      });
    }
  });

  // 每帧更新
  useFrame(() => {
    const mesh = nodeMeshRef.current;
    const glowMesh = glowMeshRef.current;
    if (!mesh) return;

    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    const simNodes = simNodesRef.current;
    const camPos = camera.position;

    simNodes.forEach((node, i) => {
      const x = node.x || 0;
      const y = node.y || 0;
      const z = node.z || 0;

      // 计算到相机的距离用于深度效果
      const dx = x - camPos.x;
      const dy = y - camPos.y;
      const dz = z - camPos.z;
      const distToCam = Math.sqrt(dx * dx + dy * dy + dz * dz);

      dummy.position.set(x, y, z);
      const baseSize = 0.5 + (node.stars / maxStars) * 1.8;
      const size = baseSize * nodeSizeScale;
      const isHovered = hoveredIdRef.current === node.id;
      const isConnected = hoveredIdRef.current && connectedIds.has(node.id) && !isHovered;
      const isDimmed = hoveredIdRef.current && !connectedIds.has(node.id);

      let finalSize = size;
      if (isHovered) finalSize = size * 1.6;
      else if (isConnected) finalSize = size * 1.25;

      dummy.scale.setScalar(finalSize);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);

      // 发光层
      if (glowMesh) {
        dummy.scale.setScalar(finalSize * 2.2);
        dummy.updateMatrix();
        glowMesh.setMatrixAt(i, dummy.matrix);
      }

      // 颜色：根据热度增强亮度
      const intensity = node.stars / maxStars;
      const degreeRatio = (node.degree || 0) / maxDegree;
      const brightness = 0.35 + intensity * 0.45 + degreeRatio * 0.2;
      const baseColor = getColor(theme.nodeColors[node.type]);
      color.copy(baseColor).multiplyScalar(brightness);

      if (isHovered) {
        color.lerp(new THREE.Color(0xffffff), 0.5);
      } else if (isDimmed) {
        color.multiplyScalar(0.15);
      } else if (isConnected) {
        color.lerp(new THREE.Color(0xffffff), 0.3);
      }
      mesh.setColorAt(i, color);

      // 发光层颜色
      if (glowMesh) {
        const glowColor = color.clone();
        glowColor.multiplyScalar(0.3);
        if (isHovered || isConnected) {
          glowColor.multiplyScalar(2);
        }
        glowMesh.setColorAt(i, glowColor);
      }
    });

    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    if (glowMesh) {
      glowMesh.instanceMatrix.needsUpdate = true;
      if (glowMesh.instanceColor) glowMesh.instanceColor.needsUpdate = true;
    }

    // 更新边 - 使用预分配TypedArray和索引映射，避免每帧创建新对象
    const edgeGeo = edgeGeometryRef.current;
    if (edgeGeo && edgeDirtyRef.current) {
      edgeDirtyRef.current = false;
      const positions = edgePositionsRef.current;
      const colors = edgeColorsRef.current;
      const edgeArr = edges as any[];
      const hoveredId = hoveredIdRef.current;

      for (let i = 0; i < edgeArr.length; i++) {
        const edge = edgeArr[i];
        const sourceId = typeof edge.source === 'string' ? edge.source : edge.source.id;
        const targetId = typeof edge.target === 'string' ? edge.target : edge.target.id;
        const sourceNode = nodeIndexMap.get(sourceId);
        const targetNode = nodeIndexMap.get(targetId);
        if (!sourceNode || !targetNode) continue;

        const idx = i * 6;
        positions[idx] = sourceNode.x || 0;
        positions[idx + 1] = sourceNode.y || 0;
        positions[idx + 2] = sourceNode.z || 0;
        positions[idx + 3] = targetNode.x || 0;
        positions[idx + 4] = targetNode.y || 0;
        positions[idx + 5] = targetNode.z || 0;

        const edgeColor = getColor(theme.edgeColors[edge.type as EdgeType] || '#6366f1');
        const isHighlighted = hoveredId === sourceId || hoveredId === targetId;
        const isDimmed = hoveredId && !isHighlighted;

        let r: number, g: number, b: number;
        if (isHighlighted) {
          r = edgeColor.r; g = edgeColor.g; b = edgeColor.b;
        } else if (isDimmed) {
          r = edgeColor.r * 0.05; g = edgeColor.g * 0.05; b = edgeColor.b * 0.05;
        } else {
          const baseOpacity = 0.35 * theme.edgeOpacity;
          r = edgeColor.r * baseOpacity; g = edgeColor.g * baseOpacity; b = edgeColor.b * baseOpacity;
        }
        colors[idx] = r; colors[idx + 1] = g; colors[idx + 2] = b;
        colors[idx + 3] = r; colors[idx + 4] = g; colors[idx + 5] = b;
      }

      edgeGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      edgeGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    }
  });

  // 节点点击/悬停处理
  const handlePointerMove = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    const id = simNodesRef.current[e.instanceId]?.id;
    if (id && id !== hoveredIdRef.current) {
      hoveredIdRef.current = id;
      setHoveredId(id);
      const node = simNodesRef.current[e.instanceId];
      onNodeHover(node);
      document.body.style.cursor = 'pointer';
    }
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    hoveredIdRef.current = null;
    setHoveredId(null);
    onNodeHover(null);
    document.body.style.cursor = 'default';
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    const node = simNodesRef.current[e.instanceId];
    if (node) onNodeClick(node);
  };

  // 悬停节点信息
  const hoveredNode = simNodesRef.current.find(n => n.id === hoveredId);

  // 智能标签显示：只显示热门节点 + 悬停关联节点
  const visibleLabels = useMemo(() => {
    return simNodesRef.current.filter((node) => {
      // 悬停时显示关联节点
      if (hoveredId) {
        return connectedIds.has(node.id);
      }
      // 默认只显示热门节点
      return hotNodeIds.has(node.id);
    });
  }, [hoveredId, connectedIds, hotNodeIds, forceUpdate]);

  // 边标签数据 - 只显示权重达标的边
  const visibleEdgeLabels = useMemo(() => {
    if (!theme.showEdgeLabels) return [];
    return edges
      .filter((e) => e.weight >= theme.edgeLabelMinWeight)
      .map((e) => {
        const sourceNode = nodeIndexMap.get(e.source);
        const targetNode = nodeIndexMap.get(e.target);
        if (!sourceNode || !targetNode) return null;
        return {
          id: `${e.source}-${e.target}`,
          label: EDGE_TYPE_LABELS[e.type as EdgeType] || e.type,
          x: ((sourceNode.x || 0) + (targetNode.x || 0)) / 2,
          y: ((sourceNode.y || 0) + (targetNode.y || 0)) / 2,
          z: ((sourceNode.z || 0) + (targetNode.z || 0)) / 2,
        };
      })
      .filter(Boolean) as { id: string; label: string; x: number; y: number; z: number }[];
  }, [edges, theme.showEdgeLabels, theme.edgeLabelMinWeight, forceUpdate]);

  return (
    <>
      {/* 光照设置 - 增强层次感 */}
      <ambientLight intensity={0.4} />
      <hemisphereLight args={['#ffffff', '#1e293b', 0.5]} />
      <pointLight position={[30, 30, 30]} intensity={1.5} color="#ffffff" distance={100} />
      <pointLight position={[-30, -20, -30]} intensity={0.8} color={theme.gridColor} distance={80} />
      <pointLight position={[0, 40, 0]} intensity={0.5} color="#8b5cf6" distance={60} />
      <directionalLight position={[20, 30, 10]} intensity={0.4} color="#ffffff" />

      {/* 雾化效果 - 增强深度感 */}
      <fog attach="fog" args={[theme.backgroundColor, 40, 120]} />

      {/* 边 */}
      <lineSegments>
        <bufferGeometry ref={edgeGeometryRef} />
        <lineBasicMaterial vertexColors transparent opacity={0.9} depthWrite={false} />
      </lineSegments>

      {/* 发光层 - 节点外层光晕 */}
      <instancedMesh
        ref={glowMeshRef}
        args={[undefined, undefined, simNodesRef.current.length]}
        raycast={() => null}
      >
        <sphereGeometry args={[1, 8, 8]} />
        <meshBasicMaterial transparent opacity={0.1} depthWrite={false} toneMapped={false} />
      </instancedMesh>

      {/* 节点主体 */}
      <instancedMesh
        ref={nodeMeshRef}
        args={[undefined, undefined, simNodesRef.current.length]}
        onPointerMove={handlePointerMove}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      >
        <sphereGeometry args={[1, 12, 12]} />
        <meshStandardMaterial
          metalness={0.3}
          roughness={0.4}
          emissive={'#ffffff'}
          emissiveIntensity={0.15}
          emissiveMap={null}
          toneMapped={false}
        />
      </instancedMesh>

      {/* 悬停节点的详细信息浮窗 */}
      {hoveredNode && (
        <Html
          position={[hoveredNode.x || 0, (hoveredNode.y || 0) + 3, hoveredNode.z || 0]}
          center
          distanceFactor={15}
          zIndexRange={[20, 0]}
          style={{
            pointerEvents: 'none',
            color: '#fff',
            fontSize: '14px',
            fontWeight: 700,
            padding: '8px 14px',
            background: 'rgba(15, 23, 42, 0.95)',
            borderRadius: '10px',
            border: `2px solid ${theme.nodeColors[hoveredNode.type]}`,
            whiteSpace: 'nowrap',
            boxShadow: `0 0 30px ${theme.nodeColors[hoveredNode.type]}80, 0 4px 12px rgba(0,0,0,0.5)`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span>{hoveredNode.name}</span>
            <span style={{ color: '#fbbf24', fontSize: '12px' }}>
              {(hoveredNode.stars / 1000).toFixed(0)}K
            </span>
            <span style={{ color: '#94a3b8', fontSize: '11px' }}>
              {hoveredNode.degree} 连接
            </span>
          </div>
        </Html>
      )}

      {/* 节点中心缩写文字 - Sprite渲染，只为可见节点显示 */}
      <AbbrSprites
        simNodesRef={simNodesRef}
        maxStars={maxStars}
        nodeSizeScale={nodeSizeScale}
        fontSizeScale={fontSizeScale}
        hoveredIdRef={hoveredIdRef}
        connectedIds={connectedIds}
        hotNodeIds={hotNodeIds}
        forceUpdate={() => forceUpdate((n) => n + 1)}
      />

      {/* 智能标签 - 只显示热门节点和关联节点的名称 */}
      {theme.showNodeLabels && visibleLabels.map((node) => {
        const isHovered = hoveredId === node.id;
        const isConnected = hoveredId && connectedIds.has(node.id) && !isHovered;
        const isDimmed = hoveredId && !connectedIds.has(node.id);
        const baseColor = theme.nodeColors[node.type];
        const opacity = isDimmed ? 0.15 : (isHovered ? 1 : (isConnected ? 0.95 : 0.85));
        const baseSize = 0.5 + (node.stars / maxStars) * 1.8;
        const labelFontSize = (isHovered ? 32 : 26) * fontSizeScale;

        return (
          <Html
            key={`label-${node.id}`}
            position={[node.x || 0, (node.y || 0) - baseSize * nodeSizeScale - 2, node.z || 0]}
            center
            distanceFactor={8}
            zIndexRange={[50, 0]}
            style={{
              pointerEvents: 'none',
              color: theme.nodeLabelColor,
              fontSize: `${labelFontSize}px`,
              fontWeight: isHovered ? 700 : 600,
              padding: isHovered ? '6px 14px' : '4px 10px',
              background: isHovered ? `rgba(15, 23, 42, 0.95)` : 'rgba(15, 23, 42, 0.85)',
              borderRadius: '8px',
              border: isHovered ? `2px solid ${baseColor}` : `1px solid ${baseColor}60`,
              whiteSpace: 'nowrap',
              userSelect: 'none',
              opacity,
              transition: 'opacity 0.15s',
              textShadow: '0 0 6px rgba(0,0,0,1), 0 0 12px rgba(0,0,0,0.8)',
              boxShadow: isHovered ? `0 0 20px ${baseColor}80` : `0 2px 8px rgba(0,0,0,0.4)`,
              lineHeight: 1.2,
            }}
          >
            {node.name}
          </Html>
        );
      })}

      {/* 边关系标签 */}
      {visibleEdgeLabels.map((edge) => (
        <Html
          key={`edge-${edge.id}`}
          position={[edge.x, edge.y, edge.z]}
          center
          distanceFactor={10}
          zIndexRange={[40, 0]}
          style={{
            pointerEvents: 'none',
            color: theme.edgeLabelColor,
            fontSize: `${theme.edgeLabelSize * fontSizeScale}px`,
            fontWeight: 500,
            padding: '1px 6px',
            background: 'rgba(5, 5, 16, 0.8)',
            borderRadius: '4px',
            border: `1px solid ${theme.edgeLabelColor}40`,
            whiteSpace: 'nowrap',
            userSelect: 'none',
            textShadow: '0 0 4px rgba(0,0,0,1)',
            lineHeight: 1.2,
          }}
        >
          {edge.label}
        </Html>
      ))}

      {/* XYZ坐标轴指示器 */}
      <group>
        {/* X轴 - 红色 */}
        <mesh position={[25, 0, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 50, 6]} />
          <meshBasicMaterial color="#ff3366" transparent opacity={0.5} />
        </mesh>
        <mesh position={[50, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <coneGeometry args={[0.5, 1.5, 6]} />
          <meshBasicMaterial color="#ff3366" transparent opacity={0.7} />
        </mesh>
        <Html position={[51.5, 0, 0]} center distanceFactor={20} zIndexRange={[10, 0]}>
          <span style={{ color: '#ff3366', fontSize: '14px', fontWeight: 700, fontFamily: 'monospace', textShadow: '0 0 4px #000' }}>X</span>
        </Html>

        {/* Y轴 - 绿色 */}
        <mesh position={[0, 25, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.08, 0.08, 50, 6]} />
          <meshBasicMaterial color="#00ff88" transparent opacity={0.5} />
        </mesh>
        <mesh position={[0, 50, 0]}>
          <coneGeometry args={[0.5, 1.5, 6]} />
          <meshBasicMaterial color="#00ff88" transparent opacity={0.7} />
        </mesh>
        <Html position={[0, 51.5, 0]} center distanceFactor={20} zIndexRange={[10, 0]}>
          <span style={{ color: '#00ff88', fontSize: '14px', fontWeight: 700, fontFamily: 'monospace', textShadow: '0 0 4px #000' }}>Y</span>
        </Html>

        {/* Z轴 - 蓝色 */}
        <mesh position={[0, 0, 25]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 50, 6]} />
          <meshBasicMaterial color="#3b82f6" transparent opacity={0.5} />
        </mesh>
        <mesh position={[0, 0, 50]} rotation={[Math.PI / 2, 0, 0]}>
          <coneGeometry args={[0.5, 1.5, 6]} />
          <meshBasicMaterial color="#3b82f6" transparent opacity={0.7} />
        </mesh>
        <Html position={[0, 0, 51.5]} center distanceFactor={20} zIndexRange={[10, 0]}>
          <span style={{ color: '#3b82f6', fontSize: '14px', fontWeight: 700, fontFamily: 'monospace', textShadow: '0 0 4px #000' }}>Z</span>
        </Html>

        {/* 原点标记 */}
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.4, 8, 8]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.6} />
        </mesh>
      </group>

      {/* 相机坐标HUD */}
      <Html position={[0, 0, 0]} center distanceFactor={100} zIndexRange={[5, 0]} style={{ pointerEvents: 'none' }}>
        <div style={{
          position: 'absolute',
          bottom: '-180px',
          left: '-180px',
          background: 'rgba(5, 5, 16, 0.85)',
          border: '1px solid #1a1a3a',
          borderRadius: '6px',
          padding: '6px 10px',
          fontFamily: 'monospace',
          fontSize: '11px',
          color: '#6a6a9a',
          whiteSpace: 'nowrap',
          lineHeight: 1.6,
        }}>
          <div style={{ color: '#00e5ff', fontWeight: 700, marginBottom: '2px' }}>CAMERA</div>
          <div><span style={{ color: '#ff3366' }}>X</span>: <span style={{ color: '#e0e0ff' }}>{cameraPos.x.toFixed(1)}</span></div>
          <div><span style={{ color: '#00ff88' }}>Y</span>: <span style={{ color: '#e0e0ff' }}>{cameraPos.y.toFixed(1)}</span></div>
          <div><span style={{ color: '#3b82f6' }}>Z</span>: <span style={{ color: '#e0e0ff' }}>{cameraPos.z.toFixed(1)}</span></div>
        </div>
      </Html>

      <OrbitControls
        ref={controlsRef}
        enableZoom={true}
        enablePan={true}
        enableRotate={true}
        minDistance={3}
        maxDistance={100}
        dampingFactor={0.06}
        enableDamping
        rotateSpeed={0.7}
        zoomSpeed={1.2}
      />
    </>
  );
};

const Graph3D: React.FC<{ onNodeClick: (node: GraphNode) => void; onNodeHover: (node: GraphNode | null) => void }> = ({ onNodeClick, onNodeHover }) => {
  const { theme, focusNode } = useGraphStore();
  return (
    <Canvas
      camera={{ position: [30, 25, 30], fov: 55, near: 0.1, far: 500 }}
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.2,
      }}
      style={{ background: 'transparent' }}
    >
      <GraphScene onNodeClick={onNodeClick} onNodeHover={onNodeHover} focusNode={focusNode} />
    </Canvas>
  );
};

export default Graph3D;
