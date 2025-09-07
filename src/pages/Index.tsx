import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MapPin, Users, Shield, Zap, AlertCircle, CheckCircle, Clock, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  const stats = [
    { label: "Issues Reported", value: "2,847", icon: AlertCircle, color: "text-orange-600" },
    { label: "Issues Resolved", value: "2,156", icon: CheckCircle, color: "text-green-600" },
    { label: "Active Users", value: "15,432", icon: Users, color: "text-blue-600" },
    { label: "Avg Resolution Time", value: "3.2 days", icon: Clock, color: "text-purple-600" },
  ];

  const features = [
    {
      icon: MapPin,
      title: "Location-Based Reporting",
      description: "Report issues with precise GPS location and photo evidence for quick identification and resolution."
    },
    {
      icon: Users,
      title: "Crowdsourced Validation",
      description: "Citizens can confirm and upvote issues, ensuring authentic problems get priority attention."
    },
    {
      icon: Shield,
      title: "Transparent Tracking",
      description: "Track your reported issues from submission to resolution with real-time status updates."
    },
    {
      icon: Zap,
      title: "Smart Prioritization",
      description: "AI-powered categorization and priority assignment based on issue severity and public impact."
    }
  ];

  const recentIssues = [
    { id: "ISS202500101", title: "Pothole on Main Street", category: "Road", status: "In Progress", confirmations: 12 },
    { id: "ISS202500102", title: "Broken streetlight", category: "Electricity", status: "Assigned", confirmations: 8 },
    { id: "ISS202500103", title: "Water leakage", category: "Water", status: "New", confirmations: 5 },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Report. Validate. <span className="text-primary">Resolve.</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Join thousands of citizens making their communities better through transparent civic issue reporting and collaborative resolution.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/report">
              <Button size="lg" className="text-lg px-8">
                Report an Issue
              </Button>
            </Link>
            <Link to="/issues">
              <Button variant="outline" size="lg" className="text-lg px-8">
                Browse Issues
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <stat.icon className={`h-8 w-8 mx-auto mb-4 ${stat.color}`} />
                  <div className="text-3xl font-bold mb-2">{stat.value}</div>
                  <p className="text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How CivicLens Works</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A transparent and efficient platform connecting citizens with local authorities for faster issue resolution.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-none shadow-lg">
                <CardHeader className="text-center">
                  <feature.icon className="h-12 w-12 mx-auto text-primary mb-4" />
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Issues Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">Recent Issues</h2>
            <Link to="/issues">
              <Button variant="outline">
                View All
                <TrendingUp className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentIssues.map((issue) => (
              <Card key={issue.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-lg">{issue.title}</CardTitle>
                    <Badge variant={issue.status === "Resolved" ? "default" : "secondary"}>
                      {issue.status}
                    </Badge>
                  </div>
                  <CardDescription>ID: {issue.id}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between items-center">
                    <Badge variant="outline">{issue.category}</Badge>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Users className="h-4 w-4 mr-1" />
                      {issue.confirmations} confirmations
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Make a Difference?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join our community of engaged citizens working together to improve their neighborhoods and cities.
          </p>
          <Link to="/auth">
            <Button size="lg" className="text-lg px-8">
              Get Started Today
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
