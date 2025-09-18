import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { GraduationCap } from "lucide-react";

interface EducationStepProps {
  data: { education: string };
  onChange: (updates: { education: string }) => void;
}

const EducationStep = ({ data, onChange }: EducationStepProps) => {
  const educationLevels = [
    "High School",
    "Diploma",
    "Bachelor's Degree",
    "Master's Degree",
    "PhD",
    "Other"
  ];

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="text-center">
        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
          <GraduationCap className="w-6 h-6 text-primary" />
        </div>
        <p className="text-muted-foreground">What's your current education level?</p>
      </div>

      <div className="space-y-3">
        <Label htmlFor="education">Education Level</Label>
        <Select value={data.education} onValueChange={(value) => onChange({ education: value })}>
          <SelectTrigger className="h-12">
            <SelectValue placeholder="Select your education level" />
          </SelectTrigger>
          <SelectContent className="bg-card border border-border">
            {educationLevels.map((level) => (
              <SelectItem key={level} value={level}>
                {level}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};

export default EducationStep;