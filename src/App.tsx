import { useState, useEffect } from 'react';
import { HexGrid } from './components/HexGrid';
import { ColorPicker } from './components/ColorPicker';
import { ImageScanner } from './components/ImageScanner';
import { Toolbar } from './components/Toolbar';
import { useGridState } from './hooks/useGridState';

const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 600;

function App() {
  const [activeTab, setActiveTab] = useState<'editor' | 'scanner'>('editor');
  const { grid } = useGridState(CANVAS_WIDTH, CANVAS_HEIGHT);

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-7xl mx-auto">
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800">
            アクアビーズ配置読み取りシステム
          </h1>
        </header>

        <div className="flex gap-4">
          {/* サイドバー */}
          <div className="w-64 space-y-4 flex-shrink-0">
            <div className="flex gap-2 mb-4">
              <button
                onClick={() => setActiveTab('editor')}
                className={`flex-1 px-4 py-2 rounded ${
                  activeTab === 'editor'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 text-gray-700'
                }`}
              >
                エディタ
              </button>
              <button
                onClick={() => setActiveTab('scanner')}
                className={`flex-1 px-4 py-2 rounded ${
                  activeTab === 'scanner'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 text-gray-700'
                }`}
              >
                スキャン
              </button>
            </div>

            {activeTab === 'editor' && (
              <>
                <ColorPicker />
                <Toolbar />
              </>
            )}

            {activeTab === 'scanner' && (
              <ImageScanner grid={grid} onScanComplete={() => setActiveTab('editor')} />
            )}
          </div>

          {/* メインエリア */}
          <div className="flex-1">
            {activeTab === 'editor' && (
              <HexGrid width={CANVAS_WIDTH} height={CANVAS_HEIGHT} grid={grid} />
            )}
            {activeTab === 'scanner' && (
              <div className="bg-white rounded-lg shadow-md p-4">
                <p className="text-gray-600">
                  画像をアップロードして、アクアビーズの配置を読み取ります。
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;


