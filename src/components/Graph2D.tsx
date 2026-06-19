import React, { useEffect, useRef, useMemo } from 'react';
import * as d3 from 'd3';
import { useGraphStore } from '../store/graphStore';
import { GraphNode, EdgeType, EDGE_TYPE_LABELS } from '../types/graph';
import { getNodeAbbr } from '../utils/abbr';

interface Graph2DProps {
  onNodeClick: (node: GraphNode) => void;
  onNodeHover: (node: GraphNode | null) => void;
}

interface SimNode extends GraphNode {
  x?: number;
  y?: number;
  vx?: number;
  vy?: number;
  fx?: number | null;
  fy?: number | null;
}

interface SimEdge {
  source: string | SimNode;
  target: string | SimNode;
  type: string;
  weight: number;
}

const Graph2D: React.FC<Graph2DProps> = ({ onNodeClick, onNodeHover }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const simulationRef = useRef<d3.Simulation<SimNode, undefined> | null>(null);

  const onNodeClickRef = useRef(onNodeClick);
  const onNodeHoverRef = useRef(onNodeHover);

  React.useEffect(() => {
    onNodeClickRef.current = onNodeClick;
    onNodeHoverRef.current = onNodeHover;
  }, [onNodeClick, onNodeHover]);

  const { filteredNodes, filteredEdges, forceStrength, nodeSizeScale, fontSizeScale, filters, theme, focusNode } = useGraphStore();

  const nodes = useMemo(() => filteredNodes(), [filteredNodes, filters]);
  const edges = useMemo(() => filteredEdges(), [filteredEdges, filters]);

  const zoomRef = useRef<d3.ZoomBehavior<SVGSVGElement, unknown> | null>(null);
  const svgSelectRef = useRef<d3.Selection<SVGSVGElement, unknown, null, undefined> | null>(null);
  const simNodesRef = useRef<SimNode[]>([]);

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    const width = svgRef.current.clientWidth;
    const height = svgRef.current.clientHeight;

    svg.selectAll('*').remove();

    if (nodes.length === 0) return;

    const maxStars = Math.max(...nodes.map((n) => n.stars), 1);

    const getNodeRadius = (d: SimNode) => {
      const baseRadius = 6 + (d.stars / maxStars) * 24;
      return Math.max(4, baseRadius * nodeSizeScale);
    };

    const getNodeColor = (d: SimNode) => {
      const intensity = d.stars / maxStars;
      const baseColor = theme.nodeColors[d.type];
      const hex = parseInt(baseColor.slice(1), 16);
      const r = Math.min(255, ((hex >> 16) & 255) * (0.4 + intensity * 0.6));
      const g = Math.min(255, ((hex >> 8) & 255) * (0.4 + intensity * 0.6));
      const b = Math.min(255, (hex & 255) * (0.4 + intensity * 0.6));
      return `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`;
    };

    const simNodes: SimNode[] = nodes.map((n) => ({ ...n }));
    const simEdges: SimEdge[] = edges.map((e) => ({ ...e }));

    // 渐变和滤镜定义
    const defs = svg.append('defs');

    const filter = defs.append('filter')
      .attr('id', 'glow')
      .attr('x', '-50%').attr('y', '-50%')
      .attr('width', '200%').attr('height', '200%');
    filter.append('feGaussianBlur').attr('stdDeviation', '4').attr('result', 'coloredBlur');
    const feMerge = filter.append('feMerge');
    feMerge.append('feMergeNode').attr('in', 'coloredBlur');
    feMerge.append('feMergeNode').attr('in', 'SourceGraphic');

    // 方向箭头标记
    if (theme.showArrows) {
      Object.entries(theme.edgeColors).forEach(([type, color]) => {
        defs.append('marker')
          .attr('id', `arrow-${type}`)
          .attr('viewBox', '0 -5 10 10')
          .attr('refX', 20)
          .attr('refY', 0)
          .attr('markerWidth', 6)
          .attr('markerHeight', 6)
          .attr('orient', 'auto')
          .append('path')
          .attr('d', 'M0,-5L10,0L0,5')
          .attr('fill', color)
          .attr('opacity', theme.edgeOpacity);
      });
    }

    const simulation = d3.forceSimulation<SimNode>(simNodes)
      .force('link', d3.forceLink<SimNode, SimEdge>(simEdges)
        .id((d) => d.id)
        .distance(80 * forceStrength)
        .strength(0.4))
      .force('charge', d3.forceManyBody().strength(-400 * forceStrength))
      .force('center', d3.forceCenter(width / 2, height / 2).strength(0.05))
      .force('collide', d3.forceCollide<SimNode>().radius((d) => getNodeRadius(d) + 8).strength(0.8))
      .force('x', d3.forceX(width / 2).strength(0.02))
      .force('y', d3.forceY(height / 2).strength(0.02))
      .alphaDecay(0.02)
      .velocityDecay(0.3);

    simulationRef.current = simulation;

    const g = svg.append('g');
    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.2, 5])
      .on('zoom', (event) => {
        g.attr('transform', event.transform);
      });
    svg.call(zoom);
    zoomRef.current = zoom;
    svgSelectRef.current = svg;
    simNodesRef.current = simNodes;

    // 渲染边
    const link = g.append('g')
      .attr('class', 'links')
      .selectAll('line')
      .data(simEdges)
      .join('line')
      .attr('stroke', (d) => theme.edgeColors[d.type as EdgeType] || '#6366f1')
      .attr('stroke-width', (d) => Math.max(1, d.weight * 0.8))
      .attr('stroke-opacity', theme.edgeOpacity)
      .attr('pointer-events', 'none');

    if (theme.showArrows) {
      link.attr('marker-end', (d) => `url(#arrow-${d.type})`);
    }

    // 粒子流动效果
    let particleGroup: d3.Selection<SVGGElement, unknown, null, undefined> | null = null;
    if (theme.showParticles) {
      particleGroup = g.append('g').attr('class', 'particles');
      simEdges.forEach((edge, i) => {
        particleGroup!.append('circle')
          .attr('r', 2)
          .attr('fill', theme.edgeColors[edge.type as EdgeType] || '#6366f1')
          .attr('opacity', 0.8)
          .datum({ edge, progress: Math.random(), speed: 0.003 + Math.random() * 0.004 });
      });
    }

    // 边关系标签
    let edgeLabel: d3.Selection<SVGTextElement, SimEdge, SVGGElement, unknown> | null = null;
    if (theme.showEdgeLabels) {
      edgeLabel = g.append('g')
        .attr('class', 'edge-labels')
        .selectAll('text')
        .data(simEdges.filter((e) => e.weight >= theme.edgeLabelMinWeight))
        .join('text')
        .attr('text-anchor', 'middle')
        .attr('dy', -3)
        .attr('fill', theme.edgeLabelColor)
        .attr('font-size', `${theme.edgeLabelSize * fontSizeScale}px`)
        .attr('font-weight', 500)
        .attr('pointer-events', 'none')
        .attr('paint-order', 'stroke')
        .attr('stroke', '#000')
        .attr('stroke-width', 2.5)
        .attr('stroke-opacity', 0.9)
        .text((d) => EDGE_TYPE_LABELS[d.type as EdgeType] || d.type);
    }

    // 渲染节点组
    const node = g.append('g')
      .attr('class', 'nodes')
      .selectAll<SVGGElement, SimNode>('g')
      .data(simNodes)
      .join('g')
      .attr('cursor', 'pointer')
      .style('pointer-events', 'all');

    const drag = d3.drag<SVGGElement, SimNode>()
      .on('start', (event, d) => {
        if (!event.active) simulation.alphaTarget(0.3).restart();
        d.fx = d.x;
        d.fy = d.y;
      })
      .on('drag', (event, d) => {
        d.fx = event.x;
        d.fy = event.y;
      })
      .on('end', (event, d) => {
        if (!event.active) simulation.alphaTarget(0);
        d.fx = null;
        d.fy = null;
      });

    node.call(drag);

    node.on('click', (event, d) => {
      event.stopPropagation();
      onNodeClickRef.current(d);
    })
    .on('mouseenter', (event, d) => {
      onNodeHoverRef.current(d);
      const connectedIds = new Set<string>([d.id]);
      simEdges.forEach((e) => {
        const source = typeof e.source === 'string' ? e.source : e.source.id;
        const target = typeof e.target === 'string' ? e.target : e.target.id;
        if (source === d.id) connectedIds.add(target);
        if (target === d.id) connectedIds.add(source);
      });

      node.transition().duration(200).attr('opacity', (n) =>
        connectedIds.has(n.id) ? 1 : 0.2
      );
      link.transition().duration(200).attr('stroke-opacity', (e) => {
        const source = typeof e.source === 'string' ? e.source : e.source.id;
        const target = typeof e.target === 'string' ? e.target : e.target.id;
        return (source === d.id || target === d.id) ? 0.9 : 0.05;
      }).attr('stroke-width', (e) => {
        const source = typeof e.source === 'string' ? e.source : e.source.id;
        const target = typeof e.target === 'string' ? e.target : e.target.id;
        return (source === d.id || target === d.id) ? Math.max(2, e.weight * 1.5) : Math.max(1, e.weight * 0.8);
      });
    })
    .on('mouseleave', () => {
      onNodeHoverRef.current(null);
      node.transition().duration(200).attr('opacity', 1);
      link.transition().duration(200)
        .attr('stroke-opacity', theme.edgeOpacity)
        .attr('stroke-width', (d) => Math.max(1, d.weight * 0.8));
    });

    // 节点光晕
    node.append('circle')
      .attr('r', (d) => getNodeRadius(d) * 1.8)
      .attr('fill', (d) => getNodeColor(d))
      .attr('opacity', 0.15)
      .attr('filter', 'url(#glow)');

    // 节点主体
    node.append('circle')
      .attr('r', getNodeRadius)
      .attr('fill', getNodeColor)
      .attr('stroke', '#fff')
      .attr('stroke-width', 2)
      .attr('stroke-opacity', 0.8);

    // 节点缩写文字（显示在节点中心）
    node.append('text')
      .attr('text-anchor', 'middle')
      .attr('dy', '0.35em')
      .attr('fill', '#fff')
      .attr('font-size', (d) => `${Math.max(8, getNodeRadius(d) * 0.6) * fontSizeScale}px`)
      .attr('font-weight', 700)
      .attr('pointer-events', 'none')
      .text((d) => getNodeAbbr(d.name));

    // 节点名称（显示在节点下方）- 受showNodeLabels控制
    if (theme.showNodeLabels) {
      node.append('text')
        .attr('class', 'node-label')
        .attr('text-anchor', 'middle')
        .attr('dy', (d) => getNodeRadius(d) + 14)
        .attr('fill', theme.nodeLabelColor)
        .attr('font-size', `${11 * fontSizeScale}px`)
        .attr('font-weight', 600)
        .attr('pointer-events', 'none')
        .attr('paint-order', 'stroke')
        .attr('stroke', '#000')
        .attr('stroke-width', 3)
        .attr('stroke-opacity', 0.8)
        .text((d) => d.name);
    }

    // 模拟tick更新
    simulation.on('tick', () => {
      link
        .attr('x1', (d) => (d.source as SimNode).x || 0)
        .attr('y1', (d) => (d.source as SimNode).y || 0)
        .attr('x2', (d) => (d.target as SimNode).x || 0)
        .attr('y2', (d) => (d.target as SimNode).y || 0);

      // 边标签位置更新
      if (edgeLabel) {
        edgeLabel
          .attr('x', (d) => (((d.source as SimNode).x || 0) + ((d.target as SimNode).x || 0)) / 2)
          .attr('y', (d) => (((d.source as SimNode).y || 0) + ((d.target as SimNode).y || 0)) / 2);
      }

      node.attr('transform', (d) => `translate(${d.x || 0}, ${d.y || 0})`);

      // 粒子动画
      if (particleGroup && theme.showParticles) {
        particleGroup.selectAll('circle').each(function(this: SVGCircleElement, d: any) {
          d.progress += d.speed;
          if (d.progress > 1) d.progress = 0;
          const source = d.edge.source as SimNode;
          const target = d.edge.target as SimNode;
          const x = (source.x || 0) + ((target.x || 0) - (source.x || 0)) * d.progress;
          const y = (source.y || 0) + ((target.y || 0) - (source.y || 0)) * d.progress;
          d3.select(this).attr('cx', x).attr('cy', y);
        });
      }
    });

    svg.on('click', () => {
      node.transition().duration(200).attr('opacity', 1);
      link.transition().duration(200)
        .attr('stroke-opacity', theme.edgeOpacity)
        .attr('stroke-width', (d) => Math.max(1, d.weight * 0.8));
    });

    const handleResize = () => {
      const newWidth = svgRef.current?.clientWidth || width;
      const newHeight = svgRef.current?.clientHeight || height;
      simulation.force('center', d3.forceCenter(newWidth / 2, newHeight / 2));
      simulation.force('x', d3.forceX(newWidth / 2).strength(0.02));
      simulation.force('y', d3.forceY(newHeight / 2).strength(0.02));
      simulation.alpha(0.3).restart();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      simulation.stop();
    };
  }, [nodes, edges, forceStrength, nodeSizeScale, fontSizeScale, theme]);

  // 聚焦节点 - 监听focusNode变化
  useEffect(() => {
    if (!zoomRef.current || !svgSelectRef.current || !svgRef.current) return;
    const width = svgRef.current.clientWidth;
    const height = svgRef.current.clientHeight;

    if (!focusNode) {
      // 重置视图
      svgSelectRef.current
        .transition()
        .duration(800)
        .call(zoomRef.current.transform, d3.zoomIdentity);
      return;
    }

    const targetNode = simNodesRef.current.find((n) => n.id === focusNode.id);
    if (!targetNode || targetNode.x === undefined || targetNode.y === undefined) return;

    const scale = 1.5;
    const tx = width / 2 - targetNode.x * scale;
    const ty = height / 2 - targetNode.y * scale;

    svgSelectRef.current
      .transition()
      .duration(800)
      .call(zoomRef.current.transform, d3.zoomIdentity.translate(tx, ty).scale(scale));
  }, [focusNode]);

  return (
    <svg
      ref={svgRef}
      className="w-full h-full"
      style={{ background: 'transparent' }}
    />
  );
};

export default Graph2D;
