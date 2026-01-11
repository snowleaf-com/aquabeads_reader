import { useMemo } from 'react';
// @ts-expect-error - honeycomb-gridの型定義の問題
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
    const fullGrid = new Grid(Hex, rectangle({ width, height, start: [0, 0] }));
    
    // 奇数行の右端のセルを除外する
    // 各行（r）ごとに、その行の最大のq座標を持つセルを見つけて除外
    const rows = new Map<number, { maxQ: number; hex: Hex }>();
    
    // 各行の最大q座標を見つける
    for (const hex of fullGrid) {
      const r = hex.r;
      if (!rows.has(r) || rows.get(r)!.maxQ < hex.q) {
        rows.set(r, { maxQ: hex.q, hex });
      }
    }
    
    // 奇数行の右端のセルを除外
    const excludedHexes = new Set<string>();
    for (const [r, { hex }] of rows.entries()) {
      if (r % 2 !== 0) {
        // 奇数行の場合、右端のセルを除外
        excludedHexes.add(`${hex.q},${hex.r}`);
      }
    }
    
    // 除外するセルを除いたグリッドを作成
    const filteredHexes: Hex[] = [];
    for (const hex of fullGrid) {
      if (!excludedHexes.has(`${hex.q},${hex.r}`)) {
        filteredHexes.push(hex);
      }
    }
    
    return new Grid(Hex, filteredHexes);
  }, [canvasWidth, canvasHeight, gridSize]);

  return { grid };
};


