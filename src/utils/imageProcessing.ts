import { Point, PerspectiveCorners } from '../types';

/**
 * OpenCVを使用して台形補正を行う
 */
export const warpPerspective = (
  src: HTMLImageElement | HTMLCanvasElement,
  corners: PerspectiveCorners,
  width: number,
  height: number
): HTMLCanvasElement | null => {
  // @ts-ignore - OpenCV.jsはグローバルに読み込まれる
  if (typeof cv === 'undefined') {
    console.error('OpenCV is not loaded');
    return null;
  }

  try {
    // @ts-ignore
    const cv = window.cv;
    const srcMat = cv.imread(src);
    const dstSize = new cv.Size(width, height);

    // 四隅の座標を配列に変換
    const srcPoints = cv.matFromArray(
      4,
      1,
      cv.CV_32FC2,
      [
        corners.topLeft.x,
        corners.topLeft.y,
        corners.topRight.x,
        corners.topRight.y,
        corners.bottomRight.x,
        corners.bottomRight.y,
        corners.bottomLeft.x,
        corners.bottomLeft.y,
      ]
    );

    const dstPoints = cv.matFromArray(
      4,
      1,
      cv.CV_32FC2,
      [0, 0, width, 0, width, height, 0, height]
    );

    // 透視変換行列を計算
    const M = cv.getPerspectiveTransform(srcPoints, dstPoints);

    // 透視変換を実行
    const dstMat = new cv.Mat();
    cv.warpPerspective(srcMat, dstMat, M, dstSize);

    // Canvasに変換
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    cv.imshow(canvas, dstMat);

    // メモリ解放
    srcMat.delete();
    dstMat.delete();
    srcPoints.delete();
    dstPoints.delete();
    M.delete();

    return canvas;
  } catch (error) {
    console.error('Error in warpPerspective:', error);
    return null;
  }
};

/**
 * 画像を読み込む
 */
export const loadImage = (file: File): Promise<HTMLImageElement> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });
};


