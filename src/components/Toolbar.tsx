import { useBeadStore } from '../store/beadStore';

export const Toolbar = () => {
  const clearAll = useBeadStore((state) => state.clearAll);
  const gridSize = useBeadStore((state) => state.gridSize);
  const setGridSize = useBeadStore((state) => state.setGridSize);

  return (
    <div className="p-4 bg-white rounded-lg shadow-md">
      <h3 className="text-sm font-semibold mb-3 text-gray-700">ツール</h3>
      <div className="space-y-3">
        <div>
          <label className="block text-xs text-gray-600 mb-1">
            グリッドサイズ: {gridSize}
          </label>
          <input
            type="range"
            min="5"
            max="20"
            value={gridSize}
            onChange={(e) => setGridSize(parseInt(e.target.value, 10))}
            className="w-full"
          />
        </div>
        <button
          onClick={clearAll}
          className="w-full px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
        >
          すべてクリア
        </button>
      </div>
    </div>
  );
};


