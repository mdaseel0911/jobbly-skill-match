import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Code, Plus, X } from "lucide-react";

interface SkillsStepProps {
  data: { skills: string[] };
  onChange: (updates: { skills: string[] }) => void;
}

const SkillsStep = ({ data, onChange }: SkillsStepProps) => {
  const [inputValue, setInputValue] = useState("");

  const suggestedSkills = [
    "JavaScript", "Python", "React", "Node.js", "SQL", "HTML/CSS",
    "Project Management", "Data Analysis", "Marketing", "Design",
    "Communication", "Leadership", "Problem Solving", "Teamwork"
  ];

  const addSkill = (skill: string) => {
    if (skill && !data.skills.includes(skill)) {
      onChange({ skills: [...data.skills, skill] });
      setInputValue("");
    }
  };

  const removeSkill = (skillToRemove: string) => {
    onChange({ skills: data.skills.filter(skill => skill !== skillToRemove) });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && inputValue.trim()) {
      addSkill(inputValue.trim());
    }
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="text-center">
        <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
          <Code className="w-6 h-6 text-secondary" />
        </div>
        <p className="text-muted-foreground">What skills do you have or want to develop?</p>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="skills">Add Skills</Label>
          <div className="flex gap-2">
            <Input
              id="skills"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type a skill and press Enter"
              className="flex-1"
            />
            <Button
              onClick={() => addSkill(inputValue.trim())}
              disabled={!inputValue.trim()}
              size="sm"
              variant="outline"
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Selected Skills */}
        {data.skills.length > 0 && (
          <div className="space-y-2">
            <Label>Your Skills</Label>
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill) => (
                <Badge
                  key={skill}
                  variant="secondary"
                  className="px-3 py-1 bg-secondary/10 text-secondary hover:bg-secondary/20 transition-colors"
                >
                  {skill}
                  <button
                    onClick={() => removeSkill(skill)}
                    className="ml-2 hover:text-destructive"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Suggested Skills */}
        <div className="space-y-2">
          <Label>Popular Skills</Label>
          <div className="flex flex-wrap gap-2">
            {suggestedSkills
              .filter(skill => !data.skills.includes(skill))
              .map((skill) => (
                <Badge
                  key={skill}
                  variant="outline"
                  className="cursor-pointer hover:bg-accent transition-colors"
                  onClick={() => addSkill(skill)}
                >
                  {skill}
                  <Plus className="w-3 h-3 ml-1" />
                </Badge>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillsStep;