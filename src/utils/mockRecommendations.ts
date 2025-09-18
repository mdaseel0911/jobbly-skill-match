interface FormData {
  education: string;
  skills: string[];
  sectors: string[];
  location: string;
  useGeolocation: boolean;
}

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

// Mock internship data
const mockInternships: Omit<Internship, 'matchScore'>[] = [
  {
    id: "1",
    title: "Software Development Intern",
    company: "TechCorp India",
    sector: "Technology",
    location: "Bangalore, Karnataka",
    description: "Work on cutting-edge web applications using React and Node.js. Gain hands-on experience in full-stack development while working with senior developers.",
    duration: "3 months",
    rating: 4.8,
    skills: ["JavaScript", "React", "Node.js", "SQL"]
  },
  {
    id: "2", 
    title: "Digital Marketing Intern",
    company: "AdVantage Solutions",
    sector: "Marketing",
    location: "Mumbai, Maharashtra",
    description: "Learn digital marketing strategies, social media management, and campaign optimization. Work with real clients and see immediate impact.",
    duration: "6 months",
    rating: 4.6,
    skills: ["Marketing", "Social Media", "Analytics", "Communication"]
  },
  {
    id: "3",
    title: "Financial Analyst Intern",
    company: "InvestPro",
    sector: "Finance",
    location: "Delhi, NCR",
    description: "Analyze financial data, create reports, and assist with investment research. Perfect for students interested in finance and analytics.",
    duration: "4 months",
    rating: 4.7,
    skills: ["Data Analysis", "Excel", "Financial Modeling", "Research"]
  },
  {
    id: "4",
    title: "UX Design Intern", 
    company: "DesignLab",
    sector: "Design",
    location: "Pune, Maharashtra",
    description: "Create user-centered designs for mobile and web applications. Work with design thinking methodologies and modern design tools.",
    duration: "3 months",
    rating: 4.9,
    skills: ["Design", "Figma", "User Research", "Prototyping"]
  },
  {
    id: "5",
    title: "Data Science Intern",
    company: "DataMinds",
    sector: "Technology",
    location: "Hyderabad, Telangana", 
    description: "Apply machine learning algorithms to real-world problems. Work with large datasets and contribute to AI-powered solutions.",
    duration: "6 months",
    rating: 4.8,
    skills: ["Python", "Machine Learning", "Data Analysis", "Statistics"]
  },
  {
    id: "6",
    title: "Content Writing Intern",
    company: "MediaMax",
    sector: "Marketing",
    location: "Remote/Work from Home",
    description: "Create engaging content for blogs, social media, and marketing campaigns. Develop your writing skills while working with diverse clients.",
    duration: "3 months", 
    rating: 4.5,
    skills: ["Writing", "Content Strategy", "SEO", "Communication"]
  },
  {
    id: "7",
    title: "Business Analyst Intern",
    company: "ConsultCorp",
    sector: "Consulting",
    location: "Chennai, Tamil Nadu",
    description: "Analyze business processes, identify improvement opportunities, and present solutions to senior management.",
    duration: "4 months",
    rating: 4.7,
    skills: ["Analysis", "Problem Solving", "Presentation", "Business Strategy"]
  },
  {
    id: "8",
    title: "HR Operations Intern",
    company: "PeopleFirst",
    sector: "Human Resources", 
    location: "Mumbai, Maharashtra",
    description: "Support recruitment, employee onboarding, and HR operations. Learn about talent management and organizational development.",
    duration: "5 months",
    rating: 4.4,
    skills: ["Communication", "Organization", "Recruiting", "Interpersonal Skills"]
  }
];

// Simple recommendation algorithm
export const generateRecommendations = (formData: FormData): Internship[] => {
  const recommendations = mockInternships.map(internship => {
    let score = 0;
    
    // Skill matching (40% weight)
    const skillMatches = internship.skills.filter(skill => 
      formData.skills.some(userSkill => 
        userSkill.toLowerCase().includes(skill.toLowerCase()) ||
        skill.toLowerCase().includes(userSkill.toLowerCase())
      )
    ).length;
    
    const skillScore = (skillMatches / internship.skills.length) * 40;
    score += skillScore;
    
    // Sector matching (35% weight)
    const sectorMatch = formData.sectors.includes(internship.sector) ? 35 : 0;
    score += sectorMatch;
    
    // Location matching (25% weight)
    const locationMatch = formData.useGeolocation || 
      formData.location === internship.location || 
      internship.location === "Remote/Work from Home" ? 25 : 0;
    score += locationMatch;
    
    return {
      ...internship,
      matchScore: Math.min(Math.round(score), 95) // Cap at 95% to seem realistic
    };
  });
  
  // Sort by match score and return top 5
  return recommendations
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 5)
    .filter(rec => rec.matchScore > 20); // Only show decent matches
};