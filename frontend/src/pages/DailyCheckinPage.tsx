import { useState } from "react"; 
import { Header } from "../components/Header";
import { CheckinForm } from "../components/CheckinForm";
import { SuccessView } from "../components/SuccessView";

type CheckinFormData = { 
  items: Record<string, boolean>; 
  notes: string; 
};

export function DailyCheckinPage() { 
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false); 
  const [submitTime, setSubmitTime] = useState<Date | null>(null); 

  const handleSubmit = (_data: CheckinFormData) => { 
    setSubmitTime(new Date());
    setIsSubmitted(true); 
  };

  const handleReset = () => { 
    setIsSubmitted(false); 
    setSubmitTime(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-modyra-bg font-sans selection:bg-modyra-accent/20"> 
      <Header /> 

      <main className="flex-1 flex flex-col pt-4"> 
        {!isSubmitted ? ( 
          <CheckinForm onSubmit={handleSubmit} /> 
        ) : (
          <SuccessView
            onReset={handleReset} 
            submitTime={submitTime || new Date()} 
          />
        )}
      </main>
    </div>
  );
}