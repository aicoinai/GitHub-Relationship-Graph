import type { GraphNode } from '../types/graph';

// ========== 4层嵌套分类映射 ==========
// 路径格式: "domain/l1/l2/l3" 例如 "software/frontend/frontend-framework/react-eco"

interface CategoryMapping {
  domain: string; // 完整路径 "software/frontend/frontend-framework/react-eco"
}

// 基于节点id的精确映射（4层路径）
const ID_RULES: Record<string, CategoryMapping> = {
  // ===== 软件开发 / 前端开发 / 框架 =====
  // React生态
  'react': { domain: 'software/frontend/frontend-framework/react-eco' },
  'nextjs': { domain: 'software/frontend/frontend-framework/react-eco' },
  'remix': { domain: 'software/frontend/frontend-framework/react-eco' },
  'gatsby': { domain: 'software/frontend/frontend-framework/react-eco' },
  // Vue生态
  'vue': { domain: 'software/frontend/frontend-framework/vue-eco' },
  'nuxt': { domain: 'software/frontend/frontend-framework/vue-eco' },
  // Angular生态
  'angular': { domain: 'software/frontend/frontend-framework/angular-eco' },
  // Svelte生态
  'svelte': { domain: 'software/frontend/frontend-framework/svelte-eco' },
  'sveltekit': { domain: 'software/frontend/frontend-framework/svelte-eco' },
  // 其他框架
  'solid': { domain: 'software/frontend/frontend-framework/other-fw' },
  'astro': { domain: 'software/frontend/frontend-framework/other-fw' },
  'qwik': { domain: 'software/frontend/frontend-framework/other-fw' },

  // ===== 软件开发 / 前端开发 / UI组件库 =====
  // React组件库
  'mui': { domain: 'software/frontend/ui-library/react-ui' },
  'antd': { domain: 'software/frontend/ui-library/react-ui' },
  'chakra': { domain: 'software/frontend/ui-library/react-ui' },
  'mantine': { domain: 'software/frontend/ui-library/react-ui' },
  'radix': { domain: 'software/frontend/ui-library/react-ui' },
  'shadcn': { domain: 'software/frontend/ui-library/react-ui' },
  'headlessui': { domain: 'software/frontend/ui-library/react-ui' },
  'storybook': { domain: 'software/frontend/ui-library/react-ui' },
  // Vue组件库
  'element-plus': { domain: 'software/frontend/ui-library/vue-ui' },
  'naive-ui': { domain: 'software/frontend/ui-library/vue-ui' },
  'vuetify': { domain: 'software/frontend/ui-library/vue-ui' },
  // RN组件库
  'native-base': { domain: 'software/frontend/ui-library/rn-ui' },

  // ===== 软件开发 / 前端开发 / CSS工具 =====
  // 原子化CSS
  'tailwind': { domain: 'software/frontend/css-tool/atomic-css' },
  'unocss': { domain: 'software/frontend/css-tool/atomic-css' },
  'windicss': { domain: 'software/frontend/css-tool/atomic-css' },
  // 预处理器
  'sass': { domain: 'software/frontend/css-tool/preprocessor' },
  'less': { domain: 'software/frontend/css-tool/preprocessor' },
  'stylus': { domain: 'software/frontend/css-tool/preprocessor' },
  // CSS-in-JS
  'emotion': { domain: 'software/frontend/css-tool/css-in-js' },
  'styled-components': { domain: 'software/frontend/css-tool/css-in-js' },
  // 后处理器
  'postcss': { domain: 'software/frontend/css-tool/post-css' },

  // ===== 软件开发 / 前端开发 / 状态管理 =====
  // 全局状态
  'redux': { domain: 'software/frontend/state-management/global-state' },
  'zustand': { domain: 'software/frontend/state-management/global-state' },
  'mobx': { domain: 'software/frontend/state-management/global-state' },
  // 原子状态
  'recoil': { domain: 'software/frontend/state-management/atomic-state' },
  'jotai': { domain: 'software/frontend/state-management/atomic-state' },
  'valtio': { domain: 'software/frontend/state-management/atomic-state' },
  // 状态机
  'xstate': { domain: 'software/frontend/state-management/state-machine' },
  // Vue状态
  'pinia': { domain: 'software/frontend/state-management/vue-state' },
  // 数据获取
  'tanstack-query': { domain: 'software/frontend/state-management/data-fetch' },
  'immer': { domain: 'software/frontend/state-management/data-fetch' },

  // ===== 软件开发 / 前端开发 / 动画库 =====
  // React动画
  'framer-motion': { domain: 'software/frontend/animation/react-anim' },
  'react-spring': { domain: 'software/frontend/animation/react-anim' },
  // 通用动画
  'gsap': { domain: 'software/frontend/animation/general-anim' },
  'animejs': { domain: 'software/frontend/animation/general-anim' },
  'lottie': { domain: 'software/frontend/animation/general-anim' },

  // ===== 软件开发 / 后端开发 / Web框架 =====
  // Node.js框架
  'express': { domain: 'software/backend/web-framework/node-fw' },
  'nestjs': { domain: 'software/backend/web-framework/node-fw' },
  'koa': { domain: 'software/backend/web-framework/node-fw' },
  'fastify': { domain: 'software/backend/web-framework/node-fw' },
  'hapi': { domain: 'software/backend/web-framework/node-fw' },
  'hono': { domain: 'software/backend/web-framework/node-fw' },
  // Python框架
  'fastapi': { domain: 'software/backend/web-framework/python-fw' },
  'flask': { domain: 'software/backend/web-framework/python-fw' },
  'django': { domain: 'software/backend/web-framework/python-fw' },
  'aiohttp': { domain: 'software/backend/web-framework/python-fw' },
  'tornado': { domain: 'software/backend/web-framework/python-fw' },
  'starlette': { domain: 'software/backend/web-framework/python-fw' },
  // Go框架
  'gin': { domain: 'software/backend/web-framework/go-fw' },
  'echo': { domain: 'software/backend/web-framework/go-fw' },
  'fiber': { domain: 'software/backend/web-framework/go-fw' },
  'chi': { domain: 'software/backend/web-framework/go-fw' },
  // Rust框架
  'actix': { domain: 'software/backend/web-framework/rust-fw' },
  'axum': { domain: 'software/backend/web-framework/rust-fw' },
  'rocket': { domain: 'software/backend/web-framework/rust-fw' },
  // PHP框架
  'laravel': { domain: 'software/backend/web-framework/php-fw' },
  'symfony': { domain: 'software/backend/web-framework/php-fw' },
  'codeigniter': { domain: 'software/backend/web-framework/php-fw' },
  // Java框架
  'spring-boot': { domain: 'software/backend/web-framework/java-fw' },
  // Ruby框架
  'rails': { domain: 'software/backend/web-framework/ruby-fw' },
  // Elixir框架
  'phoenix': { domain: 'software/backend/web-framework/elixir-fw' },

  // ===== 软件开发 / 后端开发 / ORM =====
  // TypeScript ORM
  'prisma': { domain: 'software/backend/orm/ts-orm' },
  'drizzle': { domain: 'software/backend/orm/ts-orm' },
  'typeorm': { domain: 'software/backend/orm/ts-orm' },
  'sequelize': { domain: 'software/backend/orm/ts-orm' },
  // Python ORM
  'sqlalchemy': { domain: 'software/backend/orm/python-orm' },
  // Rust ORM
  'diesel': { domain: 'software/backend/orm/rust-orm' },
  // Go ORM
  'gorm': { domain: 'software/backend/orm/go-orm' },
  // Java ORM
  'mybatis': { domain: 'software/backend/orm/java-orm' },
  'hibernate': { domain: 'software/backend/orm/java-orm' },
  // Ruby ORM
  'active-record': { domain: 'software/backend/orm/ruby-orm' },
  // MongoDB ODM
  'mongoose': { domain: 'software/backend/orm/mongo-odm' },

  // ===== 软件开发 / 后端开发 / API工具 =====
  'graphql': { domain: 'software/backend/api-tool/graphql-tool' },

  // ===== 软件开发 / 跨平台 / 移动开发 =====
  // React Native生态
  'react-native': { domain: 'software/cross-platform/mobile/rn-eco' },
  'expo': { domain: 'software/cross-platform/mobile/rn-eco' },
  // 跨平台SDK
  'ionic': { domain: 'software/cross-platform/mobile/cross-sdk' },
  'capacitor': { domain: 'software/cross-platform/mobile/cross-sdk' },

  // ===== 软件开发 / 跨平台 / 桌面开发 =====
  // Electron生态
  'electron': { domain: 'software/cross-platform/desktop/electron-eco' },
  'electron-builder': { domain: 'software/cross-platform/desktop/electron-eco' },
  // Rust桌面
  'tauri': { domain: 'software/cross-platform/desktop/rust-desktop' },
  'tauri-mobile': { domain: 'software/cross-platform/desktop/rust-desktop' },

  // ===== 软件开发 / 游戏开发 / 游戏引擎 =====
  // 3D引擎
  'godot': { domain: 'software/game/game-engine/3d-engine' },
  'unity': { domain: 'software/game/game-engine/3d-engine' },
  'unreal': { domain: 'software/game/game-engine/3d-engine' },
  'bevy': { domain: 'software/game/game-engine/3d-engine' },
  // 2D引擎
  'phaser': { domain: 'software/game/game-engine/2d-engine' },
  'pixijs': { domain: 'software/game/game-engine/2d-engine' },

  // ===== 基础设施 / DevOps / 容器编排 =====
  // 容器运行时
  'docker': { domain: 'infrastructure/devops/container/container-runtime' },
  // 容器编排
  'kubernetes': { domain: 'infrastructure/devops/container/orchestration' },
  'helm': { domain: 'infrastructure/devops/container/orchestration' },

  // ===== 基础设施 / DevOps / 监控运维 =====
  // 监控系统
  'prometheus': { domain: 'infrastructure/devops/monitoring/monitor-sys' },
  'grafana': { domain: 'infrastructure/devops/monitoring/monitor-sys' },
  // 基础设施自动化
  'terraform': { domain: 'infrastructure/devops/monitoring/infra-auto' },
  'ansible': { domain: 'infrastructure/devops/monitoring/infra-auto' },
  // 智能家居
  'home-assistant': { domain: 'infrastructure/devops/monitoring/smart-home' },

  // ===== 基础设施 / DevOps / Web服务器 =====
  // 传统服务器
  'nginx': { domain: 'infrastructure/devops/web-server/classic-server' },
  // 现代服务器
  'caddy': { domain: 'infrastructure/devops/web-server/modern-server' },

  // ===== 基础设施 / 数据库 / 关系数据库 =====
  // 企业级
  'postgres': { domain: 'infrastructure/database/sql-db/enterprise-db' },
  'mysql': { domain: 'infrastructure/database/sql-db/enterprise-db' },
  // 嵌入式
  'sqlite': { domain: 'infrastructure/database/sql-db/embedded-db' },

  // ===== 基础设施 / 数据库 / NoSQL =====
  // 文档数据库
  'mongodb': { domain: 'infrastructure/database/nosql-db/doc-db' },
  // 内存数据库
  'redis': { domain: 'infrastructure/database/nosql-db/in-mem-db' },

  // ===== 基础设施 / 数据库 / 数据库平台 =====
  // BaaS
  'supabase': { domain: 'infrastructure/database/db-platform/baas' },
  // Serverless
  'planetscale': { domain: 'infrastructure/database/db-platform/serverless-db' },

  // ===== 基础设施 / 运行时 / JS运行时 =====
  // V8引擎
  'v8': { domain: 'infrastructure/runtime/js-runtime/v8-engine' },
  // Node生态
  'nodejs': { domain: 'infrastructure/runtime/js-runtime/node-eco' },
  'deno': { domain: 'infrastructure/runtime/js-runtime/node-eco' },
  'bun': { domain: 'infrastructure/runtime/js-runtime/node-eco' },

  // ===== 基础设施 / 运行时 / 编译器 =====
  // Rust编译器
  'rustc': { domain: 'infrastructure/runtime/compiler/rust-compiler' },
  // 通用编译器
  'llvm': { domain: 'infrastructure/runtime/compiler/universal-compiler' },
  // 虚拟机
  'jvm': { domain: 'infrastructure/runtime/compiler/vm' },
  'dotnet': { domain: 'infrastructure/runtime/compiler/vm' },

  // ===== 基础设施 / 运行时 / 编程语言 =====
  // 前端语言
  'typescript': { domain: 'infrastructure/runtime/language/frontend-lang' },
  'javascript': { domain: 'infrastructure/runtime/language/frontend-lang' },
  // 系统语言
  'rust': { domain: 'infrastructure/runtime/language/system-lang' },
  'go': { domain: 'infrastructure/runtime/language/system-lang' },
  'c': { domain: 'infrastructure/runtime/language/system-lang' },
  'cpp': { domain: 'infrastructure/runtime/language/system-lang' },
  'zig': { domain: 'infrastructure/runtime/language/system-lang' },
  // 后端语言
  'python': { domain: 'infrastructure/runtime/language/backend-lang' },
  'java': { domain: 'infrastructure/runtime/language/backend-lang' },
  'ruby': { domain: 'infrastructure/runtime/language/backend-lang' },
  'php': { domain: 'infrastructure/runtime/language/backend-lang' },
  'elixir': { domain: 'infrastructure/runtime/language/backend-lang' },
  // 移动语言
  'dart': { domain: 'infrastructure/runtime/language/mobile-lang' },
  'kotlin': { domain: 'infrastructure/runtime/language/mobile-lang' },
  'swift': { domain: 'infrastructure/runtime/language/mobile-lang' },
  // 其他语言
  'csharp': { domain: 'infrastructure/runtime/language/other-lang' },
  'lua': { domain: 'infrastructure/runtime/language/other-lang' },

  // ===== 基础设施 / 安全 / 加密认证 =====
  // 加密库
  'openssl': { domain: 'infrastructure/security/crypto/crypto-lib' },
  'bcrypt': { domain: 'infrastructure/security/crypto/crypto-lib' },
  // 认证
  'jsonwebtoken': { domain: 'infrastructure/security/crypto/auth' },
  'passport': { domain: 'infrastructure/security/crypto/auth' },
  // 证书
  'letsencrypt': { domain: 'infrastructure/security/crypto/cert' },
  // 密码管理
  'bitwarden': { domain: 'infrastructure/security/crypto/pwd-mgr' },

  // ===== 数据与AI / AI-ML / ML框架 =====
  // 深度学习
  'tensorflow': { domain: 'data-ai/ai-ml/ml-framework/deep-learning' },
  'pytorch': { domain: 'data-ai/ai-ml/ml-framework/deep-learning' },
  // 数据科学
  'numpy': { domain: 'data-ai/ai-ml/ml-framework/data-science' },
  'pandas': { domain: 'data-ai/ai-ml/ml-framework/data-science' },
  'scikit-learn': { domain: 'data-ai/ai-ml/ml-framework/data-science' },
  // NLP
  'transformers': { domain: 'data-ai/ai-ml/ml-framework/nlp' },
  'langchain': { domain: 'data-ai/ai-ml/ml-framework/nlp' },
  // 笔记本
  'jupyter': { domain: 'data-ai/ai-ml/ml-framework/notebook' },
  // ML可视化
  'matplotlib': { domain: 'data-ai/ai-ml/ml-framework/ml-viz' },

  // ===== 数据与AI / AI-ML / 大语言模型 =====
  // 本地LLM
  'llama': { domain: 'data-ai/ai-ml/llm/local-llm' },
  'ollama': { domain: 'data-ai/ai-ml/llm/local-llm' },
  // LLM API
  'openai-api': { domain: 'data-ai/ai-ml/llm/llm-api' },

  // ===== 数据与AI / AI-ML / 计算机视觉 =====
  // CV库
  'opencv': { domain: 'data-ai/ai-ml/cv/cv-lib' },
  // 图像生成
  'stable-diffusion': { domain: 'data-ai/ai-ml/cv/img-gen' },

  // ===== 数据与AI / 数据可视化 / 图表库 =====
  'd3': { domain: 'data-ai/visualization/chart/general-chart' },
  'chartjs': { domain: 'data-ai/visualization/chart/general-chart' },
  'echarts': { domain: 'data-ai/visualization/chart/general-chart' },
  'recharts': { domain: 'data-ai/visualization/chart/general-chart' },
  'victory': { domain: 'data-ai/visualization/chart/general-chart' },
  'plotly': { domain: 'data-ai/visualization/chart/general-chart' },

  // ===== 数据与AI / 数据可视化 / 3D渲染 =====
  'threejs': { domain: 'data-ai/visualization/3d-render/webgl-render' },
  'babylonjs': { domain: 'data-ai/visualization/3d-render/webgl-render' },

  // ===== 工具与效率 / 构建工具 / 打包器 =====
  // JS打包
  'vite': { domain: 'tools/build/bundler/js-bundler' },
  'webpack': { domain: 'tools/build/bundler/js-bundler' },
  'rollup': { domain: 'tools/build/bundler/js-bundler' },
  'parcel': { domain: 'tools/build/bundler/js-bundler' },
  // Rust打包
  'esbuild': { domain: 'tools/build/bundler/rust-bundler' },
  'turbopack': { domain: 'tools/build/bundler/rust-bundler' },
  'swc': { domain: 'tools/build/bundler/rust-bundler' },
  'rspack': { domain: 'tools/build/bundler/rust-bundler' },

  // ===== 工具与效率 / CLI / 终端工具 =====
  // 终端模拟器
  'alacritty': { domain: 'tools/cli/terminal/terminal-emulator' },
  'tmux': { domain: 'tools/cli/terminal/terminal-emulator' },
  // 提示符
  'starship': { domain: 'tools/cli/terminal/prompt' },
  'oh-my-posh': { domain: 'tools/cli/terminal/prompt' },
  // 系统信息
  'neofetch': { domain: 'tools/cli/terminal/sys-info' },
  'btop': { domain: 'tools/cli/terminal/sys-info' },

  // ===== 工具与效率 / CLI / 命令行工具 =====
  // 文件工具
  'bat': { domain: 'tools/cli/command-tool/file-tool' },
  'fd': { domain: 'tools/cli/command-tool/file-tool' },
  'ripgrep': { domain: 'tools/cli/command-tool/file-tool' },
  'fzf': { domain: 'tools/cli/command-tool/file-tool' },
  'zoxide': { domain: 'tools/cli/command-tool/file-tool' },
  // Git工具
  'lazygit': { domain: 'tools/cli/command-tool/git-tool' },
  'gh-cli': { domain: 'tools/cli/command-tool/git-tool' },
  'git': { domain: 'tools/cli/command-tool/git-tool' },
  // 包管理
  'homebrew': { domain: 'tools/cli/command-tool/pkg-mgr' },
  'ohmyzsh': { domain: 'tools/cli/command-tool/pkg-mgr' },
  // HTTP工具
  'httpie': { domain: 'tools/cli/command-tool/http-tool' },
  'axios': { domain: 'tools/cli/command-tool/http-tool' },
  // JS工具库
  'lodash': { domain: 'tools/cli/command-tool/js-util' },
  'ramda': { domain: 'tools/cli/command-tool/js-util' },
  'dayjs': { domain: 'tools/cli/command-tool/js-util' },
  'date-fns': { domain: 'tools/cli/command-tool/js-util' },
  'moment': { domain: 'tools/cli/command-tool/js-util' },
  'ky': { domain: 'tools/cli/command-tool/js-util' },
  'rxjs': { domain: 'tools/cli/command-tool/js-util' },
  'zod': { domain: 'tools/cli/command-tool/js-util' },
  'yup': { domain: 'tools/cli/command-tool/js-util' },
  'i18next': { domain: 'tools/cli/command-tool/js-util' },
  'fusejs': { domain: 'tools/cli/command-tool/js-util' },
  'uuid': { domain: 'tools/cli/command-tool/js-util' },
  'nanoid': { domain: 'tools/cli/command-tool/js-util' },
  'filesize': { domain: 'tools/cli/command-tool/js-util' },
  // CLI开发
  'commander': { domain: 'tools/cli/command-tool/cli-dev' },
  'inquirer': { domain: 'tools/cli/command-tool/cli-dev' },
  'chalk': { domain: 'tools/cli/command-tool/cli-dev' },
  'ora': { domain: 'tools/cli/command-tool/cli-dev' },
  'clack': { domain: 'tools/cli/command-tool/cli-dev' },
  'prompts': { domain: 'tools/cli/command-tool/cli-dev' },

  // ===== 工具与效率 / 测试 / 单元测试 =====
  // JS测试
  'jest': { domain: 'tools/testing/unit-test/js-test' },
  'vitest': { domain: 'tools/testing/unit-test/js-test' },
  'mocha': { domain: 'tools/testing/unit-test/js-test' },
  'jasmine': { domain: 'tools/testing/unit-test/js-test' },
  'ava': { domain: 'tools/testing/unit-test/js-test' },
  'tap': { domain: 'tools/testing/unit-test/js-test' },
  // 测试辅助
  'sinon': { domain: 'tools/testing/unit-test/test-helper' },
  'testing-library': { domain: 'tools/testing/unit-test/test-helper' },
  'msw': { domain: 'tools/testing/unit-test/test-helper' },
  'nock': { domain: 'tools/testing/unit-test/test-helper' },

  // ===== 工具与效率 / 测试 / E2E测试 =====
  'playwright': { domain: 'tools/testing/e2e-test/browser-test' },
  'cypress': { domain: 'tools/testing/e2e-test/browser-test' },

  // ===== 工具与效率 / 开发工具 / 编辑器 =====
  // IDE
  'vscode': { domain: 'tools/devtools/editor/ide' },
  // 编辑器
  'neovim': { domain: 'tools/devtools/editor/text-editor' },
  // 语言服务器
  'rust-analyzer': { domain: 'tools/devtools/editor/lsp' },

  // ===== 知识与资源 / 教育学习 / 编程教育 =====
  // 课程平台
  'freecodecamp': { domain: 'knowledge/education/programming-edu/course-platform' },
  // 算法学习
  'js-algorithms': { domain: 'knowledge/education/programming-edu/algo-learning' },
  // 系统设计
  'system-design': { domain: 'knowledge/education/programming-edu/sys-design' },
  'build-your-own-x': { domain: 'knowledge/education/programming-edu/sys-design' },
  // 代码规范
  'clean-code-js': { domain: 'knowledge/education/programming-edu/code-style' },
  'you-dont-know-js': { domain: 'knowledge/education/programming-edu/code-style' },
  // 实战项目
  'realworld': { domain: 'knowledge/education/programming-edu/real-project' },
  'project-learning': { domain: 'knowledge/education/programming-edu/real-project' },
  // 基础知识
  'every-programmer': { domain: 'knowledge/education/programming-edu/basics' },
  'cs-courses': { domain: 'knowledge/education/programming-edu/basics' },
  'art-of-command-line': { domain: 'knowledge/education/programming-edu/basics' },

  // ===== 知识与资源 / 教育学习 / 面试准备 =====
  // 面试题
  'coding-interview': { domain: 'knowledge/education/interview/interview-q' },
  'tech-interview': { domain: 'knowledge/education/interview/interview-q' },
  // 路线图
  'developer-roadmap': { domain: 'knowledge/education/interview/roadmap' },

  // ===== 知识与资源 / 资源合集 / Awesome列表 =====
  // 综合资源
  'awesome': { domain: 'knowledge/resources/awesome-list/general-res' },
  'free-books': { domain: 'knowledge/resources/awesome-list/general-res' },
  'secret-knowledge': { domain: 'knowledge/resources/awesome-list/general-res' },
  // 语言资源
  'awesome-python': { domain: 'knowledge/resources/awesome-list/lang-res' },
  'awesome-go': { domain: 'knowledge/resources/awesome-list/lang-res' },

  // ===== 知识与资源 / 资源合集 / API合集 =====
  'public-apis': { domain: 'knowledge/resources/api-collection/public-api' },

  // ===== 知识与资源 / 文档站点 / 文档生成器 =====
  // JS生成器
  'docusaurus': { domain: 'knowledge/docs/doc-generator/js-doc-gen' },
  'vitepress': { domain: 'knowledge/docs/doc-generator/js-doc-gen' },
  'docsify': { domain: 'knowledge/docs/doc-generator/js-doc-gen' },
  'eleventy': { domain: 'knowledge/docs/doc-generator/js-doc-gen' },
  'hexo': { domain: 'knowledge/docs/doc-generator/js-doc-gen' },
  // 其他生成器
  'mkdocs': { domain: 'knowledge/docs/doc-generator/other-doc-gen' },
  'jekyll': { domain: 'knowledge/docs/doc-generator/other-doc-gen' },
  'hugo': { domain: 'knowledge/docs/doc-generator/other-doc-gen' },

  // 其他未分类的回退
  'celery': { domain: 'software/backend/web-framework/python-fw' },
  'pydantic': { domain: 'software/backend/web-framework/python-fw' },
  'tokio': { domain: 'software/backend/web-framework/rust-fw' },

  // ========== 新增项目 - 通信协作 ==========
  'mattermost': { domain: 'software/applications/communication/chat-app' },
  'rocket-chat': { domain: 'software/applications/communication/chat-app' },
  'element-web': { domain: 'software/applications/communication/chat-app' },
  'jitsi-meet': { domain: 'software/applications/communication/video-conf' },
  'chatwoot': { domain: 'software/applications/communication/customer-svc' },
  'zulip': { domain: 'software/applications/communication/chat-app' },
  'revolt': { domain: 'software/applications/communication/chat-app' },
  'nextcloud-talk': { domain: 'software/applications/communication/chat-app' },

  // ========== 新增项目 - CMS内容管理 ==========
  'strapi': { domain: 'software/applications/cms-app/headless-cms' },
  'directus': { domain: 'software/applications/cms-app/headless-cms' },
  'ghost': { domain: 'software/applications/cms-app/blog-platform' },
  'payload-cms': { domain: 'software/applications/cms-app/headless-cms' },
  'outline': { domain: 'software/applications/cms-app/wiki-app' },
  'sanity': { domain: 'software/applications/cms-app/headless-cms' },
  'keystonejs': { domain: 'software/applications/cms-app/headless-cms' },

  // ========== 新增项目 - 项目管理办公 ==========
  'plane': { domain: 'software/applications/productivity/project-mgmt' },
  'calcom': { domain: 'software/applications/productivity/schedule-app' },
  'twenty': { domain: 'software/applications/productivity/crm-app' },
  'focalboard': { domain: 'software/applications/productivity/kanban-app' },
  'openproject': { domain: 'software/applications/productivity/project-mgmt' },
  'taiga': { domain: 'software/applications/productivity/project-mgmt' },
  'vikunja': { domain: 'software/applications/productivity/kanban-app' },
  'planka': { domain: 'software/applications/productivity/kanban-app' },

  // ========== 新增项目 - 自动化工作流 ==========
  'n8n': { domain: 'software/applications/automation-app/workflow-engine' },
  'activepieces': { domain: 'software/applications/automation-app/workflow-engine' },
  'trigger-dev': { domain: 'software/applications/automation-app/task-runner' },
  'windmill': { domain: 'software/applications/automation-app/workflow-engine' },
  'node-red': { domain: 'software/applications/automation-app/workflow-engine' },
  'huginn': { domain: 'software/applications/automation-app/workflow-engine' },

  // ========== 新增项目 - 监控可观测性 ==========
  'uptime-kuma': { domain: 'infrastructure/devops/monitoring/monitor-sys' },
  'dashy': { domain: 'infrastructure/devops/monitoring/monitor-sys' },
  'portainer': { domain: 'infrastructure/devops/monitoring/infra-auto' },
  'dockge': { domain: 'infrastructure/devops/monitoring/infra-auto' },
  'netdata': { domain: 'infrastructure/devops/monitoring/monitor-sys' },
  'healthchecks': { domain: 'infrastructure/devops/monitoring/monitor-sys' },
  'k8s-dashboard': { domain: 'infrastructure/devops/monitoring/infra-auto' },

  // ========== 新增项目 - 文件存储同步 ==========
  'nextcloud': { domain: 'infrastructure/storage/file-sync/cloud-storage' },
  'owncloud': { domain: 'infrastructure/storage/file-sync/cloud-storage' },
  'seafile': { domain: 'infrastructure/storage/file-sync/sync-tool' },
  'minio': { domain: 'infrastructure/storage/object-storage/s3-compatible' },
  'filebrowser': { domain: 'infrastructure/storage/file-sync/file-mgr' },
  'syncthing': { domain: 'infrastructure/storage/file-sync/sync-tool' },

  // ========== 新增项目 - 媒体照片 ==========
  'jellyfin': { domain: 'software/applications/media-app/media-server' },
  'navidrome': { domain: 'software/applications/media-app/music-app' },
  'photoprism': { domain: 'software/applications/media-app/photo-app' },
  'immich': { domain: 'software/applications/media-app/photo-app' },
  'funkwhale': { domain: 'software/applications/media-app/music-app' },

  // ========== 新增项目 - 笔记知识管理 ==========
  'logseq': { domain: 'software/applications/note-app/knowledge-mgmt' },
  'affine': { domain: 'software/applications/note-app/knowledge-mgmt' },
  'appflowy': { domain: 'software/applications/note-app/knowledge-mgmt' },
  'siyuan': { domain: 'software/applications/note-app/note-taking' },
  'trilium': { domain: 'software/applications/note-app/note-taking' },
  'memos': { domain: 'software/applications/note-app/memo-app' },
  'joplin': { domain: 'software/applications/note-app/note-taking' },

  // ========== 新增项目 - RSS阅读 ==========
  'freshrss': { domain: 'software/applications/rss-app/rss-reader' },
  'miniflux': { domain: 'software/applications/rss-app/rss-reader' },
  'wallabag': { domain: 'software/applications/rss-app/read-later' },

  // ========== 新增项目 - 下载工具 ==========
  'qbittorrent': { domain: 'tools/devtools/download-tool/bt-client' },
  'transmission': { domain: 'tools/devtools/download-tool/bt-client' },
  'aria2': { domain: 'tools/devtools/download-tool/downloader' },
  'yt-dlp': { domain: 'tools/devtools/download-tool/downloader' },

  // ========== 新增项目 - 网络代理 ==========
  'traefik': { domain: 'infrastructure/network/proxy/reverse-proxy' },
  'frp': { domain: 'infrastructure/network/proxy/tunnel' },
  'gost': { domain: 'infrastructure/network/proxy/tunnel' },
  'shadowsocks': { domain: 'infrastructure/network/proxy/proxy-tool' },
  'v2ray-core': { domain: 'infrastructure/network/proxy/proxy-tool' },

  // ========== 新增项目 - 安全认证 ==========
  'vaultwarden': { domain: 'infrastructure/security/crypto/pwd-mgr' },
  'authelia': { domain: 'infrastructure/security/crypto/auth' },
  'keycloak': { domain: 'infrastructure/security/crypto/auth' },
  'authentik': { domain: 'infrastructure/security/crypto/auth' },

  // ========== 新增项目 - AI/LLM应用 ==========
  'open-webui': { domain: 'data-ai/ai-ml/llm-app/llm-ui' },
  'text-generation-webui': { domain: 'data-ai/ai-ml/llm-app/llm-ui' },
  'flowise': { domain: 'data-ai/ai-ml/llm-app/llm-platform' },
  'langflow': { domain: 'data-ai/ai-ml/llm-app/llm-platform' },
  'dify': { domain: 'data-ai/ai-ml/llm-app/llm-platform' },

  // ========== 新增项目 - 数据库管理 ==========
  'beekeeper-studio': { domain: 'tools/devtools/db-tool/db-gui' },
  'adminer': { domain: 'tools/devtools/db-tool/db-admin' },
  'pgadmin': { domain: 'tools/devtools/db-tool/db-admin' },

  // ========== 新增项目 - 数据分析 ==========
  'metabase': { domain: 'data-ai/visualization/chart/bi-tool' },

  // ========== 新增项目 - 其他工具 ==========
  'excalidraw': { domain: 'software/applications/design-app/whiteboard' },
  'penpot': { domain: 'software/applications/design-app/design-platform' },
  'excalideck': { domain: 'software/applications/design-app/whiteboard' },

  // ========== 新增编程语言 ==========
  'scala': { domain: 'infrastructure/runtime/language/backend-lang' },
  'clojure': { domain: 'infrastructure/runtime/language/backend-lang' },
  'groovy': { domain: 'infrastructure/runtime/language/backend-lang' },
  'haskell': { domain: 'infrastructure/runtime/language/other-lang' },
  'ocaml': { domain: 'infrastructure/runtime/language/other-lang' },
  'fsharp': { domain: 'infrastructure/runtime/language/backend-lang' },
  'julia': { domain: 'infrastructure/runtime/language/other-lang' },
  'r-lang': { domain: 'infrastructure/runtime/language/other-lang' },
  'perl': { domain: 'infrastructure/runtime/language/backend-lang' },
  'fortran': { domain: 'infrastructure/runtime/language/other-lang' },
  'nim': { domain: 'infrastructure/runtime/language/system-lang' },
  'crystal': { domain: 'infrastructure/runtime/language/system-lang' },
  'erlang': { domain: 'infrastructure/runtime/language/backend-lang' },

  // ========== 新增编译器 ==========
  'gcc': { domain: 'infrastructure/runtime/compiler/universal-compiler' },
  'clang': { domain: 'infrastructure/runtime/compiler/universal-compiler' },
  'tsc': { domain: 'infrastructure/runtime/compiler/universal-compiler' },
  'babel': { domain: 'infrastructure/runtime/compiler/universal-compiler' },
  'graalvm': { domain: 'infrastructure/runtime/compiler/vm' },
  'cranelift': { domain: 'infrastructure/runtime/compiler/rust-compiler' },
  'emscripten': { domain: 'infrastructure/runtime/compiler/universal-compiler' },
  'binaryen': { domain: 'infrastructure/runtime/compiler/universal-compiler' },
  'mlir': { domain: 'infrastructure/runtime/compiler/universal-compiler' },

  // ========== 新增平台 ==========
  'cloudflare': { domain: 'infrastructure/devops/web-server/modern-server' },
  'vercel': { domain: 'infrastructure/devops/web-server/modern-server' },
  'netlify': { domain: 'infrastructure/devops/web-server/modern-server' },
  'fly-io': { domain: 'infrastructure/devops/web-server/modern-server' },
  'railway': { domain: 'infrastructure/devops/web-server/modern-server' },
  'render': { domain: 'infrastructure/devops/web-server/modern-server' },
  'deno-deploy': { domain: 'infrastructure/devops/web-server/modern-server' },
  'fastly': { domain: 'infrastructure/devops/web-server/modern-server' },
  'heroku': { domain: 'infrastructure/devops/web-server/modern-server' },
  'aws-amplify': { domain: 'infrastructure/devops/web-server/modern-server' },
  'supabase-edge': { domain: 'infrastructure/devops/web-server/modern-server' },

  // ========== 新增框架 ==========
  'elysia': { domain: 'software/backend/web-framework/node-fw' },
  'rocket-rs': { domain: 'software/backend/web-framework/rust-fw' },
  'echo-go': { domain: 'software/backend/web-framework/go-fw' },
  'quarkus': { domain: 'software/backend/web-framework/java-fw' },

  // ========== 新增库 ==========
  'effector': { domain: 'software/frontend/state-management/global-state' },

  // ========== 新增工具 ==========
  'eslint': { domain: 'tools/build/bundler/js-bundler' },
  'prettier': { domain: 'tools/build/bundler/js-bundler' },
  'stylelint': { domain: 'tools/build/bundler/js-bundler' },
  'husky': { domain: 'tools/build/bundler/js-bundler' },
  'lint-staged': { domain: 'tools/build/bundler/js-bundler' },
  'turbo': { domain: 'tools/build/bundler/js-bundler' },
  'nx': { domain: 'tools/build/bundler/js-bundler' },
  'lerna': { domain: 'tools/build/bundler/js-bundler' },
  'pnpm': { domain: 'tools/cli/command-tool/pkg-mgr' },
  'yarn': { domain: 'tools/cli/command-tool/pkg-mgr' },
  'volta': { domain: 'tools/cli/command-tool/pkg-mgr' },
  'fnm': { domain: 'tools/cli/command-tool/pkg-mgr' },
  'asdf': { domain: 'tools/cli/command-tool/pkg-mgr' },
};

/**
 * 为节点推断4层分类
 */
export function classifyNode(node: GraphNode): { domain: string; subcategory: string } {
  // 优先使用ID规则
  if (ID_RULES[node.id]) {
    const path = ID_RULES[node.id].domain;
    // domain存储完整路径，subcategory存储最后一级
    return { domain: path, subcategory: path.split('/')[3] || '' };
  }

  // 默认分类
  return { domain: 'tools/cli/command-tool/js-util', subcategory: 'js-util' };
}

/**
 * 批量为节点添加分类信息
 */
export function classifyNodes(nodes: GraphNode[]): GraphNode[] {
  return nodes.map((node) => {
    const { domain, subcategory } = classifyNode(node);
    return { ...node, domain, subcategory };
  });
}

/**
 * 获取领域颜色（顶级大类颜色）
 */
export function getDomainColor(domain: string): string {
  const topLevel = domain.split('/')[0];
  const colors: Record<string, string> = {
    software: '#00d4ff',       // 电光蓝
    infrastructure: '#ff6b1a', // 火焰橙
    'data-ai': '#b537f2',      // 霓虹紫
    tools: '#00e5ff',          // 电光青
    knowledge: '#00ff88',      // 终端绿
  };
  return colors[topLevel] || '#ff2d92';
}

/**
 * 获取分类路径的显示名称
 */
export function getCategoryPath(domain: string): string[] {
  const parts = domain.split('/');
  const names: Record<string, string> = {
    // 大类
    software: '软件开发',
    infrastructure: '基础设施',
    'data-ai': '数据与AI',
    tools: '工具与效率',
    knowledge: '知识与资源',
    // L1 - 软件开发
    frontend: '前端开发',
    backend: '后端开发',
    'cross-platform': '跨平台开发',
    game: '游戏开发',
    // L1 - 基础设施
    devops: 'DevOps',
    database: '数据库',
    runtime: '运行时和编译器',
    security: '安全',
    // L1 - 数据与AI
    'ai-ml': 'AI/ML',
    visualization: '数据可视化',
    // L1 - 工具
    build: '构建工具',
    cli: 'CLI工具',
    testing: '测试工具',
    devtools: '开发工具',
    // L1 - 知识
    education: '教育学习',
    resources: '资源合集',
    docs: '文档站点',
  };
  return parts.map((p) => names[p] || p);
}

/**
 * 获取领域名称（兼容旧接口）
 */
export function getDomainName(domain: string): string {
  return getCategoryPath(domain).slice(0, 2).join(' / ');
}
