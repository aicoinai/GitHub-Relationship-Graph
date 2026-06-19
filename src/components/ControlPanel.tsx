import React from 'react';
import { useGraphStore } from '../store/graphStore';
import { Box, Maximize2, Minimize2, Sliders, RotateCcw, Type, Crosshair } from 'lucide-react';

const ControlPanel: React.FC = () => {
  const { is3D, toggleDimension, forceStrength, setForceStrength, nodeSizeScale, setNodeSizeScale, fontSizeScale, setFontSizeScale, setFocusNode } = useGraphStore();

  const handleReset = () => {
    setForceStrength(1);
    setNodeSizeScale(1);
    setFontSizeScale(1);
  };

  const handleResetView = () => {
    setFocusNode(null);
  };

  return (
    <div className="bg-slate-900/95 backdrop-blur-md rounded-lg p-4 space-y-4 text-white border border-slate-700/60 shadow-xl shadow-black/40">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-cyan-400" />
          <h3 className="font-semibold text-xs uppercase tracking-widest text-slate-300">视图控制</h3>
        </div>
        <button
          onClick={handleReset}
          className="p-1.5 rounded border border-slate-700 hover:border-cyan-500/50 hover:bg-cyan-500/10 transition-all"
          title="重置参数"
        >
          <RotateCcw className="w-3.5 h-3.5 text-slate-400 hover:text-cyan-400 transition-colors" />
        </button>
      </div>

      {/* 2D/3D切换 */}
      <button
        onClick={toggleDimension}
        className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded border border-cyan-500/40 bg-cyan-500/5 hover:bg-cyan-500/15 hover:border-cyan-400/60 transition-all text-sm font-medium font-mono tracking-wide"
      >
        {is3D ? (
          <>
            <Minimize2 className="w-4 h-4 text-cyan-400" />
            <span className="text-cyan-300">2D MODE</span>
          </>
        ) : (
          <>
            <Maximize2 className="w-4 h-4 text-cyan-400" />
            <span className="text-cyan-300">3D MODE</span>
          </>
        )}
      </button>

      {/* 重置视图 */}
      <button
        onClick={handleResetView}
        className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded border border-slate-600/60 bg-slate-800/30 hover:bg-slate-700/40 hover:border-slate-500/60 transition-all text-xs font-medium font-mono tracking-wide text-slate-400 hover:text-slate-200"
        title="重置视图到原点"
      >
        <Crosshair className="w-3.5 h-3.5" />
        <span>RESET VIEW</span>
      </button>

      {/* 力导向强度 */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">力导向强度</span>
          <span className="text-xs text-cyan-400 font-mono font-semibold bg-slate-800/80 border border-slate-700/50 px-2 py-0.5 rounded">
            {forceStrength.toFixed(1)}x
          </span>
        </div>
        <input
          type="range"
          min="0.1"
          max="2"
          step="0.1"
          value={forceStrength}
          onChange={(e) => setForceStrength(parseFloat(e.target.value))}
          className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
        />
        <div className="flex justify-between text-xs text-slate-600 font-mono">
          <span>COMPACT</span>
          <span>SPARSE</span>
        </div>
      </div>

      {/* 节点大小 */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">节点大小</span>
          <span className="text-xs text-purple-400 font-mono font-semibold bg-slate-800/80 border border-slate-700/50 px-2 py-0.5 rounded">
            {nodeSizeScale.toFixed(1)}x
          </span>
        </div>
        <input
          type="range"
          min="0.5"
          max="2"
          step="0.1"
          value={nodeSizeScale}
          onChange={(e) => setNodeSizeScale(parseFloat(e.target.value))}
          className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
        />
        <div className="flex justify-between text-xs text-slate-600 font-mono">
          <span>SMALL</span>
          <span>LARGE</span>
        </div>
      </div>

      {/* 字体大小 */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Type className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">字体大小</span>
          </div>
          <span className="text-xs text-cyan-400 font-mono font-semibold bg-slate-800/80 border border-slate-700/50 px-2 py-0.5 rounded">
            {fontSizeScale.toFixed(1)}x
          </span>
        </div>
        <input
          type="range"
          min="0.5"
          max="3"
          step="0.1"
          value={fontSizeScale}
          onChange={(e) => setFontSizeScale(parseFloat(e.target.value))}
          className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
        />
        <div className="flex justify-between text-xs text-slate-600 font-mono">
          <span>SMALL</span>
          <span>LARGE</span>
        </div>
      </div>

      {/* 当前状态 */}
      <div className="border-t border-slate-700/60 pt-3">
        <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
          <Box className="w-3.5 h-3.5 text-cyan-400" />
          <span>DIM:</span>
          <span className="text-cyan-300 font-semibold">{is3D ? '3D' : '2D'}</span>
        </div>
      </div>
    </div>
  );
};

export default ControlPanel;
