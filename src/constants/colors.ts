// src/constants/colors.ts
import { BeadColor } from '../types';

/**
 * アクアビーズの標準カラーパレット
 * 実際のアクアビーズの色に近いRGB値を設定
 */
export const BEAD_COLORS: BeadColor[] = [
  {
    id: 'white',
    name: '白',
    rgb: [255, 255, 255],
    hex: '#FFFFFF',
  },
  {
    id: 'black',
    name: '黒',
    rgb: [30, 30, 30],
    hex: '#1E1E1E',
  },
  {
    id: 'red',
    name: '赤',
    rgb: [237, 28, 36],
    hex: '#ED1C24',
  },
  {
    id: 'pink',
    name: 'ピンク',
    rgb: [255, 174, 201],
    hex: '#FFAEC9',
  },
  {
    id: 'orange',
    name: 'オレンジ',
    rgb: [255, 127, 39],
    hex: '#FF7F27',
  },
  {
    id: 'yellow',
    name: '黄色',
    rgb: [255, 242, 0],
    hex: '#FFF200',
  },
  {
    id: 'light_green',
    name: '黄緑',
    rgb: [181, 230, 29],
    hex: '#B5E61D',
  },
  {
    id: 'green',
    name: '緑',
    rgb: [34, 177, 76],
    hex: '#22B14C',
  },
  {
    id: 'light_blue',
    name: '水色',
    rgb: [0, 174, 239],
    hex: '#00AEEF',
  },
  {
    id: 'blue',
    name: '青',
    rgb: [0, 114, 188],
    hex: '#0072BC',
  },
  {
    id: 'purple',
    name: '紫',
    rgb: [146, 39, 143],
    hex: '#92278F',
  },
  {
    id: 'brown',
    name: '茶色',
    rgb: [136, 85, 68],
    hex: '#885544',
  },
  {
    id: 'beige',
    name: 'ベージュ',
    rgb: [239, 228, 176],
    hex: '#EFE4B0',
  },
  {
    id: 'gray',
    name: 'グレー',
    rgb: [128, 128, 128],
    hex: '#808080',
  },
];

/**
 * デフォルトで選択される色
 */
export const DEFAULT_COLOR_ID = 'red';

/**
 * 空のセル（ビーズなし）を表す色
 */
export const EMPTY_COLOR: BeadColor = {
  id: 'empty',
  name: '空',
  rgb: [240, 240, 240],
  hex: '#F0F0F0',
};

/**
 * カラーIDから色情報を取得
 */
export const getColorById = (colorId: string): BeadColor | undefined => {
  return BEAD_COLORS.find(color => color.id === colorId);
};

/**
 * RGB値から最も近い色を見つける（ユークリッド距離）
 */
export const findNearestColor = (rgb: [number, number, number]): BeadColor => {
  let minDistance = Infinity;
  let nearestColor = BEAD_COLORS[0];

  for (const color of BEAD_COLORS) {
    const distance = Math.sqrt(
      Math.pow(rgb[0] - color.rgb[0], 2) +
      Math.pow(rgb[1] - color.rgb[1], 2) +
      Math.pow(rgb[2] - color.rgb[2], 2)
    );

    if (distance < minDistance) {
      minDistance = distance;
      nearestColor = color;
    }
  }

  return nearestColor;
};


