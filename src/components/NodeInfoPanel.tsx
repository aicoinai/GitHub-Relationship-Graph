import React, { useMemo } from 'react';
import { useGraphStore } from '../store/graphStore';
import { NODE_COLORS, NODE_TYPE_LABELS, EDGE_TYPE_LABELS, GraphNode, GraphEdge } from '../types/graph';
import { getDomainColor, getCategoryPath } from '../utils/categoryClassifier';
import { X, Star, Link2, Info, GitBranch, TrendingUp, Layers, Crosshair } from 'lucide-react';

const NodeInfoPanel: React.FC = () => {
  const { selectedNode, setSelectedNode, hoveredNode, edges, nodes, setFocusNode } = useGraphStore();

  const displayNode = selectedNode || hoveredNode;

  // 计算关联节点
  const relatedInfo = useMemo(() => {
    if (!displayNode) return { related: [], incoming: [], outgoing: [] };

    const incoming: { node: GraphNode; edge: GraphEdge }[] = [];
    const outgoing: { node: GraphNode; edge: GraphEdge }[] = [];

    edges.forEach((edge) => {
      if (edge.target === displayNode.id) {
        const node = nodes.find((n) => n.id === edge.source);
        if (node) incoming.push({ node, edge });
      }
      if (edge.source === displayNode.id) {
        const node = nodes.find((n) => n.id === edge.target);
        if (node) outgoing.push({ node, edge });
      }
    });

    return { related: [...incoming, ...outgoing], incoming, outgoing };
  }, [displayNode, edges, nodes]);

  if (!displayNode) {
    return (
      <div className="bg-slate-800/90 backdrop-blur-sm rounded-xl p-6 text-white border border-slate-700/50">
        <div className="flex flex-col items-center justify-center text-slate-400 py-8">
          <Info className="w-12 h-12 mb-3 opacity-30" />
          <p className="text-sm text-center">点击或悬停节点</p>
          <p className="text-xs text-center mt-1 text-slate-500">查看详细信息</p>
        </div>
      </div>
    );
  }

  const formatStars = (stars: number) => {
    if (stars >= 1000000) {
      return `${(stars / 1000000).toFixed(1)}M`;
    } else if (stars >= 1000) {
      return `${(stars / 1000).toFixed(1)}K`;
    }
    return stars.toString();
  };

  const isPinned = !!selectedNode;

  return (
    <div className="bg-slate-800/90 backdrop-blur-sm rounded-xl p-5 text-white border border-slate-700/50 relative">
      {isPinned && (
        <button
          onClick={() => setSelectedNode(null)}
          className="absolute top-3 right-3 p-1.5 rounded-lg hover:bg-slate-700 transition-colors"
        >
          <X className="w-4 h-4 text-slate-400" />
        </button>
      )}

      {/* 节点头部 */}
      <div className="flex items-center gap-3 mb-4">
        <div
          className="w-14 h-14 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg"
          style={{
            backgroundColor: NODE_COLORS[displayNode.type],
            boxShadow: `0 4px 20px ${NODE_COLORS[displayNode.type]}40`,
          }}
        >
          {displayNode.name.charAt(0)}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-lg truncate">{displayNode.name}</h3>
          <span
            className="inline-block text-xs px-2 py-0.5 rounded-full font-medium"
            style={{
              backgroundColor: NODE_COLORS[displayNode.type] + '30',
              color: NODE_COLORS[displayNode.type],
            }}
          >
            {NODE_TYPE_LABELS[displayNode.type]}
          </span>
        </div>
      </div>

      {/* 描述 */}
      <p className="text-sm text-slate-300 mb-3 leading-relaxed">
        {displayNode.description}
      </p>

      {/* 4层嵌套分类路径 */}
      {displayNode.domain && (
        <div className="mb-4 p-3 rounded-lg bg-slate-900/50 border border-slate-700/30">
          <div className="flex items-center gap-1.5 text-slate-400 mb-2">
            <Layers className="w-3.5 h-3.5" />
            <span className="text-xs uppercase tracking-wider font-semibold">分类层级（4层嵌套）</span>
          </div>
          <div className="flex flex-wrap items-center gap-1 text-xs">
            {getCategoryPath(displayNode.domain).map((name, idx) => (
              <React.Fragment key={idx}>
                <span
                  className="px-2 py-1 rounded font-medium"
                  style={{
                    backgroundColor: getDomainColor(displayNode.domain!) + (idx === 0 ? '30' : '20'),
                    color: getDomainColor(displayNode.domain!),
                  }}
                >
                  {name}
                </span>
                {idx < getCategoryPath(displayNode.domain).length - 1 && (
                  <span className="text-slate-600">›</span>
                )}
              </React.Fragment>
            ))}
            <span className="text-slate-600">›</span>
            <span className="px-2 py-1 rounded bg-slate-700/50 text-slate-300">
              {NODE_TYPE_LABELS[displayNode.type]}
            </span>
            <span className="text-slate-600">›</span>
            <span className="px-2 py-1 rounded bg-slate-800/50 text-slate-400">
              {displayNode.name}
            </span>
          </div>
        </div>
      )}

      {/* 统计信息 */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-700/30">
          <div className="flex items-center gap-1.5 text-slate-400 mb-1">
            <Star className="w-3.5 h-3.5" />
            <span className="text-xs">Stars</span>
          </div>
          <div className="text-lg font-bold text-yellow-400">
            {formatStars(displayNode.stars)}
          </div>
        </div>
        <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-700/30">
          <div className="flex items-center gap-1.5 text-slate-400 mb-1">
            <GitBranch className="w-3.5 h-3.5" />
            <span className="text-xs">关联</span>
          </div>
          <div className="text-lg font-bold text-blue-400">
            {relatedInfo.related.length}
          </div>
        </div>
      </div>

      {/* 定位 + GitHub链接 */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setFocusNode(displayNode)}
          className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg border border-cyan-500/40 bg-cyan-500/5 hover:bg-cyan-500/15 hover:border-cyan-400/60 transition-all text-sm font-medium font-mono text-cyan-300"
          title="定位到此节点"
        >
          <Crosshair className="w-4 h-4" />
          定位
        </button>
        <a
          href={displayNode.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 flex-1 py-2.5 rounded-lg border border-slate-600 bg-slate-800/50 hover:bg-slate-700/50 hover:border-slate-500 transition-all text-sm font-medium text-slate-300"
        >
          <Link2 className="w-4 h-4" />
          GitHub
        </a>
      </div>

      {/* 关联节点列表 */}
      {relatedInfo.related.length > 0 && (
        <div className="border-t border-slate-700 pt-4">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-4 h-4 text-purple-400" />
            <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">
              关联资源 ({relatedInfo.related.length})
            </span>
          </div>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {relatedInfo.outgoing.map(({ node, edge }, i) => (
              <div
                key={`out-${i}`}
                className="flex items-center gap-2 p-2 rounded-lg bg-slate-900/40 hover:bg-slate-900/70 transition-colors"
              >
                <div
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ backgroundColor: NODE_COLORS[node.type] }}
                />
                <span className="text-sm text-slate-200 flex-1 truncate">{node.name}</span>
                <span className="text-xs text-slate-500 px-1.5 py-0.5 rounded bg-slate-800">
                  {EDGE_TYPE_LABELS[edge.type]}
                </span>
              </div>
            ))}
            {relatedInfo.incoming.map(({ node, edge }, i) => (
              <div
                key={`in-${i}`}
                className="flex items-center gap-2 p-2 rounded-lg bg-slate-900/40 hover:bg-slate-900/70 transition-colors"
              >
                <div
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ backgroundColor: NODE_COLORS[node.type] }}
                />
                <span className="text-sm text-slate-200 flex-1 truncate">{node.name}</span>
                <span className="text-xs text-slate-500 px-1.5 py-0.5 rounded bg-slate-800">
                  被{EDGE_TYPE_LABELS[edge.type]}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {!isPinned && (
        <div className="mt-4 pt-3 border-t border-slate-700/50">
          <p className="text-xs text-slate-500 text-center">点击节点固定查看</p>
        </div>
      )}
    </div>
  );
};

export default NodeInfoPanel;
