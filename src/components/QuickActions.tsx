import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, MessageCircle, MapPin, Heart, Calendar, FileText } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

interface QuickAction {
  icon: React.ReactNode;
  label: string;
  description: string;
  action: (() => void) | string;
  variant?: "default" | "emergency" | "health" | "outline";
  external?: boolean;
}

export const QuickActions = () => {
  const quickActions: QuickAction[] = [
    {
      icon: <Phone className="w-5 h-5" />,
      label: "Emergency 108",
      description: "Call for medical emergency",
      action: () => { window.open('tel:108', '_self'); },
      variant: "emergency"
    },
    {
      icon: <MessageCircle className="w-5 h-5" />,
      label: "AI Health Chat",
      description: "Ask health questions",
      action: () => { document.getElementById('ai-chatbot')?.scrollIntoView({ behavior: 'smooth' }); },
      variant: "health"
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      label: "Find Hospitals",
      description: "Locate nearby hospitals",
      action: () => { document.getElementById('hospital-finder')?.scrollIntoView({ behavior: 'smooth' }); },
      variant: "outline"
    },
    {
      icon: <Heart className="w-5 h-5" />,
      label: "Health Check",
      description: "Monitor your health",
      action: () => { document.getElementById('medical-history')?.scrollIntoView({ behavior: 'smooth' }); },
      variant: "outline"
    },
    {
      icon: <Calendar className="w-5 h-5" />,
      label: "Appointments",
      description: "Schedule appointments",
      action: () => { document.getElementById('appointment-scheduler')?.scrollIntoView({ behavior: 'smooth' }); },
      variant: "outline"
    },
    {
      icon: <FileText className="w-5 h-5" />,
      label: "Disease Info",
      description: "Learn about diseases",
      action: () => { document.getElementById('disease-info')?.scrollIntoView({ behavior: 'smooth' }); },
      variant: "outline"
    }
  ];

  const handleAction = (action: (() => void) | string) => {
    if (typeof action === 'function') {
      action();
    }
  };

  return (
    <section className="py-16 bg-gradient-to-br from-background to-muted/20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-health-primary to-health-secondary bg-clip-text text-transparent">
            Quick Health Actions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get instant access to essential health services and information
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-6xl mx-auto">
          {quickActions.map((action, index) => {
            const ActionComponent = (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Card className="hover:shadow-lg transition-all duration-300 border-health-primary/20 hover:border-health-primary/50 cursor-pointer group">
                  <CardContent className="p-4 text-center">
                    <div className={`w-12 h-12 mx-auto mb-3 rounded-full flex items-center justify-center transition-all group-hover:scale-110 ${
                      action.variant === 'emergency' ? 'bg-health-emergency/10 text-health-emergency' :
                      action.variant === 'health' ? 'bg-health-primary/10 text-health-primary' :
                      'bg-health-secondary/10 text-health-secondary'
                    }`}>
                      {action.icon}
                    </div>
                    <h3 className="font-semibold text-sm mb-1 group-hover:text-health-primary transition-colors">
                      {action.label}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {action.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );

            if (typeof action.action === 'string') {
              return (
                <Link key={index} to={action.action}>
                  {ActionComponent}
                </Link>
              );
            }

            return (
              <div key={index} onClick={() => handleAction(action.action)}>
                {ActionComponent}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};