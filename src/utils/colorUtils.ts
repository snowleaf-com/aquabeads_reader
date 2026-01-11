import { findNearestColor } from '../constants/colors';
import { BeadColor } from '../types';

/**
 * RGB値から最も近いビーズ色を見つける
 */
export const matchColor = (rgb: [number, number, number]): BeadColor => {
  return findNearestColor(rgb);
};

/**
 * 画像データから指定座標のRGB値を取得
 */
export const getPixelColor = (
  imageData: ImageData,
  x: number,
  y: number
): [number, number, number] => {
  const index = (y * imageData.width + x) * 4;
  return [
    imageData.data[index],
    imageData.data[index + 1],
    imageData.data[index + 2],
  ];
};


