/**
 * ビーズの色情報
 */
export interface BeadColor {
  id: string;
  name: string;
  rgb: [number, number, number];
  hex: string;
}

/**
 * グリッド上のビーズ配置
 */
export interface Bead {
  hexId: string; // honeycomb-gridのhex ID
  colorId: string; // 色のID
  x: number; // グリッド座標
  y: number; // グリッド座標
}

/**
 * グリッドの状態
 */
export interface GridState {
  beads: Map<string, Bead>; // hexIdをキーとしたビーズマップ
  selectedColorId: string;
  gridSize: number; // グリッドのサイズ（半径）
}

/**
 * 画像処理用の座標
 */
export interface Point {
  x: number;
  y: number;
}

/**
 * 台形補正用の四隅の座標
 */
export interface PerspectiveCorners {
  topLeft: Point;
  topRight: Point;
  bottomLeft: Point;
  bottomRight: Point;
}


