import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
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
  const { user, loading, signOut } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  // Redirect to auth if not authenticated
  useEffect(() => {
    if (!loading && !user) {
      navigate('/auth');
    }
  }, [user, loading, navigate]);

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

  const handleSignOut = async () => {
    await signOut();
    toast({
      title: "Signed out",
      description: "You've been signed out successfully.",
    });
  };

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen jobbly-gradient-bg flex items-center justify-center">
        <div className="text-white text-lg">Loading...</div>
      </div>
    );
  }

  // Don't render anything if not authenticated (redirect will happen)
  if (!user) {
    return null;
  }

  switch (currentState) {
    case "welcome":
      return (
        <div>
          <div className="absolute top-4 right-4 z-10">
            <Button 
              variant="outline" 
              onClick={handleSignOut}
              className="bg-white/10 text-white border-white/20 hover:bg-white/20"
            >
              Sign Out
            </Button>
          </div>
          <WelcomeScreen onGetStarted={handleGetStarted} />
        </div>
      );
    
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
