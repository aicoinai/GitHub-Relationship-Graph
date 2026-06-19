import { GraphNode } from '../types/graph';

/**
 * 生成节点名称缩写
 * 规则：
 * - 单个单词：取前两个字母（如 React -> Re, Vue -> Vu）
 * - 双单词：取每个单词首字母（如 Next.js -> NJ, Vue.js -> VJ）
 * - 多单词（含空格/连字符/点）：取前两个单词的首字母
 */
export function getNodeAbbr(name: string): string {
  // 处理特殊名称
  const specialMap: Record<string, string> = {
    'C#': 'C#',
    'C++': 'C+',
    'F#': 'F#',
    '.NET': '.N',
    'JVM': 'JV',
    'V8': 'V8',
    'Go': 'Go',
    'Rust': 'Ru',
    'Zig': 'Zi',
    'Deno': 'De',
    'Bun': 'Bu',
    'PHP': 'PH',
    'GCC': 'GC',
  };

  if (specialMap[name]) return specialMap[name];

  // 按空格、连字符、点分割
  const words = name.split(/[\s\-\.]+/).filter((w) => w.length > 0);

  if (words.length === 1) {
    // 单词：取前两个字母
    return words[0].substring(0, 2).toUpperCase();
  } else {
    // 多词：取前两个单词的首字母
    return (words[0][0] + words[1][0]).toUpperCase();
  }
}
