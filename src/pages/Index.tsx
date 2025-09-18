import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import WelcomeScreen from "@/components/WelcomeScreen";
import FormWizard from "@/components/FormWizard";
import ResultsDisplay from "@/components/ResultsDisplay";
import { generateRecommendations } from "@/utils/mockRecommendations";

type AppState = "welcome" | "form" | "results";

interface FormData {
  education: string;
  skills: string[];
  sectors: string[];
  location: string;
  useGeolocation: boolean;
}

const Index = () => {
  const [currentState, setCurrentState] = useState<AppState>("welcome");
  const [formData, setFormData] = useState<FormData | null>(null);
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const { toast } = useToast();

  const handleGetStarted = () => {
    setCurrentState("form");
  };

  const handleFormComplete = (data: FormData) => {
    setFormData(data);
    const recs = generateRecommendations(data);
    setRecommendations(recs);
    setCurrentState("results");
    
    toast({
      title: "Matches Found!",
      description: `We found ${recs.length} great internships for you.`,
    });
  };

  const handleBackToForm = () => {
    setCurrentState("form");
  };

  const handleBackToWelcome = () => {
    setCurrentState("welcome");
    setFormData(null);
    setRecommendations([]);
  };

  const handleApply = (internshipId: string) => {
    toast({
      title: "Application Started",
      description: "You'll be redirected to the application portal.",
    });
    // In a real app, this would navigate to the application or external site
  };

  switch (currentState) {
    case "welcome":
      return <WelcomeScreen onGetStarted={handleGetStarted} />;
    
    case "form":
      return (
        <FormWizard 
          onComplete={handleFormComplete} 
          onBack={handleBackToWelcome}
        />
      );
    
    case "results":
      return (
        <ResultsDisplay 
          recommendations={recommendations}
          onBack={handleBackToForm}
          onApply={handleApply}
        />
      );
      
    default:
      return <WelcomeScreen onGetStarted={handleGetStarted} />;
  }
};

export default Index;
