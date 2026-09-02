import { Cloud } from "lucide-react";

export function Header() { 
  return (
    <header className="flex items-center justify-between py-6 px-6 max-w-md mx-auto w-full">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-modyra-accent/10 flex items-center justify-center text-modyra-accent">
          <Cloud size={18} strokeWidth={2.5} />
        </div>

        <h1 className="text-xl font-semibold tracking-tight text-modyra-text">
          Modyra
        </h1>
      </div>

      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-modyra-border/40 text-xs font-medium text-modyra-muted">
        <div className="w-1.5 h-1.5 rounded-full bg-modyra-accent"></div>
        Synced
      </div>
    </header>
  );
}