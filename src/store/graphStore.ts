import { create } from 'zustand';
import { GraphNode, GraphEdge, FilterState, NodeType, EdgeType, ColorTheme, DEFAULT_THEME } from '../types/graph';
import { mockNodes, mockEdges } from '../data/mockData';
import { classifyNodes } from '../utils/categoryClassifier';

// 应用4层嵌套分类
const classifiedNodes = classifyNodes(mockNodes);

interface GraphStore {
  nodes: GraphNode[];
  edges: GraphEdge[];
  filters: FilterState;
  // 4层嵌套分类筛选 - domain格式: "software/frontend/frontend-framework/react-eco"
  domainFilters: Record<string, boolean>;
  collapsedDomains: Record<string, boolean>;
  selectedNode: GraphNode | null;
  hoveredNode: GraphNode | null;
  focusNode: GraphNode | null;
  is3D: boolean;
  forceStrength: number;
  nodeSizeScale: number;
  fontSizeScale: number;
  searchQuery: string;
  searchResults: GraphNode[];
  theme: ColorTheme;
  
  setFilters: (filters: Partial<FilterState>) => void;
  toggleNodeType: (type: NodeType) => void;
  toggleEdgeType: (type: EdgeType) => void;
  toggleDomain: (domain: string) => void;
  toggleDomainCollapse: (domain: string) => void;
  setSelectedNode: (node: GraphNode | null) => void;
  setHoveredNode: (node: GraphNode | null) => void;
  setFocusNode: (node: GraphNode | null) => void;
  toggleDimension: () => void;
  setForceStrength: (strength: number) => void;
  setNodeSizeScale: (scale: number) => void;
  setFontSizeScale: (scale: number) => void;
  setSearchQuery: (query: string) => void;
  setTheme: (theme: Partial<ColorTheme>) => void;
  resetTheme: () => void;
  
  filteredNodes: () => GraphNode[];
  filteredEdges: () => GraphEdge[];
  topNodes: (limit?: number) => GraphNode[];
}

const initialFilters: FilterState = {
  nodeTypes: {
    project: true,
    framework: true,
    language: true,
    compiler: true,
    tool: true,
    library: true,
    platform: true,
  },
  edgeTypes: {
    uses: true,
    builtWith: true,
    related: true,
    dependsOn: true,
    extends: true,
  },
};

// 初始化domain筛选 - 全部启用（覆盖4层嵌套的所有层级路径）
const initialDomainFilters: Record<string, boolean> = {};
const allDomainPaths = new Set<string>();
classifiedNodes.forEach((n) => {
  if (n.domain) {
    // 添加所有层级的路径：大类 / 大类/L1 / 大类/L1/L2 / 大类/L1/L2/L3
    const parts = n.domain.split('/');
    for (let i = 1; i <= parts.length; i++) {
      allDomainPaths.add(parts.slice(0, i).join('/'));
    }
  }
});
allDomainPaths.forEach((d) => { initialDomainFilters[d] = true; });

export const useGraphStore = create<GraphStore>((set, get) => ({
  nodes: classifiedNodes,
  edges: mockEdges,
  filters: initialFilters,
  domainFilters: initialDomainFilters,
  collapsedDomains: {},
  selectedNode: null,
  hoveredNode: null,
  focusNode: null,
  is3D: false,
  forceStrength: 1,
  nodeSizeScale: 1,
  fontSizeScale: 1,
  searchQuery: '',
  searchResults: [],
  theme: { ...DEFAULT_THEME },
  
  setFilters: (filters) => set((state) => ({
    filters: {
      nodeTypes: { ...state.filters.nodeTypes, ...filters.nodeTypes },
      edgeTypes: { ...state.filters.edgeTypes, ...filters.edgeTypes },
    },
  })),
  
  toggleNodeType: (type) => set((state) => ({
    filters: {
      ...state.filters,
      nodeTypes: {
        ...state.filters.nodeTypes,
        [type]: !state.filters.nodeTypes[type],
      },
    },
  })),
  
  toggleEdgeType: (type) => set((state) => ({
    filters: {
      ...state.filters,
      edgeTypes: {
        ...state.filters.edgeTypes,
        [type]: !state.filters.edgeTypes[type],
      },
    },
  })),

  toggleDomain: (domain) => set((state) => ({
    domainFilters: {
      ...state.domainFilters,
      [domain]: !state.domainFilters[domain],
    },
  })),

  toggleDomainCollapse: (domain) => set((state) => ({
    collapsedDomains: {
      ...state.collapsedDomains,
      [domain]: !state.collapsedDomains[domain],
    },
  })),
  
  setSelectedNode: (node) => set({ selectedNode: node }),
  
  setHoveredNode: (node) => set({ hoveredNode: node }),
  
  setFocusNode: (node) => set({ focusNode: node }),
  
  toggleDimension: () => set((state) => ({ is3D: !state.is3D })),
  
  setForceStrength: (strength) => set({ forceStrength: strength }),
  
  setNodeSizeScale: (scale) => set({ nodeSizeScale: scale }),

  setFontSizeScale: (scale) => set({ fontSizeScale: scale }),

  setSearchQuery: (query) => {
    const { nodes } = get();
    const results = query
      ? nodes
          .filter((n) => 
            n.name.toLowerCase().includes(query.toLowerCase()) ||
            n.description.toLowerCase().includes(query.toLowerCase()) ||
            (n.category || '').toLowerCase().includes(query.toLowerCase())
          )
          .sort((a, b) => b.stars - a.stars)
      : [];
    set({ searchQuery: query, searchResults: results });
  },

  setTheme: (partial) => set((state) => ({
    theme: {
      ...state.theme,
      ...partial,
      nodeColors: { ...state.theme.nodeColors, ...(partial.nodeColors || {}) },
      edgeColors: { ...state.theme.edgeColors, ...(partial.edgeColors || {}) },
    },
  })),

  resetTheme: () => set({ theme: { ...DEFAULT_THEME } }),
  
  filteredNodes: () => {
    const { nodes, filters, domainFilters } = get();
    return nodes.filter((node) => {
      if (!filters.nodeTypes[node.type]) return false;
      // 检查4层嵌套domain筛选：任一层级关闭则隐藏
      if (node.domain) {
        const parts = node.domain.split('/');
        for (let i = 1; i <= parts.length; i++) {
          const path = parts.slice(0, i).join('/');
          if (domainFilters[path] === false) return false;
        }
      }
      return true;
    });
  },
  
  filteredEdges: () => {
    const { edges, filters, filteredNodes } = get();
    const validNodeIds = new Set(filteredNodes().map((n) => n.id));
    return edges.filter(
      (edge) =>
        filters.edgeTypes[edge.type] &&
        validNodeIds.has(edge.source) &&
        validNodeIds.has(edge.target)
    );
  },

  topNodes: (limit = 10) => {
    const { filteredNodes } = get();
    return [...filteredNodes()].sort((a, b) => b.stars - a.stars).slice(0, limit);
  },
}));
