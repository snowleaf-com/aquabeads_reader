import { useMemo } from 'react';
import { Grid, rectangle } from 'honeycomb-grid';
import { HEX_SIZE, Hex } from '../utils/hexGrid';
import { useBeadStore } from '../store/beadStore';

/**
 * グリッド状態を管理するフック
 */
export const useGridState = (canvasWidth: number, canvasHeight: number) => {
  const gridSize = useBeadStore((state) => state.gridSize);

  const grid = useMemo(() => {
    // キャンバスサイズに基づいてグリッドサイズを計算
    const width = Math.ceil(canvasWidth / (HEX_SIZE * 2));
    const height = Math.ceil(canvasHeight / (HEX_SIZE * 1.732)); // 六角形の高さ
    return new Grid(Hex, rectangle({ width, height, start: [0, 0] }));
  }, [canvasWidth, canvasHeight, gridSize]);

  return { grid };
};


