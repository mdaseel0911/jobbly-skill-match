import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ArrowRight } from "lucide-react";
import EducationStep from "./steps/EducationStep";
import SkillsStep from "./steps/SkillsStep";
import SectorStep from "./steps/SectorStep";
import LocationStep from "./steps/LocationStep";

interface FormData {
  education: string;
  skills: string[];
  sectors: string[];
  location: string;
  useGeolocation: boolean;
}

interface FormWizardProps {
  onComplete: (data: FormData) => void;
  onBack: () => void;
}

const FormWizard = ({ onComplete, onBack }: FormWizardProps) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<FormData>({
    education: "",
    skills: [],
    sectors: [],
    location: "",
    useGeolocation: false,
  });

  const steps = [
    { title: "Education", component: EducationStep },
    { title: "Skills", component: SkillsStep },
    { title: "Sector Interests", component: SectorStep },
    { title: "Location", component: LocationStep },
  ];

  const progress = ((currentStep + 1) / steps.length) * 100;

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete(formData);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    } else {
      onBack();
    }
  };

  const updateFormData = (updates: Partial<FormData>) => {
    setFormData(prev => ({ ...prev, ...updates }));
  };

  const CurrentStepComponent = steps[currentStep].component;

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent/20 to-muted/30 flex items-center justify-center p-4">
      <div className="max-w-lg w-full space-y-6">
        {/* Progress Header */}
        <div className="text-center space-y-4 animate-fade-in-up">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Tell us about yourself</h2>
            <p className="text-muted-foreground">Step {currentStep + 1} of {steps.length}</p>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Form Card */}
        <Card className="jobbly-card animate-scale-in">
          <CardHeader>
            <CardTitle className="text-xl text-center">
              {steps[currentStep].title}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <CurrentStepComponent 
              data={formData} 
              onChange={updateFormData}
            />
            
            {/* Navigation */}
            <div className="flex justify-between pt-4 border-t">
              <Button 
                variant="outline" 
                onClick={handlePrevious}
                className="flex items-center space-x-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </Button>
              
              <Button 
                onClick={handleNext}
                className="flex items-center space-x-2 bg-primary hover:bg-primary-glow"
              >
                <span>{currentStep === steps.length - 1 ? "Find Internships" : "Next"}</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default FormWizard;