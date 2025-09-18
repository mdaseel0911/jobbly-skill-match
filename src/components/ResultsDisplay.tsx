import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Building2, Clock, Star, ArrowLeft, ExternalLink } from "lucide-react";

interface Internship {
  id: string;
  title: string;
  company: string;
  sector: string;
  location: string;
  description: string;
  duration: string;
  rating: number;
  skills: string[];
  matchScore: number;
}

interface ResultsDisplayProps {
  recommendations: Internship[];
  onBack: () => void;
  onApply: (internshipId: string) => void;
}

const ResultsDisplay = ({ recommendations, onBack, onApply }: ResultsDisplayProps) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-accent/20 to-muted/30">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b sticky top-0 z-10">
        <div className="max-w-4xl mx-auto p-4">
          <div className="flex items-center justify-between">
            <Button 
              variant="ghost" 
              onClick={onBack}
              className="flex items-center space-x-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </Button>
            <div className="text-center">
              <h1 className="text-xl font-bold text-foreground">Your Matches</h1>
              <p className="text-sm text-muted-foreground">{recommendations.length} internships found</p>
            </div>
            <div></div>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="max-w-4xl mx-auto p-4 space-y-6">
        <div className="text-center animate-fade-in-up">
          <h2 className="text-2xl font-bold text-foreground mb-2">Perfect Matches for You!</h2>
          <p className="text-muted-foreground">Based on your skills, interests, and location preferences</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {recommendations.map((internship, index) => (
            <Card 
              key={internship.id} 
              className="jobbly-card hover:scale-105 transition-all duration-300 animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-lg leading-tight">{internship.title}</CardTitle>
                    <p className="text-sm text-muted-foreground font-medium">{internship.company}</p>
                  </div>
                  <Badge 
                    className="bg-success/10 text-success border-success/20 text-xs"
                  >
                    {internship.matchScore}% match
                  </Badge>
                </div>

                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Building2 className="w-4 h-4" />
                    <span>{internship.sector}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span>{internship.rating}</span>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground line-clamp-3">
                  {internship.description}
                </p>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-4 h-4 text-primary" />
                      <span>{internship.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span>{internship.duration}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-medium text-muted-foreground">Required Skills:</p>
                    <div className="flex flex-wrap gap-1">
                      {internship.skills.slice(0, 3).map((skill) => (
                        <Badge 
                          key={skill} 
                          variant="outline" 
                          className="text-xs px-2 py-0 h-5"
                        >
                          {skill}
                        </Badge>
                      ))}
                      {internship.skills.length > 3 && (
                        <Badge variant="outline" className="text-xs px-2 py-0 h-5">
                          +{internship.skills.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>

                <Button 
                  onClick={() => onApply(internship.id)}
                  className="w-full bg-primary hover:bg-primary-glow transition-colors"
                >
                  <span>Apply Now</span>
                  <ExternalLink className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No results state */}
        {recommendations.length === 0 && (
          <div className="text-center py-12 animate-fade-in-up">
            <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Building2 className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">No matches found</h3>
            <p className="text-muted-foreground mb-4">Try broadening your search criteria</p>
            <Button variant="outline" onClick={onBack}>
              Modify Search
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResultsDisplay;