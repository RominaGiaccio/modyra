import { Sparkles } from 'lucide-react';
interface InsightsPreviewCardProps {
  className?: string;
}
export function InsightsPreviewCard({
  className = ''
}: InsightsPreviewCardProps) {
  return (
    <div
      className={`bg-modyra-accent/5 rounded-3xl p-5 border border-modyra-accent/10 flex items-start gap-3 ${className}`}>
      
      <div className="w-9 h-9 shrink-0 rounded-full bg-modyra-accent/10 flex items-center justify-center text-modyra-accent">
        <Sparkles size={18} strokeWidth={2} />
      </div>
      <div>
        <p className="text-sm font-medium text-modyra-text mb-0.5">
          Patterns over time
        </p>
        <p className="text-sm text-modyra-text/70 leading-relaxed">
          Modyra will use your daily check-ins to help you understand patterns
          over time.
        </p>
      </div>
    </div>);

}