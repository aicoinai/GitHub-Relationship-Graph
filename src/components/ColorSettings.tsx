import React from 'react';
import { useGraphStore } from '../store/graphStore';
import { NODE_TYPE_LABELS, EDGE_TYPE_LABELS, NodeType, EdgeType, PRESET_THEMES } from '../types/graph';
import { Palette, RotateCcw, Check, ArrowRight, Sparkles, Tag, Type, Link2 } from 'lucide-react';

const ColorSettings: React.FC = () => {
  const { theme, setTheme, resetTheme } = useGraphStore();

  const nodeTypes: NodeType[] = ['project', 'framework', 'language', 'compiler', 'tool', 'library', 'platform'];
  const edgeTypes: EdgeType[] = ['uses', 'builtWith', 'related', 'dependsOn', 'extends'];

  return (
    <div className="bg-slate-900/95 backdrop-blur-md rounded-lg p-4 space-y-4 text-white border border-slate-700/60 shadow-xl shadow-black/40">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Palette className="w-4 h-4 text-cyan-400" />
          <h3 className="font-semibold text-xs uppercase tracking-widest text-slate-300">色彩设置</h3>
        </div>
        <button
          onClick={resetTheme}
          className="p-1.5 rounded border border-slate-700 hover:border-cyan-500/50 hover:bg-cyan-500/10 transition-all"
          title="重置为默认主题"
        >
          <RotateCcw className="w-3.5 h-3.5 text-slate-400 hover:text-cyan-400 transition-colors" />
        </button>
      </div>

      {/* 预设主题 */}
      <div className="space-y-2">
        <div className="flex items-center gap-1.5 text-xs text-slate-400 uppercase tracking-wider font-semibold">
          <Sparkles className="w-3 h-3" />
          预设主题
        </div>
        <div className="grid grid-cols-3 gap-2">
          {PRESET_THEMES.map((preset) => (
            <button
              key={preset.name}
              onClick={() => setTheme(preset.theme)}
              className="flex flex-col items-center gap-1.5 p-2 rounded-lg border border-slate-700/50 hover:border-slate-500 transition-all group"
            >
              <div
                className="w-full h-6 rounded-md"
                style={{
                  background: `linear-gradient(135deg, ${preset.theme.backgroundColor}, ${preset.theme.gridColor})`,
                }}
              />
              <span className="text-xs text-slate-300 group-hover:text-white transition-colors">
                {preset.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 节点颜色 */}
      <div className="border-t border-slate-700 pt-3 space-y-2">
        <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">节点颜色</div>
        <div className="space-y-1.5">
          {nodeTypes.map((type) => (
            <div key={type} className="flex items-center gap-2.5">
              <label className="relative cursor-pointer">
                <input
                  type="color"
                  value={theme.nodeColors[type]}
                  onChange={(e) => setTheme({ nodeColors: { ...theme.nodeColors, [type]: e.target.value } })}
                  className="sr-only"
                />
                <div
                  className="w-7 h-7 rounded-md border-2 border-slate-600 hover:border-white transition-colors"
                  style={{ backgroundColor: theme.nodeColors[type] }}
                />
              </label>
              <span className="text-sm text-slate-300 flex-1">{NODE_TYPE_LABELS[type]}</span>
              <span className="text-xs text-slate-500 font-mono">{theme.nodeColors[type]}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 边颜色 */}
      <div className="border-t border-slate-700 pt-3 space-y-2">
        <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">连线颜色</div>
        <div className="space-y-1.5">
          {edgeTypes.map((type) => (
            <div key={type} className="flex items-center gap-2.5">
              <label className="relative cursor-pointer">
                <input
                  type="color"
                  value={theme.edgeColors[type]}
                  onChange={(e) => setTheme({ edgeColors: { ...theme.edgeColors, [type]: e.target.value } })}
                  className="sr-only"
                />
                <div
                  className="w-7 h-7 rounded-md border-2 border-slate-600 hover:border-white transition-colors flex items-center justify-center"
                  style={{ backgroundColor: theme.edgeColors[type] }}
                >
                  <div className="w-4 h-0.5 bg-white/60 rounded" />
                </div>
              </label>
              <span className="text-sm text-slate-300 flex-1">{EDGE_TYPE_LABELS[type]}</span>
              <span className="text-xs text-slate-500 font-mono">{theme.edgeColors[type]}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 界面颜色 */}
      <div className="border-t border-slate-700 pt-3 space-y-2">
        <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">界面颜色</div>
        <div className="space-y-1.5">
          {[
            { key: 'backgroundColor', label: '背景色', value: theme.backgroundColor },
            { key: 'panelBackground', label: '面板背景', value: theme.panelBackground },
            { key: 'panelBorder', label: '面板边框', value: theme.panelBorder },
            { key: 'textColor', label: '主文字', value: theme.textColor },
            { key: 'textSecondary', label: '次要文字', value: theme.textSecondary },
            { key: 'highlightColor', label: '高亮色', value: theme.highlightColor },
            { key: 'gridColor', label: '网格线', value: theme.gridColor },
          ].map((item) => (
            <div key={item.key} className="flex items-center gap-2.5">
              <label className="relative cursor-pointer">
                <input
                  type="color"
                  value={item.value}
                  onChange={(e) => setTheme({ [item.key]: e.target.value })}
                  className="sr-only"
                />
                <div
                  className="w-7 h-7 rounded-md border-2 border-slate-600 hover:border-white transition-colors"
                  style={{ backgroundColor: item.value }}
                />
              </label>
              <span className="text-sm text-slate-300 flex-1">{item.label}</span>
              <span className="text-xs text-slate-500 font-mono">{item.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 效果设置 */}
      <div className="border-t border-slate-700 pt-3 space-y-2">
        <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">效果设置</div>
        
        {/* 边透明度 */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-300">连线透明度</span>
            <span className="text-xs text-slate-500 font-mono">{Math.round(theme.edgeOpacity * 100)}%</span>
          </div>
          <input
            type="range"
            min="0.1"
            max="1"
            step="0.05"
            value={theme.edgeOpacity}
            onChange={(e) => setTheme({ edgeOpacity: parseFloat(e.target.value) })}
            className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-pink-500"
          />
        </div>

        {/* 方向箭头 */}
        <label className="flex items-center gap-2.5 cursor-pointer p-1.5 rounded-lg hover:bg-slate-700/30 transition-colors">
          <input
            type="checkbox"
            checked={theme.showArrows}
            onChange={(e) => setTheme({ showArrows: e.target.checked })}
            className="sr-only"
          />
          <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${theme.showArrows ? 'bg-pink-500 border-transparent' : 'bg-slate-700 border-slate-600'}`}>
            {theme.showArrows && <Check className="w-3 h-3 text-white" />}
          </div>
          <ArrowRight className="w-4 h-4 text-slate-400" />
          <span className="text-sm text-slate-300">方向箭头</span>
        </label>

        {/* 粒子流动 */}
        <label className="flex items-center gap-2.5 cursor-pointer p-1.5 rounded-lg hover:bg-slate-700/30 transition-colors">
          <input
            type="checkbox"
            checked={theme.showParticles}
            onChange={(e) => setTheme({ showParticles: e.target.checked })}
            className="sr-only"
          />
          <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${theme.showParticles ? 'bg-pink-500 border-transparent' : 'bg-slate-700 border-slate-600'}`}>
            {theme.showParticles && <Check className="w-3 h-3 text-white" />}
          </div>
          <Sparkles className="w-4 h-4 text-slate-400" />
          <span className="text-sm text-slate-300">粒子流动</span>
        </label>
      </div>

      {/* 边标签设置 */}
      <div className="border-t border-slate-700 pt-3 space-y-2">
        <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold flex items-center gap-1.5">
          <Link2 className="w-3 h-3" />
          连线标签
        </div>

        {/* 显示边标签开关 */}
        <label className="flex items-center gap-2.5 cursor-pointer p-1.5 rounded-lg hover:bg-slate-700/30 transition-colors">
          <input
            type="checkbox"
            checked={theme.showEdgeLabels}
            onChange={(e) => setTheme({ showEdgeLabels: e.target.checked })}
            className="sr-only"
          />
          <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${theme.showEdgeLabels ? 'bg-cyan-500 border-transparent' : 'bg-slate-700 border-slate-600'}`}>
            {theme.showEdgeLabels && <Check className="w-3 h-3 text-white" />}
          </div>
          <Tag className="w-4 h-4 text-slate-400" />
          <span className="text-sm text-slate-300">显示关系标签</span>
        </label>

        {/* 边标签颜色 */}
        <div className="flex items-center justify-between p-1.5 rounded-lg hover:bg-slate-700/30 transition-colors">
          <span className="text-sm text-slate-300">标签颜色</span>
          <label className="cursor-pointer relative">
            <input
              type="color"
              value={theme.edgeLabelColor}
              onChange={(e) => setTheme({ edgeLabelColor: e.target.value })}
              className="sr-only"
            />
            <div
              className="w-7 h-7 rounded-md border-2 border-slate-600 hover:border-white transition-colors"
              style={{ backgroundColor: theme.edgeLabelColor }}
            />
          </label>
        </div>

        {/* 边标签字号 */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-300">标签字号</span>
            <span className="text-xs text-cyan-400 font-mono bg-slate-700/50 px-2 py-0.5 rounded">{theme.edgeLabelSize}px</span>
          </div>
          <input
            type="range"
            min="6"
            max="16"
            step="1"
            value={theme.edgeLabelSize}
            onChange={(e) => setTheme({ edgeLabelSize: parseInt(e.target.value) })}
            className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
          />
        </div>

        {/* 边标签最小权重 */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-300">最小显示权重</span>
            <span className="text-xs text-cyan-400 font-mono bg-slate-700/50 px-2 py-0.5 rounded">≥{theme.edgeLabelMinWeight}</span>
          </div>
          <input
            type="range"
            min="1"
            max="5"
            step="1"
            value={theme.edgeLabelMinWeight}
            onChange={(e) => setTheme({ edgeLabelMinWeight: parseInt(e.target.value) })}
            className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
          />
        </div>
      </div>

      {/* 节点标签设置 */}
      <div className="border-t border-slate-700 pt-3 space-y-2">
        <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold flex items-center gap-1.5">
          <Type className="w-3 h-3" />
          节点标签
        </div>

        {/* 显示节点标签开关 */}
        <label className="flex items-center gap-2.5 cursor-pointer p-1.5 rounded-lg hover:bg-slate-700/30 transition-colors">
          <input
            type="checkbox"
            checked={theme.showNodeLabels}
            onChange={(e) => setTheme({ showNodeLabels: e.target.checked })}
            className="sr-only"
          />
          <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${theme.showNodeLabels ? 'bg-cyan-500 border-transparent' : 'bg-slate-700 border-slate-600'}`}>
            {theme.showNodeLabels && <Check className="w-3 h-3 text-white" />}
          </div>
          <Type className="w-4 h-4 text-slate-400" />
          <span className="text-sm text-slate-300">显示节点名称</span>
        </label>

        {/* 节点标签颜色 */}
        <div className="flex items-center justify-between p-1.5 rounded-lg hover:bg-slate-700/30 transition-colors">
          <span className="text-sm text-slate-300">标签颜色</span>
          <label className="cursor-pointer relative">
            <input
              type="color"
              value={theme.nodeLabelColor}
              onChange={(e) => setTheme({ nodeLabelColor: e.target.value })}
              className="sr-only"
            />
            <div
              className="w-7 h-7 rounded-md border-2 border-slate-600 hover:border-white transition-colors"
              style={{ backgroundColor: theme.nodeLabelColor }}
            />
          </label>
        </div>
      </div>
    </div>
  );
};

export default ColorSettings;
