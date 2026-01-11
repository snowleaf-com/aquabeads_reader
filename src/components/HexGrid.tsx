import { useRef, useState, useCallback } from 'react';
import { Stage, Layer, Circle, Group } from 'react-konva';
import { Grid, Hex } from 'honeycomb-grid';
import { useBeadStore } from '../store/beadStore';
import { HEX_SIZE, getHexFromPoint, getHexId } from '../utils/hexGrid';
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

  const handleClick = useCallback(
    (e: any) => {
      const stage = e.target.getStage();
      const pointerPos = stage.getPointerPosition();
      if (!pointerPos) return;

      const hex = getHexFromPoint(grid, pointerPos.x, pointerPos.y);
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
    [grid, beads, selectedColorId, setBead, removeBead]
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

      const hex = getHexFromPoint(grid, pointerPos.x, pointerPos.y);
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
    [grid, beads, selectedColorId, setBead, isDragging]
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
            const point = hex.toPoint();
            const hexId = getHexId(hex);
            const bead = beads.get(hexId);
            const color = bead
              ? getColorById(bead.colorId) || EMPTY_COLOR
              : EMPTY_COLOR;

            return (
              <Group key={hexId} x={point.x} y={point.y}>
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


