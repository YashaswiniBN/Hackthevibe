import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Code, Database, Globe } from "lucide-react";

export default function WelcomeSection() {
  const features = [
    { icon: Code, title: "React + TypeScript", description: "Modern frontend with type safety" },
    { icon: Database, title: "Express Backend", description: "RESTful API with Node.js" },
    { icon: Globe, title: "Full-Stack Ready", description: "Connected frontend and backend" }
  ];

  const handleGetStarted = () => {
    console.log('Get Started clicked - ready to build features!');
  };

  const handleViewDocs = () => {
    console.log('View Documentation clicked');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <Badge className="mb-4" data-testid="badge-status">
          <CheckCircle className="w-3 h-3 mr-1" />
          Initialized Successfully
        </Badge>
        <h1 className="text-4xl font-bold text-foreground mb-4" data-testid="text-welcome-title">
          Welcome to Your Full-Stack Application
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-welcome-description">
          Your Node.js + React application with TypeScript is ready to go. 
          Start building amazing features with a modern, scalable stack.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {features.map((feature, index) => (
          <Card key={index} className="hover-elevate" data-testid={`card-feature-${index}`}>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <feature.icon className="w-5 h-5 text-primary" />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription>{feature.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <Button 
          size="lg" 
          onClick={handleGetStarted}
          data-testid="button-get-started"
          className="w-full sm:w-auto"
        >
          Get Started Building
        </Button>
        <Button 
          variant="outline" 
          size="lg" 
          onClick={handleViewDocs}
          data-testid="button-view-docs"
          className="w-full sm:w-auto"
        >
          View Documentation
        </Button>
      </div>
    </div>
  );
}