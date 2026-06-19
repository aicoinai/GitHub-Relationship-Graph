import React, { useMemo } from 'react';
import { useGraphStore } from '../store/graphStore';
import { NODE_COLORS, NODE_TYPE_LABELS, GraphNode } from '../types/graph';
import { getCategoryPath } from '../utils/categoryClassifier';
import { Trophy, Star, TrendingUp } from 'lucide-react';

const TopProjects: React.FC = () => {
  const { topNodes, setSelectedNode, filters } = useGraphStore();

  const topList = useMemo(() => topNodes(15), [topNodes, filters]);

  const formatStars = (stars: number) => {
    if (stars >= 1000000) return `${(stars / 1000000).toFixed(1)}M`;
    if (stars >= 1000) return `${(stars / 1000).toFixed(1)}K`;
    return stars.toString();
  };

  const handleSelect = (node: GraphNode) => {
    setSelectedNode(node);
  };

  // 获取4层嵌套分类的L1名称（如"前端开发"）
  const getL1Name = (node: GraphNode) => {
    if (!node.domain) return node.category || '';
    const path = getCategoryPath(node.domain);
    return path[1] || path[0] || node.category || '';
  };

  const getRankColor = (index: number) => {
    if (index === 0) return 'text-yellow-400';
    if (index === 1) return 'text-slate-300';
    if (index === 2) return 'text-orange-400';
    return 'text-slate-500';
  };

  return (
    <div className="bg-slate-800/90 backdrop-blur-sm rounded-xl p-4 space-y-3 text-white border border-slate-700/50">
      <div className="flex items-center gap-2">
        <Trophy className="w-5 h-5 text-yellow-400" />
        <h3 className="font-semibold text-sm">热门排行 TOP 15</h3>
      </div>

      <div className="space-y-1 max-h-96 overflow-y-auto pr-1">
        {topList.map((node, index) => (
          <button
            key={node.id}
            onClick={() => handleSelect(node)}
            className="w-full flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-700/40 transition-all group text-left"
          >
            {/* 排名 */}
            <span className={`text-sm font-bold w-5 text-center ${getRankColor(index)}`}>
              {index + 1}
            </span>

            {/* 类型色块 */}
            <div
              className="w-7 h-7 rounded-md flex items-center justify-center text-white font-bold text-xs flex-shrink-0 group-hover:scale-110 transition-transform"
              style={{ backgroundColor: NODE_COLORS[node.type] }}
            >
              {node.name.charAt(0)}
            </div>

            {/* 名称和类型 */}
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-white truncate group-hover:text-blue-300 transition-colors">
                {node.name}
              </div>
              <div className="text-xs text-slate-500">
                {NODE_TYPE_LABELS[node.type]} · {getL1Name(node)}
              </div>
            </div>

            {/* Stars */}
            <div className="flex items-center gap-1 text-xs text-yellow-400 flex-shrink-0">
              <Star className="w-3 h-3 fill-current" />
              <span className="font-semibold">{formatStars(node.stars)}</span>
            </div>
          </button>
        ))}
      </div>

      <div className="border-t border-slate-700/50 pt-2 flex items-center gap-2 text-xs text-slate-500">
        <TrendingUp className="w-3.5 h-3.5" />
        <span>按 GitHub Stars 排序</span>
      </div>
    </div>
  );
};

export default TopProjects;
