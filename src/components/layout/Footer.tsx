import { MapPin, Phone, Mail, Github, Twitter } from "lucide-react";
import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="bg-muted/30 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <MapPin className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">CivicLens</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Empowering citizens to report and resolve civic issues through crowdsourced validation and transparent governance.
            </p>
            <div className="flex space-x-4">
              <Github className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
              <Twitter className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/report" className="text-muted-foreground hover:text-primary transition-colors">Report Issue</Link></li>
              <li><Link to="/issues" className="text-muted-foreground hover:text-primary transition-colors">Browse Issues</Link></li>
              <li><Link to="/dashboard" className="text-muted-foreground hover:text-primary transition-colors">Dashboard</Link></li>
              <li><Link to="/help" className="text-muted-foreground hover:text-primary transition-colors">Help Center</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Issue Categories</h3>
            <ul className="space-y-2 text-sm">
              <li><span className="text-muted-foreground">Road Infrastructure</span></li>
              <li><span className="text-muted-foreground">Waste Management</span></li>
              <li><span className="text-muted-foreground">Water Supply</span></li>
              <li><span className="text-muted-foreground">Electricity</span></li>
              <li><span className="text-muted-foreground">Others</span></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span className="text-muted-foreground">+91 1800-CIVIC-01</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span className="text-muted-foreground">support@civiclens.gov</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t text-center">
          <p className="text-sm text-muted-foreground">
            © 2024 CivicLens. Built for transparent and accountable governance.
          </p>
        </div>
      </div>
    </footer>
  );
};