import { Check } from 'lucide-react';
import { motion } from 'framer-motion';
interface ChecklistItemProps {
  id: string;
  label: string;
  checked: boolean;
  onChange: (id: string, checked: boolean) => void;
}
export function ChecklistItem({
  id,
  label,
  checked,
  onChange
}: ChecklistItemProps) {
  return (
    <label
      className={`
        flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition-all duration-200
        border ${checked ? 'border-modyra-accent bg-modyra-accent/5' : 'border-modyra-border bg-modyra-card hover:border-modyra-accent/30'}
      `}>
      
      <div className="relative flex items-center justify-center">
        <input
          type="checkbox"
          className="sr-only"
          checked={checked}
          onChange={(e) => onChange(id, e.target.checked)} />
        
        <div
          className={`
            w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors
            ${checked ? 'border-modyra-accent bg-modyra-accent' : 'border-modyra-border bg-transparent'}
          `}>
          
          <motion.div
            initial={false}
            animate={{
              scale: checked ? 1 : 0,
              opacity: checked ? 1 : 0
            }}
            transition={{
              type: 'spring',
              stiffness: 300,
              damping: 20
            }}>
            
            <Check size={14} className="text-white" strokeWidth={3} />
          </motion.div>
        </div>
      </div>
      <span
        className={`text-base font-medium transition-colors ${checked ? 'text-modyra-text' : 'text-modyra-text/80'}`}>
        
        {label}
      </span>
    </label>);

}