import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { MapPin, Navigation } from "lucide-react";

interface LocationStepProps {
  data: { location: string; useGeolocation: boolean };
  onChange: (updates: { location?: string; useGeolocation?: boolean }) => void;
}

const LocationStep = ({ data, onChange }: LocationStepProps) => {
  const locations = [
    "Mumbai, Maharashtra",
    "Delhi, NCR", 
    "Bangalore, Karnataka",
    "Hyderabad, Telangana",
    "Chennai, Tamil Nadu",
    "Pune, Maharashtra",
    "Kolkata, West Bengal",
    "Ahmedabad, Gujarat",
    "Jaipur, Rajasthan",
    "Lucknow, Uttar Pradesh",
    "Remote/Work from Home",
    "Open to relocate"
  ];

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="text-center">
        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
          <MapPin className="w-6 h-6 text-primary" />
        </div>
        <p className="text-muted-foreground">Where would you like to work?</p>
      </div>

      <div className="space-y-4">
        {/* Auto-location toggle */}
        <div className="flex items-center justify-between p-4 border border-border rounded-xl">
          <div className="flex items-center space-x-3">
            <Navigation className="w-5 h-5 text-primary" />
            <div>
              <p className="text-sm font-medium">Use my current location</p>
              <p className="text-xs text-muted-foreground">We'll find internships nearby</p>
            </div>
          </div>
          <Switch 
            checked={data.useGeolocation}
            onCheckedChange={(checked) => onChange({ useGeolocation: checked })}
          />
        </div>

        {/* Manual location selection */}
        {!data.useGeolocation && (
          <div className="space-y-3">
            <Label htmlFor="location">Preferred Location</Label>
            <Select value={data.location} onValueChange={(value) => onChange({ location: value })}>
              <SelectTrigger className="h-12">
                <SelectValue placeholder="Select your preferred location" />
              </SelectTrigger>
              <SelectContent className="bg-card border border-border">
                {locations.map((location) => (
                  <SelectItem key={location} value={location}>
                    {location}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {data.useGeolocation && (
          <div className="p-4 bg-accent/20 rounded-xl border border-accent">
            <div className="flex items-center space-x-2 text-sm">
              <Navigation className="w-4 h-4 text-primary animate-pulse" />
              <span className="text-muted-foreground">Location detection enabled</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LocationStep;