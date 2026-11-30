import React, { useState } from 'react';
import { format } from 'date-fns';
import { ChecklistItem } from './ChecklistItem';
import { InsightsPreviewCard } from './InsightsPreviewCard';
import { motion } from 'framer-motion';
interface CheckinFormProps {
  onSubmit: (data: {
    items: Record<string, boolean>;
    notes: string;
  }) => Promise<void>;
}
export function CheckinForm({ onSubmit }: CheckinFormProps) {
  const [items, setItems] = useState<Record<string, boolean>>({
    mood: false,
    energy: false,
    tiredness: false,
    habits: false,
    notes: false
  });
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const today = new Date();
  const formattedDate = format(today, 'EEEE, MMMM do');
  const handleItemChange = (id: string, checked: boolean) => {
    setItems((prev) => ({
      ...prev,
      [id]: checked
    }));
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    try {
      await onSubmit({ items, notes });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Something went wrong. Please try again.'
      );
      setIsSubmitting(false);
    }
  };
  const checklistConfig = [
  {
    id: 'mood',
    label: 'Mood'
  },
  {
    id: 'energy',
    label: 'Energy'
  },
  {
    id: 'tiredness',
    label: 'Tiredness'
  },
  {
    id: 'habits',
    label: 'Completed habits'
  },
  {
    id: 'notes',
    label: 'Daily notes'
  }];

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

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="bg-modyra-card rounded-3xl p-6 shadow-soft border border-modyra-border/50">
          <h3 className="text-lg font-medium text-modyra-text mb-4">
            Today's reflection
          </h3>

          <div className="space-y-3">
            {checklistConfig.map((item) =>
            <ChecklistItem
              key={item.id}
              id={item.id}
              label={item.label}
              checked={items[item.id]}
              onChange={handleItemChange} />

            )}
          </div>

          <div className="mt-6 pt-6 border-t border-modyra-border/50">
            <label
              htmlFor="notes"
              className="block text-sm font-medium text-modyra-text mb-2">
              
              Optional notes
            </label>
            <textarea
              id="notes"
              rows={3}
              className="w-full rounded-2xl border border-modyra-border bg-modyra-bg/50 px-4 py-3 text-modyra-text placeholder:text-modyra-muted focus:outline-none focus:ring-2 focus:ring-modyra-accent/20 focus:border-modyra-accent transition-all resize-none"
              placeholder="Anything else on your mind?"
              value={notes}
              onChange={(e) => setNotes(e.target.value)} />
            
          </div>
        </div>

        {error &&
        <p role="alert" className="text-sm text-red-500 text-center">
            {error}
          </p>
        }

        <button
          type="submit"
          disabled={isSubmitting}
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