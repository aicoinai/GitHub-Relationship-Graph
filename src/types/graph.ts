export type NodeType = 'project' | 'framework' | 'language' | 'compiler' | 'tool' | 'library' | 'platform';

export type EdgeType = 'uses' | 'builtWith' | 'related' | 'dependsOn' | 'extends';

// ========== 4层嵌套分类体系 ==========
// 大类(Domain) → L1(Category) → L2(Subcategory) → L3(Group) → 节点(Node)
// 每个大类内部至少包含4层嵌套

export interface CategoryLevel4 {
  id: string;
  name: string;
  level: 4;
}

export interface CategoryLevel3 {
  id: string;
  name: string;
  level: 3;
  children: CategoryLevel4[];
}

export interface CategoryLevel2 {
  id: string;
  name: string;
  level: 2;
  children: CategoryLevel3[];
}

export interface CategoryLevel1 {
  id: string;
  name: string;
  level: 1;
  color: string;
  children: CategoryLevel2[];
}

// 4层嵌套分类树
export const CATEGORY_TREE: CategoryLevel1[] = [
  {
    id: 'software',
    name: '软件开发',
    level: 1,
    color: '#00d4ff',
    children: [
      {
        id: 'frontend',
        name: '前端开发',
        level: 2,
        children: [
          {
            id: 'frontend-framework',
            name: '框架',
            level: 3,
            children: [
              { id: 'react-eco', name: 'React生态', level: 4 },
              { id: 'vue-eco', name: 'Vue生态', level: 4 },
              { id: 'angular-eco', name: 'Angular生态', level: 4 },
              { id: 'svelte-eco', name: 'Svelte生态', level: 4 },
              { id: 'other-fw', name: '其他框架', level: 4 },
            ],
          },
          {
            id: 'ui-library',
            name: 'UI组件库',
            level: 3,
            children: [
              { id: 'react-ui', name: 'React组件库', level: 4 },
              { id: 'vue-ui', name: 'Vue组件库', level: 4 },
              { id: 'rn-ui', name: 'RN组件库', level: 4 },
            ],
          },
          {
            id: 'css-tool',
            name: 'CSS工具',
            level: 3,
            children: [
              { id: 'atomic-css', name: '原子化CSS', level: 4 },
              { id: 'preprocessor', name: '预处理器', level: 4 },
              { id: 'css-in-js', name: 'CSS-in-JS', level: 4 },
              { id: 'post-css', name: '后处理器', level: 4 },
            ],
          },
          {
            id: 'state-management',
            name: '状态管理',
            level: 3,
            children: [
              { id: 'global-state', name: '全局状态', level: 4 },
              { id: 'atomic-state', name: '原子状态', level: 4 },
              { id: 'state-machine', name: '状态机', level: 4 },
              { id: 'vue-state', name: 'Vue状态', level: 4 },
              { id: 'data-fetch', name: '数据获取', level: 4 },
            ],
          },
          {
            id: 'animation',
            name: '动画库',
            level: 3,
            children: [
              { id: 'react-anim', name: 'React动画', level: 4 },
              { id: 'general-anim', name: '通用动画', level: 4 },
            ],
          },
        ],
      },
      {
        id: 'backend',
        name: '后端开发',
        level: 2,
        children: [
          {
            id: 'web-framework',
            name: 'Web框架',
            level: 3,
            children: [
              { id: 'node-fw', name: 'Node.js框架', level: 4 },
              { id: 'python-fw', name: 'Python框架', level: 4 },
              { id: 'go-fw', name: 'Go框架', level: 4 },
              { id: 'rust-fw', name: 'Rust框架', level: 4 },
              { id: 'php-fw', name: 'PHP框架', level: 4 },
              { id: 'java-fw', name: 'Java框架', level: 4 },
              { id: 'ruby-fw', name: 'Ruby框架', level: 4 },
              { id: 'elixir-fw', name: 'Elixir框架', level: 4 },
            ],
          },
          {
            id: 'orm',
            name: 'ORM和数据层',
            level: 3,
            children: [
              { id: 'ts-orm', name: 'TypeScript ORM', level: 4 },
              { id: 'python-orm', name: 'Python ORM', level: 4 },
              { id: 'rust-orm', name: 'Rust ORM', level: 4 },
              { id: 'go-orm', name: 'Go ORM', level: 4 },
              { id: 'java-orm', name: 'Java ORM', level: 4 },
              { id: 'ruby-orm', name: 'Ruby ORM', level: 4 },
              { id: 'mongo-odm', name: 'MongoDB ODM', level: 4 },
            ],
          },
          {
            id: 'api-tool',
            name: 'API工具',
            level: 3,
            children: [
              { id: 'graphql-tool', name: 'GraphQL', level: 4 },
            ],
          },
        ],
      },
      {
        id: 'cross-platform',
        name: '跨平台开发',
        level: 2,
        children: [
          {
            id: 'mobile',
            name: '移动开发',
            level: 3,
            children: [
              { id: 'rn-eco', name: 'React Native生态', level: 4 },
              { id: 'cross-sdk', name: '跨平台SDK', level: 4 },
            ],
          },
          {
            id: 'desktop',
            name: '桌面开发',
            level: 3,
            children: [
              { id: 'electron-eco', name: 'Electron生态', level: 4 },
              { id: 'rust-desktop', name: 'Rust桌面', level: 4 },
            ],
          },
        ],
      },
      {
        id: 'game',
        name: '游戏开发',
        level: 2,
        children: [
          {
            id: 'game-engine',
            name: '游戏引擎',
            level: 3,
            children: [
              { id: '3d-engine', name: '3D引擎', level: 4 },
              { id: '2d-engine', name: '2D引擎', level: 4 },
            ],
          },
        ],
      },
      {
        id: 'applications',
        name: '应用软件',
        level: 2,
        children: [
          {
            id: 'communication',
            name: '通信协作',
            level: 3,
            children: [
              { id: 'chat-app', name: '聊天平台', level: 4 },
              { id: 'video-conf', name: '视频会议', level: 4 },
              { id: 'customer-svc', name: '客服系统', level: 4 },
            ],
          },
          {
            id: 'cms-app',
            name: '内容管理',
            level: 3,
            children: [
              { id: 'headless-cms', name: 'Headless CMS', level: 4 },
              { id: 'blog-platform', name: '博客平台', level: 4 },
              { id: 'wiki-app', name: '知识库Wiki', level: 4 },
            ],
          },
          {
            id: 'productivity',
            name: '项目办公',
            level: 3,
            children: [
              { id: 'project-mgmt', name: '项目管理', level: 4 },
              { id: 'crm-app', name: 'CRM系统', level: 4 },
              { id: 'schedule-app', name: '日程安排', level: 4 },
              { id: 'kanban-app', name: '看板工具', level: 4 },
            ],
          },
          {
            id: 'automation-app',
            name: '自动化',
            level: 3,
            children: [
              { id: 'workflow-engine', name: '工作流引擎', level: 4 },
              { id: 'task-runner', name: '任务运行器', level: 4 },
            ],
          },
          {
            id: 'media-app',
            name: '媒体应用',
            level: 3,
            children: [
              { id: 'media-server', name: '媒体服务器', level: 4 },
              { id: 'photo-app', name: '照片管理', level: 4 },
              { id: 'music-app', name: '音乐应用', level: 4 },
            ],
          },
          {
            id: 'note-app',
            name: '笔记知识',
            level: 3,
            children: [
              { id: 'knowledge-mgmt', name: '知识管理', level: 4 },
              { id: 'note-taking', name: '笔记应用', level: 4 },
              { id: 'memo-app', name: '备忘录', level: 4 },
            ],
          },
          {
            id: 'rss-app',
            name: 'RSS阅读',
            level: 3,
            children: [
              { id: 'rss-reader', name: 'RSS阅读器', level: 4 },
              { id: 'read-later', name: '稍后阅读', level: 4 },
            ],
          },
          {
            id: 'design-app',
            name: '设计工具',
            level: 3,
            children: [
              { id: 'whiteboard', name: '白板工具', level: 4 },
              { id: 'design-platform', name: '设计平台', level: 4 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'infrastructure',
    name: '基础设施',
    level: 1,
    color: '#ff6b1a',
    children: [
      {
        id: 'devops',
        name: 'DevOps',
        level: 2,
        children: [
          {
            id: 'container',
            name: '容器编排',
            level: 3,
            children: [
              { id: 'container-runtime', name: '容器运行时', level: 4 },
              { id: 'orchestration', name: '容器编排', level: 4 },
            ],
          },
          {
            id: 'monitoring',
            name: '监控运维',
            level: 3,
            children: [
              { id: 'monitor-sys', name: '监控系统', level: 4 },
              { id: 'infra-auto', name: '基础设施自动化', level: 4 },
              { id: 'smart-home', name: '智能家居', level: 4 },
            ],
          },
          {
            id: 'web-server',
            name: 'Web服务器',
            level: 3,
            children: [
              { id: 'classic-server', name: '传统服务器', level: 4 },
              { id: 'modern-server', name: '现代服务器', level: 4 },
            ],
          },
        ],
      },
      {
        id: 'database',
        name: '数据库',
        level: 2,
        children: [
          {
            id: 'sql-db',
            name: '关系数据库',
            level: 3,
            children: [
              { id: 'enterprise-db', name: '企业级', level: 4 },
              { id: 'embedded-db', name: '嵌入式', level: 4 },
            ],
          },
          {
            id: 'nosql-db',
            name: 'NoSQL数据库',
            level: 3,
            children: [
              { id: 'doc-db', name: '文档数据库', level: 4 },
              { id: 'in-mem-db', name: '内存数据库', level: 4 },
            ],
          },
          {
            id: 'db-platform',
            name: '数据库平台',
            level: 3,
            children: [
              { id: 'baas', name: 'BaaS平台', level: 4 },
              { id: 'serverless-db', name: 'Serverless', level: 4 },
            ],
          },
        ],
      },
      {
        id: 'runtime',
        name: '运行时和编译器',
        level: 2,
        children: [
          {
            id: 'js-runtime',
            name: 'JS运行时',
            level: 3,
            children: [
              { id: 'v8-engine', name: 'V8引擎', level: 4 },
              { id: 'node-eco', name: 'Node生态', level: 4 },
            ],
          },
          {
            id: 'compiler',
            name: '编译器',
            level: 3,
            children: [
              { id: 'rust-compiler', name: 'Rust编译器', level: 4 },
              { id: 'universal-compiler', name: '通用编译器', level: 4 },
              { id: 'vm', name: '虚拟机', level: 4 },
            ],
          },
          {
            id: 'language',
            name: '编程语言',
            level: 3,
            children: [
              { id: 'frontend-lang', name: '前端语言', level: 4 },
              { id: 'system-lang', name: '系统语言', level: 4 },
              { id: 'backend-lang', name: '后端语言', level: 4 },
              { id: 'mobile-lang', name: '移动语言', level: 4 },
              { id: 'other-lang', name: '其他语言', level: 4 },
            ],
          },
        ],
      },
      {
        id: 'security',
        name: '安全',
        level: 2,
        children: [
          {
            id: 'crypto',
            name: '加密认证',
            level: 3,
            children: [
              { id: 'crypto-lib', name: '加密库', level: 4 },
              { id: 'auth', name: '认证', level: 4 },
              { id: 'cert', name: '证书', level: 4 },
              { id: 'pwd-mgr', name: '密码管理', level: 4 },
            ],
          },
        ],
      },
      {
        id: 'storage',
        name: '存储',
        level: 2,
        children: [
          {
            id: 'file-sync',
            name: '文件同步',
            level: 3,
            children: [
              { id: 'cloud-storage', name: '云存储', level: 4 },
              { id: 'sync-tool', name: '同步工具', level: 4 },
              { id: 'file-mgr', name: '文件管理', level: 4 },
            ],
          },
          {
            id: 'object-storage',
            name: '对象存储',
            level: 3,
            children: [
              { id: 's3-compatible', name: 'S3兼容', level: 4 },
            ],
          },
        ],
      },
      {
        id: 'network',
        name: '网络',
        level: 2,
        children: [
          {
            id: 'proxy',
            name: '代理',
            level: 3,
            children: [
              { id: 'reverse-proxy', name: '反向代理', level: 4 },
              { id: 'tunnel', name: '隧道穿透', level: 4 },
              { id: 'proxy-tool', name: '代理工具', level: 4 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'data-ai',
    name: '数据与AI',
    level: 1,
    color: '#b537f2',
    children: [
      {
        id: 'ai-ml',
        name: 'AI/ML',
        level: 2,
        children: [
          {
            id: 'ml-framework',
            name: 'ML框架',
            level: 3,
            children: [
              { id: 'deep-learning', name: '深度学习', level: 4 },
              { id: 'data-science', name: '数据科学', level: 4 },
              { id: 'nlp', name: 'NLP', level: 4 },
              { id: 'notebook', name: '笔记本', level: 4 },
              { id: 'ml-viz', name: 'ML可视化', level: 4 },
            ],
          },
          {
            id: 'llm',
            name: '大语言模型',
            level: 3,
            children: [
              { id: 'local-llm', name: '本地LLM', level: 4 },
              { id: 'llm-api', name: 'LLM API', level: 4 },
            ],
          },
          {
            id: 'cv',
            name: '计算机视觉',
            level: 3,
            children: [
              { id: 'cv-lib', name: 'CV库', level: 4 },
              { id: 'img-gen', name: '图像生成', level: 4 },
            ],
          },
          {
            id: 'llm-app',
            name: 'LLM应用',
            level: 3,
            children: [
              { id: 'llm-ui', name: 'LLM界面', level: 4 },
              { id: 'llm-platform', name: 'LLM平台', level: 4 },
            ],
          },
        ],
      },
      {
        id: 'visualization',
        name: '数据可视化',
        level: 2,
        children: [
          {
            id: 'chart',
            name: '图表库',
            level: 3,
            children: [
              { id: 'general-chart', name: '通用图表', level: 4 },
              { id: 'bi-tool', name: 'BI工具', level: 4 },
            ],
          },
          {
            id: '3d-render',
            name: '3D渲染',
            level: 3,
            children: [
              { id: 'webgl-render', name: 'WebGL', level: 4 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'tools',
    name: '工具与效率',
    level: 1,
    color: '#00e5ff',
    children: [
      {
        id: 'build',
        name: '构建工具',
        level: 2,
        children: [
          {
            id: 'bundler',
            name: '打包器',
            level: 3,
            children: [
              { id: 'js-bundler', name: 'JS打包', level: 4 },
              { id: 'rust-bundler', name: 'Rust打包', level: 4 },
            ],
          },
        ],
      },
      {
        id: 'cli',
        name: 'CLI工具',
        level: 2,
        children: [
          {
            id: 'terminal',
            name: '终端工具',
            level: 3,
            children: [
              { id: 'terminal-emulator', name: '终端模拟器', level: 4 },
              { id: 'prompt', name: '提示符', level: 4 },
              { id: 'sys-info', name: '系统信息', level: 4 },
            ],
          },
          {
            id: 'command-tool',
            name: '命令行工具',
            level: 3,
            children: [
              { id: 'file-tool', name: '文件工具', level: 4 },
              { id: 'git-tool', name: 'Git工具', level: 4 },
              { id: 'pkg-mgr', name: '包管理', level: 4 },
              { id: 'http-tool', name: 'HTTP工具', level: 4 },
              { id: 'js-util', name: 'JS工具库', level: 4 },
              { id: 'cli-dev', name: 'CLI开发', level: 4 },
            ],
          },
        ],
      },
      {
        id: 'testing',
        name: '测试工具',
        level: 2,
        children: [
          {
            id: 'unit-test',
            name: '单元测试',
            level: 3,
            children: [
              { id: 'js-test', name: 'JS测试', level: 4 },
              { id: 'test-helper', name: '测试辅助', level: 4 },
            ],
          },
          {
            id: 'e2e-test',
            name: 'E2E测试',
            level: 3,
            children: [
              { id: 'browser-test', name: '浏览器测试', level: 4 },
            ],
          },
        ],
      },
      {
        id: 'devtools',
        name: '开发工具',
        level: 2,
        children: [
          {
            id: 'editor',
            name: '编辑器',
            level: 3,
            children: [
              { id: 'ide', name: 'IDE', level: 4 },
              { id: 'text-editor', name: '编辑器', level: 4 },
              { id: 'lsp', name: '语言服务器', level: 4 },
            ],
          },
          {
            id: 'db-tool',
            name: '数据库工具',
            level: 3,
            children: [
              { id: 'db-gui', name: '数据库GUI', level: 4 },
              { id: 'db-admin', name: '数据库管理', level: 4 },
            ],
          },
          {
            id: 'download-tool',
            name: '下载工具',
            level: 3,
            children: [
              { id: 'bt-client', name: 'BT客户端', level: 4 },
              { id: 'downloader', name: '下载器', level: 4 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'knowledge',
    name: '知识与资源',
    level: 1,
    color: '#00ff88',
    children: [
      {
        id: 'education',
        name: '教育学习',
        level: 2,
        children: [
          {
            id: 'programming-edu',
            name: '编程教育',
            level: 3,
            children: [
              { id: 'course-platform', name: '课程平台', level: 4 },
              { id: 'algo-learning', name: '算法学习', level: 4 },
              { id: 'sys-design', name: '系统设计', level: 4 },
              { id: 'code-style', name: '代码规范', level: 4 },
              { id: 'real-project', name: '实战项目', level: 4 },
              { id: 'basics', name: '基础知识', level: 4 },
            ],
          },
          {
            id: 'interview',
            name: '面试准备',
            level: 3,
            children: [
              { id: 'interview-q', name: '面试题', level: 4 },
              { id: 'roadmap', name: '路线图', level: 4 },
            ],
          },
        ],
      },
      {
        id: 'resources',
        name: '资源合集',
        level: 2,
        children: [
          {
            id: 'awesome-list',
            name: 'Awesome列表',
            level: 3,
            children: [
              { id: 'general-res', name: '综合资源', level: 4 },
              { id: 'lang-res', name: '语言资源', level: 4 },
            ],
          },
          {
            id: 'api-collection',
            name: 'API合集',
            level: 3,
            children: [
              { id: 'public-api', name: '公共API', level: 4 },
            ],
          },
        ],
      },
      {
        id: 'docs',
        name: '文档站点',
        level: 2,
        children: [
          {
            id: 'doc-generator',
            name: '文档生成器',
            level: 3,
            children: [
              { id: 'js-doc-gen', name: 'JS生成器', level: 4 },
              { id: 'other-doc-gen', name: '其他生成器', level: 4 },
            ],
          },
        ],
      },
    ],
  },
];

export interface GraphNode {
  id: string;
  name: string;
  type: NodeType;
  stars: number;
  url: string;
  description: string;
  category?: string;
  // 4层嵌套分类路径（自动推断）格式: "domain/l1/l2/l3"
  domain?: string;
  subcategory?: string;
}

export interface GraphEdge {
  source: string;
  target: string;
  type: EdgeType;
  weight: number;
}

export interface FilterState {
  nodeTypes: {
    project: boolean;
    framework: boolean;
    language: boolean;
    compiler: boolean;
    tool: boolean;
    library: boolean;
    platform: boolean;
  };
  edgeTypes: {
    uses: boolean;
    builtWith: boolean;
    related: boolean;
    dependsOn: boolean;
    extends: boolean;
  };
}

export const NODE_COLORS: Record<NodeType, string> = {
  project: '#00d4ff',    // 电光蓝 - 赛博朋克蓝
  framework: '#b537f2',  // 霓虹紫 - 电光紫
  language: '#00ff88',   // 终端绿 - 矩阵绿
  compiler: '#ff6b1a',   // 霓虹橙 - 火焰橙
  tool: '#00e5ff',       // 电光青 - 数据流青
  library: '#ff2d92',    // 品红 - 霓虹粉
  platform: '#ffd700',   // 金黄 - 能量金
};

export const EDGE_COLORS: Record<EdgeType, string> = {
  uses: '#00ff88',       // 终端绿
  builtWith: '#00e5ff',  // 电光青
  related: '#ff2d92',    // 霓虹粉
  dependsOn: '#ffd700',  // 能量金
  extends: '#b537f2',    // 电光紫
};

export const NODE_TYPE_LABELS: Record<NodeType, string> = {
  project: '项目',
  framework: '框架',
  language: '语言',
  compiler: '编译器',
  tool: '工具',
  library: '库',
  platform: '平台',
};

export const EDGE_TYPE_LABELS: Record<EdgeType, string> = {
  uses: '使用',
  builtWith: '构建于',
  related: '相关',
  dependsOn: '依赖',
  extends: '扩展',
};

// 色彩主题配置
export interface ColorTheme {
  // 节点类型颜色
  nodeColors: Record<NodeType, string>;
  // 边类型颜色
  edgeColors: Record<EdgeType, string>;
  // 背景颜色
  backgroundColor: string;
  // 面板背景
  panelBackground: string;
  // 面板边框
  panelBorder: string;
  // 文字颜色
  textColor: string;
  // 次要文字
  textSecondary: string;
  // 高亮颜色
  highlightColor: string;
  // 网格线颜色
  gridColor: string;
  // 边透明度
  edgeOpacity: number;
  // 是否显示方向箭头
  showArrows: boolean;
  // 是否显示粒子流动
  showParticles: boolean;
  // 是否显示边关系标签
  showEdgeLabels: boolean;
  // 边标签颜色
  edgeLabelColor: string;
  // 边标签字号
  edgeLabelSize: number;
  // 边标签最小显示权重（权重>=此值才显示标签）
  edgeLabelMinWeight: number;
  // 是否显示节点标签
  showNodeLabels: boolean;
  // 节点标签颜色（独立于textColor）
  nodeLabelColor: string;
}

export const DEFAULT_THEME: ColorTheme = {
  nodeColors: { ...NODE_COLORS },
  edgeColors: { ...EDGE_COLORS },
  backgroundColor: '#050510',     // 深空黑 - 接近纯黑的赛博底色
  panelBackground: '#0a0a1a',     // 暗紫黑 - 面板背景
  panelBorder: '#1a1a3a',         // 暗紫边框
  textColor: '#e0e0ff',           // 冷白 - 主文字
  textSecondary: '#6a6a9a',       // 暗紫灰 - 次要文字
  highlightColor: '#00ff88',      // 终端绿 - 高亮
  gridColor: '#1a1a3a',           // 暗紫网格
  edgeOpacity: 0.7,
  showArrows: false,
  showParticles: true,            // 默认开启粒子流动
  showEdgeLabels: false,          // 默认不显示边标签
  edgeLabelColor: '#00e5ff',      // 电光青 - 边标签颜色
  edgeLabelSize: 9,               // 边标签字号
  edgeLabelMinWeight: 3,          // 权重>=3才显示边标签
  showNodeLabels: true,           // 默认显示节点标签
  nodeLabelColor: '#e0e0ff',      // 冷白 - 节点标签颜色
};

// 预设主题 - 极客风系列
export const PRESET_THEMES: { name: string; theme: Partial<ColorTheme> }[] = [
  {
    name: '赛博黑',
    theme: {
      backgroundColor: '#050510',
      panelBackground: '#0a0a1a',
      panelBorder: '#1a1a3a',
      gridColor: '#1a1a3a',
      highlightColor: '#00ff88',
    },
  },
  {
    name: '矩阵绿',
    theme: {
      backgroundColor: '#000a00',
      panelBackground: '#001a00',
      panelBorder: '#003300',
      gridColor: '#00ff88',
      highlightColor: '#00ff88',
    },
  },
  {
    name: '霓虹紫',
    theme: {
      backgroundColor: '#0a0014',
      panelBackground: '#14001e',
      panelBorder: '#2a0040',
      gridColor: '#b537f2',
      highlightColor: '#b537f2',
    },
  },
  {
    name: '赛博粉',
    theme: {
      backgroundColor: '#0a000a',
      panelBackground: '#1a0014',
      panelBorder: '#330028',
      gridColor: '#ff2d92',
      highlightColor: '#ff2d92',
    },
  },
  {
    name: '电光青',
    theme: {
      backgroundColor: '#000a0f',
      panelBackground: '#001a24',
      panelBorder: '#003340',
      gridColor: '#00e5ff',
      highlightColor: '#00e5ff',
    },
  },
  {
    name: '火焰橙',
    theme: {
      backgroundColor: '#0f0500',
      panelBackground: '#1a0a00',
      panelBorder: '#331400',
      gridColor: '#ff6b1a',
      highlightColor: '#ff6b1a',
    },
  },
  {
    name: '能量金',
    theme: {
      backgroundColor: '#0f0a00',
      panelBackground: '#1a1400',
      panelBorder: '#332800',
      gridColor: '#ffd700',
      highlightColor: '#ffd700',
    },
  },
];
