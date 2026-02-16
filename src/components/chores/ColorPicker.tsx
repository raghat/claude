import { CHORE_COLORS } from '@/lib/utils';
import { Label } from '@/components/ui/label';
import { Check } from 'lucide-react';

interface ColorPickerProps {
  value: string;
  onChange: (color: string) => void;
}

export function ColorPicker({ value, onChange }: ColorPickerProps) {
  return (
    <div>
      <Label>Color</Label>
      <div className="flex flex-wrap gap-2 mt-1">
        {CHORE_COLORS.map((color) => (
          <button
            key={color}
            type="button"
            onClick={() => onChange(color)}
            className="w-7 h-7 rounded-full flex items-center justify-center transition-transform hover:scale-110"
            style={{ backgroundColor: color }}
          >
            {value === color && <Check className="h-4 w-4 text-white" />}
          </button>
        ))}
      </div>
    </div>
  );
}
