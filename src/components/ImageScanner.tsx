import { useState, useRef, useCallback } from 'react';
import { loadImage, warpPerspective } from '../utils/imageProcessing';
import { useOpenCV } from '../hooks/useOpenCV';
import { PerspectiveCorners, Point } from '../types';
import { useBeadStore } from '../store/beadStore';
import { getHexFromPoint, getHexId } from '../utils/hexGrid';
import { Grid, Hex } from 'honeycomb-grid';
import { getPixelColor, matchColor } from '../utils/colorUtils';

interface ImageScannerProps {
  grid: Grid<Hex>;
  onScanComplete?: () => void;
}

export const ImageScanner = ({ grid, onScanComplete }: ImageScannerProps) => {
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [corners, setCorners] = useState<PerspectiveCorners | null>(null);
  const [warpedImage, setWarpedImage] = useState<HTMLCanvasElement | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { isLoaded: isOpenCVLoaded } = useOpenCV();
  const setBead = useBeadStore((state) => state.setBead);

  const handleFileChange = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;

      try {
        const img = await loadImage(file);
        setImage(img);
        // 初期の四隅を設定（画像の四隅）
        setCorners({
          topLeft: { x: 0, y: 0 },
          topRight: { x: img.width, y: 0 },
          bottomLeft: { x: 0, y: img.height },
          bottomRight: { x: img.width, y: img.height },
        });
      } catch (error) {
        console.error('画像の読み込みに失敗しました:', error);
      }
    },
    []
  );

  const handleCornerDrag = useCallback(
    (corner: keyof PerspectiveCorners, x: number, y: number) => {
      if (!corners) return;
      setCorners({
        ...corners,
        [corner]: { x, y },
      });
    },
    [corners]
  );

  const handleWarp = useCallback(() => {
    if (!image || !corners || !isOpenCVLoaded) return;

    const warped = warpPerspective(image, corners, 800, 800);
    if (warped) {
      setWarpedImage(warped);
    }
  }, [image, corners, isOpenCVLoaded]);

  const handleScan = useCallback(() => {
    if (!warpedImage || !grid) return;

    setIsScanning(true);

    try {
      const ctx = warpedImage.getContext('2d');
      if (!ctx) return;

      const imageData = ctx.getImageData(0, 0, warpedImage.width, warpedImage.height);

      // 各グリッドセルに対応する画像上の座標を計算
      for (const hex of grid) {
        const hexPoint = hex.toPoint();
        // グリッド座標を画像座標に変換（簡易実装）
        const imageX = Math.floor(
          (hexPoint.x / 400) * warpedImage.width
        );
        const imageY = Math.floor(
          (hexPoint.y / 400) * warpedImage.height
        );

        if (
          imageX >= 0 &&
          imageX < warpedImage.width &&
          imageY >= 0 &&
          imageY < warpedImage.height
        ) {
          const rgb = getPixelColor(imageData, imageX, imageY);
          const matchedColor = matchColor(rgb);

          if (matchedColor.id !== 'empty') {
            const hexId = getHexId(hex);
            setBead(hexId, {
              hexId,
              colorId: matchedColor.id,
              x: hex.q,
              y: hex.r,
            });
          }
        }
      }

      onScanComplete?.();
    } catch (error) {
      console.error('スキャンエラー:', error);
    } finally {
      setIsScanning(false);
    }
  }, [warpedImage, grid, setBead, onScanComplete]);

  return (
    <div className="p-4 bg-white rounded-lg shadow-md">
      <h3 className="text-lg font-semibold mb-4">画像読み取り</h3>

      {!isOpenCVLoaded && (
        <div className="text-sm text-yellow-600 mb-2">
          OpenCVを読み込み中...
        </div>
      )}

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">
            画像をアップロード
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
          />
        </div>

        {image && corners && (
          <div className="relative">
            <img
              src={image.src}
              alt="Uploaded"
              className="max-w-full h-auto border border-gray-300"
            />
            {/* 四隅のハンドル表示（簡易実装） */}
            <div className="text-xs text-gray-600 mt-2">
              四隅の調整機能は今後実装予定
            </div>
          </div>
        )}

        {image && corners && (
          <button
            onClick={handleWarp}
            disabled={!isOpenCVLoaded}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            補正実行
          </button>
        )}

        {warpedImage && (
          <div>
            <div className="mb-2">
              <img
                src={warpedImage.toDataURL()}
                alt="Warped"
                className="max-w-full h-auto border border-gray-300"
              />
            </div>
            <button
              onClick={handleScan}
              disabled={isScanning}
              className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {isScanning ? 'スキャン中...' : 'グリッドに読み込む'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};


