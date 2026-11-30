interface ScaleInputProps {
  label: string;
  levels: string[];
  value: number | null;
  onChange: (value: number) => void;
}

// A 1-5 scale: one button per level, with the level label underneath.
export function ScaleInput({ label, levels, value, onChange }: ScaleInputProps) {
  return (
    <div>
      <p className="text-sm font-medium text-modyra-text mb-3">{label}</p>
      <div className="grid grid-cols-5 gap-2" role="group" aria-label={label}>
        {levels.map((levelLabel, index) => {
          const level = index + 1;
          const selected = value === level;
          return (
            <button
              key={level}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(level)}
              className={`flex flex-col items-center gap-1 rounded-2xl border py-3 px-1 transition-all active:scale-[0.97] ${
                selected
                  ? 'border-modyra-accent bg-modyra-accent text-white'
                  : 'border-modyra-border bg-modyra-card text-modyra-text hover:border-modyra-accent/30'
              }`}>
              <span className="text-xl font-semibold">{level}</span>
              <span className="text-[11px] leading-tight">{levelLabel}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
