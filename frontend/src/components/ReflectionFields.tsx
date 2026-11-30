export type ReflectionValues = {
  good_things: string;
  bad_things: string;
  improvements: string;
  gratitude: string;
  notes: string;
};

interface ReflectionFieldsProps {
  values: ReflectionValues;
  onChange: (field: keyof ReflectionValues, value: string) => void;
}

const FIELDS: { id: keyof ReflectionValues; label: string; placeholder: string }[] = [
  { id: 'good_things', label: '¿Qué hice bien?', placeholder: 'Lo que salió bien hoy' },
  { id: 'bad_things', label: '¿Qué hice mal?', placeholder: 'Lo que no salió como quería' },
  { id: 'improvements', label: '¿Cómo puedo mejorarlo?', placeholder: 'Qué haría distinto mañana' },
  { id: 'gratitude', label: 'Gratitud', placeholder: 'De qué estoy agradecida hoy' },
  { id: 'notes', label: 'Notas', placeholder: 'Cualquier otra cosa' }
];

export function ReflectionFields({ values, onChange }: ReflectionFieldsProps) {
  return (
    <div className="bg-modyra-card rounded-3xl p-6 shadow-soft border border-modyra-border/50">
      <h3 className="text-lg font-medium text-modyra-text mb-1">Reflexión</h3>
      <p className="text-sm text-modyra-muted mb-4">Todo es opcional.</p>
      <div className="space-y-5">
        {FIELDS.map((field) => (
          <div key={field.id}>
            <label
              htmlFor={field.id}
              className="block text-sm font-medium text-modyra-text mb-2">
              {field.label}
            </label>
            <textarea
              id={field.id}
              rows={3}
              maxLength={2000}
              className="w-full rounded-2xl border border-modyra-border bg-modyra-bg/50 px-4 py-3 text-modyra-text placeholder:text-modyra-muted focus:outline-none focus:ring-2 focus:ring-modyra-accent/20 focus:border-modyra-accent transition-all resize-none"
              placeholder={field.placeholder}
              value={values[field.id]}
              onChange={(e) => onChange(field.id, e.target.value)} />
          </div>
        ))}
      </div>
    </div>
  );
}
