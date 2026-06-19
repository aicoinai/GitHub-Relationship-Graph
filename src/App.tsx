import React from 'react';
import Header from './components/Header';
import Graph2D from './components/Graph2D';
import Graph3D from './components/Graph3D';
import FilterPanel from './components/FilterPanel';
import ControlPanel from './components/ControlPanel';
import NodeInfoPanel from './components/NodeInfoPanel';
import Legend from './components/Legend';
import SearchBar from './components/SearchBar';
import TopProjects from './components/TopProjects';
import ColorSettings from './components/ColorSettings';
import { useGraphStore } from './store/graphStore';
import { GraphNode } from './types/graph';

const App: React.FC = () => {
  const { is3D, setSelectedNode, setHoveredNode, filteredNodes, filteredEdges, theme } = useGraphStore();

  const handleNodeClick = (node: GraphNode) => {
    setSelectedNode(node);
  };

  const handleNodeHover = (node: GraphNode | null) => {
    setHoveredNode(node);
  };

  const nodeCount = filteredNodes().length;
  const edgeCount = filteredEdges().length;

  return (
    <div className="min-h-screen" style={{ background: `linear-gradient(135deg, ${theme.backgroundColor}, ${theme.backgroundColor}dd)` }}>
      <Header />

      <main className="flex h-[calc(100vh-73px)]">
        {/* 左侧控制面板 */}
        <aside
          className="w-72 p-4 space-y-4 overflow-y-auto border-r"
          style={{ borderColor: theme.panelBorder + '50' }}
        >
          <SearchBar />
          <FilterPanel />
          <ControlPanel />
          <ColorSettings />
        </aside>

        {/* 中央图谱区域 */}
        <div className="flex-1 relative overflow-hidden">
          {/* 背景网格效果 */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `
                linear-gradient(${theme.gridColor}20 1px, transparent 1px),
                linear-gradient(90deg, ${theme.gridColor}20 1px, transparent 1px)
              `,
              backgroundSize: '40px 40px',
            }}
          />

          {/* 图谱画布 */}
          <div className="absolute inset-0">
            {is3D ? (
              <Graph3D onNodeClick={handleNodeClick} onNodeHover={handleNodeHover} />
            ) : (
              <Graph2D onNodeClick={handleNodeClick} onNodeHover={handleNodeHover} />
            )}
          </div>

          {/* 顶部状态栏 */}
          <div className="absolute top-4 left-4 flex items-center gap-3">
            <div
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg backdrop-blur-sm border"
              style={{ background: theme.panelBackground + 'cc', borderColor: theme.panelBorder + '50' }}
            >
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs font-medium" style={{ color: theme.textColor }}>
                {is3D ? '3D' : '2D'} 力导向图谱
              </span>
            </div>
            <div
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg backdrop-blur-sm border"
              style={{ background: theme.panelBackground + 'cc', borderColor: theme.panelBorder + '50' }}
            >
              <span className="text-xs" style={{ color: theme.textSecondary }}>节点</span>
              <span className="text-xs font-semibold" style={{ color: theme.highlightColor }}>{nodeCount}</span>
              <span className="text-xs" style={{ color: theme.textSecondary + '60' }}>|</span>
              <span className="text-xs" style={{ color: theme.textSecondary }}>关系</span>
              <span className="text-xs font-semibold" style={{ color: theme.edgeColors.related }}>{edgeCount}</span>
            </div>
          </div>

          {/* 底部提示 */}
          <div
            className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-4 px-4 py-2 rounded-lg backdrop-blur-sm border"
            style={{ background: theme.panelBackground + 'cc', borderColor: theme.panelBorder + '50' }}
          >
            <span className="text-xs" style={{ color: theme.textSecondary }}>
              {is3D ? '拖拽旋转 · 滚轮缩放 · 点击节点' : '拖拽节点 · 滚轮缩放 · 点击高亮'}
            </span>
          </div>

          {/* 图例 */}
          <Legend />
        </div>

        {/* 右侧详情面板 */}
        <aside
          className="w-80 p-4 space-y-4 overflow-y-auto border-l"
          style={{ borderColor: theme.panelBorder + '50' }}
        >
          <NodeInfoPanel />
          <TopProjects />
        </aside>
      </main>
    </div>
  );
};

export default App;
