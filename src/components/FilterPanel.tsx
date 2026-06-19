import React from 'react';
import { useGraphStore } from '../store/graphStore';
import { NODE_TYPE_LABELS, EDGE_TYPE_LABELS, NODE_COLORS, EDGE_COLORS, NodeType, EdgeType, CATEGORY_TREE } from '../types/graph';
import { Layers, Link, Check, ChevronRight, Folder, FolderOpen } from 'lucide-react';

const FilterPanel: React.FC = () => {
  const {
    filters,
    toggleNodeType,
    toggleEdgeType,
    toggleDomain,
    toggleDomainCollapse,
    domainFilters,
    collapsedDomains,
    nodes,
    edges,
  } = useGraphStore();

  const nodeTypes: NodeType[] = ['project', 'framework', 'language', 'compiler', 'tool', 'library', 'platform'];
  const edgeTypes: EdgeType[] = ['uses', 'builtWith', 'related', 'dependsOn', 'extends'];

  const getNodeCount = (type: NodeType) => nodes.filter((n) => n.type === type).length;
  const getEdgeCount = (type: EdgeType) => edges.filter((e) => e.type === type).length;

  // 获取分类路径下的节点数量
  // path格式: "domain" 或 "domain/l1" 或 "domain/l1/l2" 或 "domain/l1/l2/l3"
  const getPathCount = (path: string) => {
    return nodes.filter((n) => {
      if (!n.domain) return false;
      return n.domain === path || n.domain.startsWith(path + '/');
    }).length;
  };

  // 获取L3分组的节点数量
  const getLeafCount = (domain: string, l1: string, l2: string, l3: string) => {
    const fullPath = `${domain}/${l1}/${l2}/${l3}`;
    return nodes.filter((n) => n.domain === fullPath).length;
  };

  return (
    <div className="bg-slate-900/95 backdrop-blur-md rounded-lg p-4 space-y-4 text-white border border-slate-700/60 shadow-xl shadow-black/40 max-h-[calc(100vh-200px)] overflow-y-auto">
      <div className="flex items-center gap-2">
        <Layers className="w-4 h-4 text-cyan-400" />
        <h3 className="font-semibold text-xs uppercase tracking-widest text-slate-300">筛选设置</h3>
      </div>

      {/* 4层嵌套分类树筛选 */}
      <div className="space-y-2">
        <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">
          分类体系（4层嵌套）
        </div>
        <div className="space-y-0.5">
          {CATEGORY_TREE.map((domain) => {
            const domainKey = domain.id;
            const isCollapsed = collapsedDomains[domainKey];
            const domainCount = getPathCount(domainKey);
            const isEnabled = domainFilters[domainKey] !== false;

            return (
              <div key={domainKey}>
                {/* 大类 */}
                <div className="flex items-center">
                  <button
                    onClick={() => toggleDomainCollapse(domainKey)}
                    className="p-1 hover:bg-slate-700/50 rounded transition-colors"
                  >
                    <ChevronRight
                      className={`w-3 h-3 text-slate-400 transition-transform ${
                        !isCollapsed ? 'rotate-90' : ''
                      }`}
                    />
                  </button>
                  <label className="flex items-center gap-2 cursor-pointer group flex-1 p-1 rounded hover:bg-slate-700/30 transition-colors">
                    <input
                      type="checkbox"
                      checked={isEnabled}
                      onChange={() => toggleDomain(domainKey)}
                      className="sr-only"
                    />
                    <div
                      className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-all flex-shrink-0 ${
                        isEnabled ? 'border-transparent' : 'bg-slate-700 border-slate-600'
                      }`}
                      style={{ backgroundColor: isEnabled ? domain.color : undefined }}
                    >
                      {isEnabled && <Check className="w-2.5 h-2.5 text-white" />}
                    </div>
                    {isCollapsed ? (
                      <Folder className="w-3.5 h-3.5 flex-shrink-0" style={{ color: domain.color }} />
                    ) : (
                      <FolderOpen className="w-3.5 h-3.5 flex-shrink-0" style={{ color: domain.color }} />
                    )}
                    <span className="text-sm font-medium text-slate-200 group-hover:text-white flex-1">
                      {domain.name}
                    </span>
                    <span className="text-xs text-slate-500 bg-slate-700/50 px-1.5 py-0.5 rounded">
                      {domainCount}
                    </span>
                  </label>
                </div>

                {/* L1: 类别 */}
                {!isCollapsed && (
                  <div className="ml-4 space-y-0.5">
                    {domain.children.map((l1) => {
                      const l1Key = `${domainKey}/${l1.id}`;
                      const isL1Enabled = domainFilters[l1Key] !== false;
                      const l1Count = getPathCount(l1Key);
                      const isL1Collapsed = collapsedDomains[l1Key];

                      return (
                        <div key={l1Key}>
                          <div className="flex items-center">
                            <button
                              onClick={() => toggleDomainCollapse(l1Key)}
                              className="p-1 hover:bg-slate-700/50 rounded transition-colors"
                            >
                              <ChevronRight
                                className={`w-3 h-3 text-slate-500 transition-transform ${
                                  !isL1Collapsed ? 'rotate-90' : ''
                                }`}
                              />
                            </button>
                            <label className="flex items-center gap-2 cursor-pointer group flex-1 p-1 rounded hover:bg-slate-700/30 transition-colors">
                              <input
                                type="checkbox"
                                checked={isL1Enabled}
                                onChange={() => toggleDomain(l1Key)}
                                className="sr-only"
                              />
                              <div
                                className={`w-3.5 h-3.5 rounded border-2 flex items-center justify-center transition-all flex-shrink-0 ${
                                  isL1Enabled ? 'border-transparent' : 'bg-slate-700 border-slate-600'
                                }`}
                                style={{
                                  backgroundColor: isL1Enabled ? domain.color + 'cc' : undefined,
                                }}
                              >
                                {isL1Enabled && <Check className="w-2 h-2 text-white" />}
                              </div>
                              <span className="text-xs text-slate-300 group-hover:text-white flex-1">
                                {l1.name}
                              </span>
                              <span className="text-xs text-slate-500 bg-slate-700/30 px-1 py-0.5 rounded">
                                {l1Count}
                              </span>
                            </label>
                          </div>

                          {/* L2: 子类别 */}
                          {!isL1Collapsed && (
                            <div className="ml-4 space-y-0.5">
                              {l1.children.map((l2) => {
                                const l2Key = `${l1Key}/${l2.id}`;
                                const isL2Enabled = domainFilters[l2Key] !== false;
                                const l2Count = getPathCount(l2Key);
                                const isL2Collapsed = collapsedDomains[l2Key];

                                return (
                                  <div key={l2Key}>
                                    <div className="flex items-center">
                                      <button
                                        onClick={() => toggleDomainCollapse(l2Key)}
                                        className="p-1 hover:bg-slate-700/50 rounded transition-colors"
                                      >
                                        <ChevronRight
                                          className={`w-2.5 h-2.5 text-slate-500 transition-transform ${
                                            !isL2Collapsed ? 'rotate-90' : ''
                                          }`}
                                        />
                                      </button>
                                      <label className="flex items-center gap-2 cursor-pointer group flex-1 p-1 rounded hover:bg-slate-700/30 transition-colors">
                                        <input
                                          type="checkbox"
                                          checked={isL2Enabled}
                                          onChange={() => toggleDomain(l2Key)}
                                          className="sr-only"
                                        />
                                        <div
                                          className={`w-3 h-3 rounded border-2 flex items-center justify-center transition-all flex-shrink-0 ${
                                            isL2Enabled ? 'border-transparent' : 'bg-slate-700 border-slate-600'
                                          }`}
                                          style={{
                                            backgroundColor: isL2Enabled ? domain.color + '99' : undefined,
                                          }}
                                        >
                                          {isL2Enabled && <Check className="w-1.5 h-1.5 text-white" />}
                                        </div>
                                        <span className="text-xs text-slate-400 group-hover:text-white flex-1">
                                          {l2.name}
                                        </span>
                                        <span className="text-xs text-slate-600 px-1">
                                          {l2Count}
                                        </span>
                                      </label>
                                    </div>

                                    {/* L3: 分组（叶子节点） */}
                                    {!isL2Collapsed && (
                                      <div className="ml-4 space-y-0.5">
                                        {l2.children.map((l3) => {
                                          const leafCount = getLeafCount(domainKey, l1.id, l2.id, l3.id);
                                          if (leafCount === 0) return null;

                                          return (
                                            <div key={l3.id} className="flex items-center ml-3">
                                              <div
                                                className="w-2 h-2 rounded-full flex-shrink-0"
                                                style={{ backgroundColor: domain.color + '66' }}
                                              />
                                              <span className="text-xs text-slate-500 ml-2 flex-1">
                                                {l3.name}
                                              </span>
                                              <span className="text-xs text-slate-600 px-1">
                                                {leafCount}
                                              </span>
                                            </div>
                                          );
                                        })}
                                      </div>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 节点类型筛选 */}
      <div className="border-t border-slate-700 pt-3 space-y-2">
        <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">
          节点类型
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {nodeTypes.map((type) => (
            <label
              key={type}
              className="flex items-center gap-2 cursor-pointer group p-1.5 rounded-lg hover:bg-slate-700/30 transition-colors"
            >
              <input
                type="checkbox"
                checked={filters.nodeTypes[type]}
                onChange={() => toggleNodeType(type)}
                className="sr-only"
              />
              <div
                className={`w-4 h-4 rounded-md border-2 flex items-center justify-center transition-all flex-shrink-0 ${
                  filters.nodeTypes[type]
                    ? 'border-transparent'
                    : 'bg-slate-700 border-slate-600'
                }`}
                style={{
                  backgroundColor: filters.nodeTypes[type] ? NODE_COLORS[type] : undefined,
                }}
              >
                {filters.nodeTypes[type] && <Check className="w-2.5 h-2.5 text-white" />}
              </div>
              <span className="text-xs text-slate-300 group-hover:text-white transition-colors flex-1">
                {NODE_TYPE_LABELS[type]}
              </span>
              <span className="text-xs text-slate-500">
                {getNodeCount(type)}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* 关联类型筛选 */}
      <div className="border-t border-slate-700 pt-3 space-y-2">
        <div className="flex items-center gap-2">
          <Link className="w-4 h-4 text-purple-400" />
          <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">关联类型</span>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {edgeTypes.map((type) => (
            <label
              key={type}
              className="flex items-center gap-2 cursor-pointer group p-1.5 rounded-lg hover:bg-slate-700/30 transition-colors"
            >
              <input
                type="checkbox"
                checked={filters.edgeTypes[type]}
                onChange={() => toggleEdgeType(type)}
                className="sr-only"
              />
              <div
                className={`w-4 h-4 rounded-md border-2 flex items-center justify-center transition-all flex-shrink-0 ${
                  filters.edgeTypes[type]
                    ? 'border-transparent'
                    : 'bg-slate-700 border-slate-600'
                }`}
                style={{
                  backgroundColor: filters.edgeTypes[type] ? EDGE_COLORS[type] : undefined,
                }}
              >
                {filters.edgeTypes[type] && <Check className="w-2.5 h-2.5 text-white" />}
              </div>
              <span className="text-xs text-slate-300 group-hover:text-white transition-colors flex-1">
                {EDGE_TYPE_LABELS[type]}
              </span>
              <span className="text-xs text-slate-500">
                {getEdgeCount(type)}
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;
