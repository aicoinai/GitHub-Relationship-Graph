import React, { useState, useRef, useEffect } from 'react';
import { useGraphStore } from '../store/graphStore';
import { NODE_COLORS, GraphNode } from '../types/graph';
import { getCategoryPath } from '../utils/categoryClassifier';
import { Search, X, Star } from 'lucide-react';

const SearchBar: React.FC = () => {
  const { searchQuery, setSearchQuery, searchResults, setSelectedNode, setFocusNode } = useGraphStore();
  const [showResults, setShowResults] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const formatStars = (stars: number) => {
    if (stars >= 1000) return `${(stars / 1000).toFixed(1)}K`;
    return stars.toString();
  };

  // 获取4层嵌套分类的L1名称（如"前端开发"）
  const getL1Name = (node: GraphNode) => {
    if (!node.domain) return node.category || '';
    const path = getCategoryPath(node.domain);
    return path[1] || path[0] || node.category || '';
  };

  const handleSelect = (node: GraphNode) => {
    setSelectedNode(node);
    setFocusNode(node);
    setSearchQuery('');
    setShowResults(false);
    inputRef.current?.blur();
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setShowResults(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
        <input
          ref={inputRef}
          type="text"
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setShowResults(true);
          }}
          onFocus={() => setShowResults(true)}
          placeholder="搜索项目、框架、语言..."
          className="w-full pl-9 pr-9 py-2.5 rounded-lg bg-slate-900/80 border border-slate-700/50 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-all"
        />
        {searchQuery && (
          <button
            onClick={() => {
              setSearchQuery('');
              inputRef.current?.focus();
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 rounded hover:bg-slate-700 transition-colors"
          >
            <X className="w-4 h-4 text-slate-400" />
          </button>
        )}
      </div>

      {/* 搜索结果下拉 */}
      {showResults && searchResults.length > 0 && (
        <div className="absolute top-full mt-2 left-0 right-0 max-h-80 overflow-y-auto bg-slate-800/95 backdrop-blur-md rounded-lg border border-slate-700/50 shadow-2xl z-50">
          {searchResults.slice(0, 20).map((node) => (
            <button
              key={node.id}
              onClick={() => handleSelect(node)}
              className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-slate-700/50 transition-colors text-left border-b border-slate-700/30 last:border-0"
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                style={{ backgroundColor: NODE_COLORS[node.type] }}
              >
                {node.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-white truncate">{node.name}</span>
                  <span className="text-xs text-slate-500 flex-shrink-0">{getL1Name(node)}</span>
                </div>
                <p className="text-xs text-slate-400 truncate">{node.description}</p>
              </div>
              <div className="flex items-center gap-1 text-xs text-yellow-400 flex-shrink-0">
                <Star className="w-3 h-3 fill-current" />
                {formatStars(node.stars)}
              </div>
            </button>
          ))}
        </div>
      )}

      {showResults && searchQuery && searchResults.length === 0 && (
        <div className="absolute top-full mt-2 left-0 right-0 bg-slate-800/95 backdrop-blur-md rounded-lg border border-slate-700/50 shadow-2xl z-50 p-4 text-center">
          <p className="text-sm text-slate-400">未找到匹配的项目</p>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
