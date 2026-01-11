import { useRef, useState, useCallback, useMemo } from 'react';
import { Stage, Layer, Circle, Group } from 'react-konva';
import { Grid } from 'honeycomb-grid';
import { useBeadStore } from '../store/beadStore';
import { HEX_SIZE, getHexFromPoint, getHexId, Hex } from '../utils/hexGrid';
import { getColorById, EMPTY_COLOR } from '../constants/colors';
import { Bead } from '../types';

interface HexGridProps {
  width: number;
  height: number;
  grid: Grid<Hex>;
}

export const HexGrid = ({ width, height, grid }: HexGridProps) => {
  const beads = useBeadStore((state) => state.beads);
  const selectedColorId = useBeadStore((state) => state.selectedColorId);
  const setBead = useBeadStore((state) => state.setBead);
  const removeBead = useBeadStore((state) => state.removeBead);
  const [isDragging, setIsDragging] = useState(false);

  // グリッド全体のバウンディングボックスを計算
  const gridBounds = useMemo(() => {
    if (grid.length === 0) {
      return { minX: 0, minY: 0, maxX: 0, maxY: 0, centerX: 0, centerY: 0 };
    }

    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;

    for (const hex of grid) {
      minX = Math.min(minX, hex.x);
      minY = Math.min(minY, hex.y);
      maxX = Math.max(maxX, hex.x);
      maxY = Math.max(maxY, hex.y);
    }

    const centerX = (minX + maxX) / 2;
    const centerY = (minY + maxY) / 2;

    return { minX, minY, maxX, maxY, centerX, centerY };
  }, [grid]);

  // 中央配置のためのオフセットを計算
  const offsetX = useMemo(() => {
    return width / 2 - gridBounds.centerX;
  }, [width, gridBounds.centerX]);

  const offsetY = useMemo(() => {
    return height / 2 - gridBounds.centerY;
  }, [height, gridBounds.centerY]);

  const handleClick = useCallback(
    (e: any) => {
      const stage = e.target.getStage();
      const pointerPos = stage.getPointerPosition();
      if (!pointerPos) return;

      // オフセットを考慮した座標でhexを取得
      const hex = getHexFromPoint(grid, pointerPos.x - offsetX, pointerPos.y - offsetY);
      if (!hex) return;

      const hexId = getHexId(hex);
      const existingBead = beads.get(hexId);

      if (existingBead) {
        // 既存のビーズを削除
        removeBead(hexId);
      } else {
        // 新しいビーズを配置
        const bead: Bead = {
          hexId,
          colorId: selectedColorId,
          x: hex.q,
          y: hex.r,
        };
        setBead(hexId, bead);
      }
    },
    [grid, beads, selectedColorId, setBead, removeBead, offsetX, offsetY]
  );

  const handleMouseDown = useCallback(() => {
    setIsDragging(true);
  }, []);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleMouseMove = useCallback(
    (e: any) => {
      if (!isDragging) return;

      const stage = e.target.getStage();
      const pointerPos = stage.getPointerPosition();
      if (!pointerPos) return;

      // オフセットを考慮した座標でhexを取得
      const hex = getHexFromPoint(grid, pointerPos.x - offsetX, pointerPos.y - offsetY);
      if (!hex) return;

      const hexId = getHexId(hex);
      if (beads.has(hexId)) return; // 既にビーズがある場合はスキップ

      const bead: Bead = {
        hexId,
        colorId: selectedColorId,
        x: hex.q,
        y: hex.r,
      };
      setBead(hexId, bead);
    },
    [grid, beads, selectedColorId, setBead, isDragging, offsetX, offsetY]
  );

  return (
    <div className="border border-gray-300 rounded-lg overflow-hidden bg-gray-50">
      <Stage
        width={width}
        height={height}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onMouseMove={handleMouseMove}
        onClick={handleClick}
      >
        <Layer>
          {/* グリッドの描画 */}
          {Array.from(grid).map((hex) => {
            const hexId = getHexId(hex);
            const bead = beads.get(hexId);
            const color = bead
              ? getColorById(bead.colorId) || EMPTY_COLOR
              : EMPTY_COLOR;

            return (
              <Group key={hexId} x={hex.x + offsetX} y={hex.y + offsetY}>
                <Circle
                  radius={HEX_SIZE * 0.8}
                  fill={color.hex}
                  stroke="#ccc"
                  strokeWidth={1}
                />
              </Group>
            );
          })}
        </Layer>
      </Stage>
    </div>
  );
};


