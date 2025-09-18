import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { 
  Code, 
  TrendingUp, 
  Heart, 
  Building2, 
  Palette, 
  Megaphone,
  Calculator,
  Users,
  Globe,
  Briefcase
} from "lucide-react";

interface SectorStepProps {
  data: { sectors: string[] };
  onChange: (updates: { sectors: string[] }) => void;
}

const SectorStep = ({ data, onChange }: SectorStepProps) => {
  const sectors = [
    { name: "Technology", icon: Code, color: "text-blue-600" },
    { name: "Finance", icon: TrendingUp, color: "text-green-600" },
    { name: "Healthcare", icon: Heart, color: "text-red-600" },
    { name: "Consulting", icon: Building2, color: "text-gray-600" },
    { name: "Design", icon: Palette, color: "text-purple-600" },
    { name: "Marketing", icon: Megaphone, color: "text-orange-600" },
    { name: "Accounting", icon: Calculator, color: "text-yellow-600" },
    { name: "Human Resources", icon: Users, color: "text-pink-600" },
    { name: "Non-Profit", icon: Globe, color: "text-teal-600" },
    { name: "Operations", icon: Briefcase, color: "text-indigo-600" },
  ];

  const toggleSector = (sectorName: string) => {
    const updatedSectors = data.sectors.includes(sectorName)
      ? data.sectors.filter(s => s !== sectorName)
      : [...data.sectors, sectorName];
    onChange({ sectors: updatedSectors });
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="text-center">
        <div className="w-12 h-12 bg-success/10 rounded-xl flex items-center justify-center mx-auto mb-4">
          <Building2 className="w-6 h-6 text-success" />
        </div>
        <p className="text-muted-foreground">Which sectors interest you most?</p>
        <p className="text-sm text-muted-foreground mt-2">Select multiple options</p>
      </div>

      <div className="space-y-3">
        <Label>Industry Sectors</Label>
        <div className="grid grid-cols-2 gap-3">
          {sectors.map((sector) => {
            const isSelected = data.sectors.includes(sector.name);
            const IconComponent = sector.icon;
            
            return (
              <div
                key={sector.name}
                onClick={() => toggleSector(sector.name)}
                className={`
                  p-4 rounded-xl border cursor-pointer transition-all duration-200 hover:shadow-md
                  ${isSelected 
                    ? 'border-primary bg-primary/5 shadow-sm' 
                    : 'border-border hover:border-primary/30'
                  }
                `}
              >
                <div className="flex flex-col items-center space-y-2 text-center">
                  <IconComponent className={`w-6 h-6 ${isSelected ? 'text-primary' : sector.color}`} />
                  <span className={`text-sm font-medium ${isSelected ? 'text-primary' : 'text-foreground'}`}>
                    {sector.name}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {data.sectors.length > 0 && (
        <div className="space-y-2">
          <Label>Selected Sectors ({data.sectors.length})</Label>
          <div className="flex flex-wrap gap-2">
            {data.sectors.map((sector) => (
              <Badge
                key={sector}
                className="bg-primary/10 text-primary hover:bg-primary/20"
              >
                {sector}
              </Badge>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SectorStep;