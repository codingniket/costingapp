
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Home, 
  User, 
  FileText, 
  Printer,
  Package,
  Truck,
  Plus,
  Calculator,
  Menu,
  X,
  Sparkles,
  DollarSign
} from 'lucide-react';

interface NavigationSidebarProps {
  currentSection: string;
  onSectionChange: (section: string) => void;
  totalCost: number;
}

const navigationItems = [
  { id: 'hero', label: 'Home', icon: Home },
  { id: 'client', label: 'Client Info', icon: User },
  { id: 'paper', label: 'Paper Cost', icon: FileText },
  { id: 'printing', label: 'Print Cost', icon: Printer },
  { id: 'binding', label: 'Binding', icon: Package },
  { id: 'finishing', label: 'Finishing', icon: Sparkles },
  { id: 'transport', label: 'Transport', icon: Truck },
  { id: 'miscellaneous', label: 'Miscellaneous', icon: Plus },
  { id: 'profit', label: 'Profit Margin', icon: DollarSign },
  { id: 'summary', label: 'Summary', icon: Calculator },
];

const NavigationSidebar = ({ currentSection, onSectionChange, totalCost }: NavigationSidebarProps) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const currentIndex = navigationItems.findIndex(item => item.id === currentSection);
  const progress = ((currentIndex + 1) / navigationItems.length) * 100;

  const handleSectionClick = (sectionId: string) => {
    onSectionChange(sectionId);
    setIsMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <Button
        className="lg:hidden fixed top-4 left-4 z-50 bg-primary"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
      >
        {isMobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
      </Button>

      {/* Sidebar */}
      <div className={`fixed left-0 top-0 h-full w-64 bg-card border-r shadow-lg transform transition-transform duration-300 z-40 ${
        isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}>
        <div className="p-6 border-b">
          <h2 className="text-xl font-bold text-primary">PrintQuote Pro</h2>
          <p className="text-sm text-muted-foreground mt-1">Professional Quotations</p>
        </div>

        <div className="p-4">
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium">Progress</span>
              <span className="text-sm text-muted-foreground">{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="w-full" />
          </div>

          <nav className="space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentSection === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => handleSectionClick(item.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-left transition-colors ${
                    isActive 
                      ? 'bg-primary text-primary-foreground' 
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Total Cost Display */}
        {totalCost > 0 && (
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t bg-muted/50">
            <div className="text-center">
              <p className="text-sm font-medium text-muted-foreground">Total Estimate</p>
              <p className="text-2xl font-bold text-primary">₹{totalCost.toFixed(2)}</p>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
    </>
  );
};

export default NavigationSidebar;
