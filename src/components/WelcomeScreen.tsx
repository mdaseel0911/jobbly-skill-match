import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Search, Target, MapPin, Star } from "lucide-react";

interface WelcomeScreenProps {
  onGetStarted: () => void;
}

const WelcomeScreen = ({ onGetStarted }: WelcomeScreenProps) => {
  return (
    <div className="min-h-screen jobbly-gradient-bg flex items-center justify-center p-4">
      <div className="max-w-md w-full space-y-8 animate-fade-in-up">
        {/* Logo and Title */}
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto animate-bounce-in">
            <Search className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Jobbly</h1>
            <p className="text-white/80 text-lg">Smart Internship Finder</p>
            <p className="text-white/60 text-sm mt-2">Find your perfect internship match</p>
          </div>
        </div>

        {/* Features Preview */}
        <div className="space-y-3">
          {[
            { icon: Target, text: "Smart matching based on your skills" },
            { icon: MapPin, text: "Location-based recommendations" },
            { icon: Star, text: "Top-rated internship opportunities" }
          ].map((feature, index) => (
            <Card key={index} className="jobbly-glass animate-slide-in-right" style={{ animationDelay: `${index * 0.1}s` }}>
              <CardContent className="flex items-center space-x-3 p-4">
                <feature.icon className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-foreground/80 text-sm">{feature.text}</span>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Button */}
        <Button 
          onClick={onGetStarted}
          size="lg"
          className="w-full bg-white text-primary hover:bg-white/90 font-semibold py-6 text-lg animate-bounce-in"
          style={{ animationDelay: "0.4s" }}
        >
          Find My Perfect Internship
        </Button>

        {/* Footer */}
        <p className="text-center text-white/60 text-xs">
          Powered by PM Internship Scheme
        </p>
      </div>
    </div>
  );
};

export default WelcomeScreen;