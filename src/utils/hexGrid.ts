import { Grid, defineHex, rectangle } from 'honeycomb-grid';
import { Bead } from '../types';

/**
 * 六角グリッドの設定
 */
export const HEX_SIZE = 20; // 六角形のサイズ（半径）

/**
 * Hexクラスを定義
 */
export const Hex = defineHex({ dimensions: HEX_SIZE });

/**
 * Hex型をエクスポート
 */
export type Hex = InstanceType<typeof Hex>;

/**
 * グリッドを作成
 */
export const createGrid = (width: number, height: number): Grid<Hex> => {
  return new Grid(Hex, rectangle({ width, height, start: [0, 0] }));
};

/**
 * 画面座標から六角形のセルを取得
 */
export const getHexFromPoint = (
  grid: Grid<Hex>,
  x: number,
  y: number
): Hex | null => {
  // 簡易的な実装: 各hexの中心点との距離を計算
  let minDistance = Infinity;
  let nearestHex: Hex | null = null;

  for (const hex of grid) {
    const distance = Math.sqrt(
      Math.pow(x - hex.x, 2) + Math.pow(y - hex.y, 2)
    );

    if (distance < HEX_SIZE && distance < minDistance) {
      minDistance = distance;
      nearestHex = hex;
    }
  }

  return nearestHex;
};

/**
 * Hex IDを生成
 */
export const getHexId = (hex: Hex): string => {
  return `${hex.q},${hex.r}`;
};

/**
 * Hex IDからHex座標を取得
 */
export const parseHexId = (hexId: string): { q: number; r: number } | null => {
  const parts = hexId.split(',');
  if (parts.length !== 2) return null;
  const q = parseInt(parts[0], 10);
  const r = parseInt(parts[1], 10);
  if (isNaN(q) || isNaN(r)) return null;
  return { q, r };
};


