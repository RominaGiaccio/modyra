import { ChecklistItem } from './ChecklistItem';
import { ScaleInput } from './ScaleInput';
import type { CatalogCategory } from '../api';

interface CategorySectionProps {
  category: CatalogCategory;
  scales: Record<string, number>;
  items: Record<string, boolean>;
  onScaleChange: (key: string, value: number) => void;
  onItemChange: (id: string, checked: boolean) => void;
}

export function CategorySection({
  category,
  scales,
  items,
  onScaleChange,
  onItemChange
}: CategorySectionProps) {
  return (
    <div className="bg-modyra-card rounded-3xl p-6 shadow-soft border border-modyra-border/50">
      <h3 className="text-lg font-medium text-modyra-text mb-4">
        {category.label}
      </h3>

      {category.scales.length > 0 &&
      <div className="space-y-6 mb-6">
          {category.scales.map((scale) =>
        <ScaleInput
          key={scale.key}
          label={scale.label}
          levels={scale.levels}
          value={scales[scale.key] ?? null}
          onChange={(value) => onScaleChange(scale.key, value)} />
        )}
        </div>
      }

      {category.items.length > 0 &&
      <div className="space-y-3">
          {category.items.map((item) =>
        <ChecklistItem
          key={item.key}
          id={item.key}
          label={item.label}
          checked={items[item.key] ?? false}
          onChange={onItemChange} />
        )}
        </div>
      }
    </div>
  );
}
