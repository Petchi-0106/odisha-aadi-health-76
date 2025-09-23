import { Button } from "@/components/ui/button";
import { ArrowLeft, Home } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

interface NavigationButtonProps {
  to: string;
  children: React.ReactNode;
  variant?: "default" | "outline" | "ghost" | "health";
  className?: string;
  showIcon?: boolean;
}

export const NavigationButton = ({ 
  to, 
  children, 
  variant = "outline", 
  className = "", 
  showIcon = true 
}: NavigationButtonProps) => {
  const isHome = to === '/';
  
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      className={className}
    >
      <Link to={to}>
        <Button 
          variant={variant} 
          className="flex items-center space-x-2 hover:shadow-md transition-all duration-300"
        >
          {showIcon && (
            isHome ? 
              <Home className="w-4 h-4" /> : 
              <ArrowLeft className="w-4 h-4" />
          )}
          <span>{children}</span>
        </Button>
      </Link>
    </motion.div>
  );
};