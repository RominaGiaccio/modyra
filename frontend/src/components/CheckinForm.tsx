import React, { useEffect, useState } from 'react';
import { format } from 'date-fns';
import { InsightsPreviewCard } from './InsightsPreviewCard';
import { ScaleInput } from './ScaleInput';
import { CategorySection } from './CategorySection';
import { ReflectionFields, type ReflectionValues } from './ReflectionFields';
import { motion } from 'framer-motion';
import { getCatalog, type Catalog, type CheckInInput } from '../api';

interface CheckinFormProps {
  onSubmit: (data: CheckInInput) => Promise<void>;
}

const EMPTY_REFLECTION: ReflectionValues = {
  good_things: '',
  bad_things: '',
  improvements: '',
  gratitude: '',
  notes: ''
};

export function CheckinForm({ onSubmit }: CheckinFormProps) {
  const [catalog, setCatalog] = useState<Catalog | null>(null);
  const [catalogError, setCatalogError] = useState<string | null>(null);
  const [mood, setMood] = useState<number | null>(null);
  const [scales, setScales] = useState<Record<string, number>>({});
  const [items, setItems] = useState<Record<string, boolean>>({});
  const [reflection, setReflection] = useState<ReflectionValues>(EMPTY_REFLECTION);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const today = new Date();
  const formattedDate = format(today, 'EEEE, MMMM do');

  useEffect(() => {
    getCatalog()
      .then(setCatalog)
      .catch(() => setCatalogError('Could not load the check-in items. Is the backend running?'));
  }, []);

  const handleScaleChange = (key: string, value: number) => {
    setScales((prev) => ({ ...prev, [key]: value }));
  };

  const handleItemChange = (id: string, checked: boolean) => {
    setItems((prev) => ({
      ...prev,
      [id]: checked
    }));
  };

  const handleReflectionChange = (field: keyof ReflectionValues, value: string) => {
    setReflection((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (mood === null || catalog === null) return;
    setIsSubmitting(true);
    setError(null);

    // Send every catalog item explicitly, so unchecked items are saved as false.
    const allItems: Record<string, boolean> = {};
    catalog.categories.forEach((category) =>
      category.items.forEach((item) => {
        allItems[item.key] = items[item.key] ?? false;
      })
    );
    const text = (value: string) => value.trim() || null;

    try {
      await onSubmit({
        mood,
        scales,
        items: allItems,
        good_things: text(reflection.good_things),
        bad_things: text(reflection.bad_things),
        improvements: text(reflection.improvements),
        gratitude: text(reflection.gratitude),
        notes: text(reflection.notes)
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Something went wrong. Please try again.'
      );
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 10
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      transition={{
        duration: 0.4
      }}
      className="w-full max-w-md mx-auto px-6 pb-12">
      
      <div className="mb-8">
        <p className="text-modyra-muted font-medium mb-1">{formattedDate}</p>
        <h2 className="text-3xl font-semibold text-modyra-text tracking-tight">
          How did today go?
        </h2>
        <p className="text-modyra-text/70 mt-2 text-lg">
          Complete your daily check-in.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-modyra-card rounded-3xl p-6 shadow-soft border border-modyra-border/50">
          {catalog ?
          <ScaleInput
            label={catalog.mood.label}
            levels={catalog.mood.levels}
            value={mood}
            onChange={setMood} /> :
          <p className="text-modyra-muted text-center">Cargando...</p>
          }
        </div>

        {catalogError &&
        <p role="alert" className="text-sm text-red-500 text-center">
            {catalogError}
          </p>
        }

        {catalog?.categories.map((category) =>
        <CategorySection
          key={category.key}
          category={category}
          scales={scales}
          items={items}
          onScaleChange={handleScaleChange}
          onItemChange={handleItemChange} />
        )}

        <ReflectionFields values={reflection} onChange={handleReflectionChange} />

        {error &&
        <p role="alert" className="text-sm text-red-500 text-center">
            {error}
          </p>
        }

        {mood === null &&
        <p className="text-sm text-modyra-muted text-center">
            Elegí tu ánimo para poder enviar el check-in.
          </p>
        }

        <button
          type="submit"
          disabled={isSubmitting || mood === null || catalog === null}
          className="w-full bg-modyra-accent hover:bg-modyra-accentHover text-white rounded-2xl py-4 px-6 font-medium text-lg transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center">
          
          {isSubmitting ?
          <motion.div
            animate={{
              rotate: 360
            }}
            transition={{
              repeat: Infinity,
              duration: 1,
              ease: 'linear'
            }}
            className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full" /> :


          'Submit daily check-in'
          }
        </button>

        <InsightsPreviewCard />
      </form>
    </motion.div>);

}