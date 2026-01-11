import { BEAD_COLORS, getColorById } from '../constants/colors';
import { useBeadStore } from '../store/beadStore';

export const ColorPicker = () => {
  const selectedColorId = useBeadStore((state) => state.selectedColorId);
  const setSelectedColor = useBeadStore((state) => state.setSelectedColor);

  return (
    <div className="p-4 bg-white rounded-lg shadow-md">
      <h3 className="text-sm font-semibold mb-3 text-gray-700">色選択</h3>
      <div className="grid grid-cols-7 gap-2">
        {BEAD_COLORS.map((color) => {
          const isSelected = color.id === selectedColorId;
          return (
            <button
              key={color.id}
              onClick={() => setSelectedColor(color.id)}
              className={`
                w-10 h-10 rounded-full border-2 transition-all
                ${isSelected ? 'border-gray-800 scale-110' : 'border-gray-300'}
                hover:scale-105 active:scale-95
              `}
              style={{ backgroundColor: color.hex }}
              title={color.name}
            />
          );
        })}
      </div>
      {selectedColorId && (
        <div className="mt-3 text-xs text-gray-600">
          選択中: {getColorById(selectedColorId)?.name}
        </div>
      )}
    </div>
  );
};


