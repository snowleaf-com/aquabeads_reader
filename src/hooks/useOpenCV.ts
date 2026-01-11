import { useState, useEffect } from 'react';

/**
 * OpenCV.jsの読み込み状態を管理するフック
 */
export const useOpenCV = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // @ts-ignore - OpenCV.jsはグローバルに読み込まれる
    if (typeof cv !== 'undefined') {
      setIsLoaded(true);
      return;
    }

    // OpenCVがまだ読み込まれていない場合、読み込みを待つ
    const checkOpenCV = setInterval(() => {
      // @ts-ignore
      if (typeof cv !== 'undefined') {
        setIsLoaded(true);
        clearInterval(checkOpenCV);
      }
    }, 100);

    // タイムアウト（10秒）
    const timeout = setTimeout(() => {
      clearInterval(checkOpenCV);
      if (!isLoaded) {
        setError('OpenCVの読み込みに失敗しました');
      }
    }, 10000);

    return () => {
      clearInterval(checkOpenCV);
      clearTimeout(timeout);
    };
  }, [isLoaded]);

  return { isLoaded, error };
};


