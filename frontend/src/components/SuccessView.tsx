import { format } from 'date-fns';
import { CheckCircle2, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
interface SuccessViewProps {
  onReset?: () => void;
  submitTime: Date;
}
export function SuccessView({ onReset, submitTime }: SuccessViewProps) {
  const formattedTime = format(submitTime, 'h:mm a');
  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.95
      }}
      animate={{
        opacity: 1,
        scale: 1
      }}
      transition={{
        duration: 0.5,
        type: 'spring'
      }}
      className="w-full max-w-md mx-auto px-6 py-12 flex flex-col items-center text-center">
      
      <div className="w-20 h-20 bg-modyra-success rounded-full flex items-center justify-center mb-6 text-modyra-successText">
        <CheckCircle2 size={40} strokeWidth={2} />
      </div>

      <h2 className="text-3xl font-semibold text-modyra-text tracking-tight mb-3">
        Your check-in was saved
      </h2>

      <p className="text-modyra-muted font-medium mb-8">
        Submitted at {formattedTime}
      </p>

      <div className="bg-modyra-card rounded-3xl p-6 shadow-soft border border-modyra-border/50 w-full mb-8">
        <p className="text-modyra-text/80 leading-relaxed">
          Modyra will use your daily check-ins to help you understand patterns
          over time. Rest well!
        </p>
      </div>

      {onReset &&
      <button
        onClick={onReset}
        className="flex items-center gap-2 text-modyra-accent font-medium hover:text-modyra-accentHover transition-colors py-2 px-4 rounded-full hover:bg-modyra-accent/5">
        
        <ArrowLeft size={18} />
        Back to today
      </button>
      }
    </motion.div>);

}