import React from 'react';
import { NODE_TYPE_LABELS, EDGE_TYPE_LABELS, NodeType, EdgeType, CATEGORY_TREE } from '../types/graph';
import { useGraphStore } from '../store/graphStore';

const Legend: React.FC = () => {
  const { theme } = useGraphStore();
  const nodeTypes: NodeType[] = ['project', 'framework', 'language', 'compiler', 'tool', 'library', 'platform'];
  const edgeTypes: EdgeType[] = ['uses', 'builtWith', 'related', 'dependsOn', 'extends'];

  return (
    <div
      className="absolute bottom-4 right-4 rounded-xl p-3 border max-w-xs backdrop-blur-sm"
      style={{ background: theme.panelBackground + 'e6', borderColor: theme.panelBorder + '50' }}
    >
      <div className="space-y-2">
        <div className="text-xs uppercase tracking-wider font-semibold mb-1" style={{ color: theme.textSecondary }}>
          图例
        </div>

        {/* 4层嵌套大类 */}
        <div className="border-b pb-2 mb-2" style={{ borderColor: theme.panelBorder + '30' }}>
          <div className="text-xs font-medium mb-1.5" style={{ color: theme.textSecondary }}>
            大类（4层嵌套）
          </div>
          <div className="grid grid-cols-1 gap-y-1">
            {CATEGORY_TREE.map((domain) => (
              <div key={domain.id} className="flex items-center gap-1.5">
                <div
                  className="w-2.5 h-2.5 rounded flex-shrink-0"
                  style={{ backgroundColor: domain.color }}
                />
                <span className="text-xs" style={{ color: theme.textColor + 'cc' }}>{domain.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 节点类型 */}
        <div>
          <div className="text-xs font-medium mb-1.5" style={{ color: theme.textSecondary }}>
            节点类型
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
            {nodeTypes.map((type) => (
              <div key={type} className="flex items-center gap-1.5">
                <div
                  className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                  style={{ backgroundColor: theme.nodeColors[type] }}
                />
                <span className="text-xs" style={{ color: theme.textColor + 'cc' }}>{NODE_TYPE_LABELS[type]}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t pt-2 mt-2" style={{ borderColor: theme.panelBorder + '50' }}>
          <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
            {edgeTypes.map((type) => (
              <div key={type} className="flex items-center gap-1.5">
                <div
                  className="w-4 h-0.5 rounded-full flex-shrink-0"
                  style={{ backgroundColor: theme.edgeColors[type] }}
                />
                <span className="text-xs" style={{ color: theme.textColor + 'cc' }}>{EDGE_TYPE_LABELS[type]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Legend;
