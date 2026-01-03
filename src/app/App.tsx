import { useState } from "react";
import { LandingPage } from "./components/LandingPage";
import { Dashboard } from "./components/Dashboard";
import { EligibilityChecker } from "./components/EligibilityChecker";
import { EligibilityResults } from "./components/EligibilityResults";
import { DocumentEditor } from "./components/DocumentEditor";
import { AIAssistant } from "./components/AIAssistant";
import { CountryGuide } from "./components/CountryGuide";
import { RequirementsChecklist } from "./components/RequirementsChecklist";
import { Button } from "./components/ui/button";
import {
  GraduationCap,
  FileCheck,
  FileText,
  Bot,
  Globe,
  Menu,
  X,
  LayoutDashboard,
  ClipboardList,
} from "lucide-react";

type View = "landing" | "dashboard" | "checker" | "results" | "editor" | "assistant" | "guide" | "checklist";

export default function App() {
  const [currentView, setCurrentView] = useState<View>("landing");
  const [eligibilityData, setEligibilityData] = useState<any>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleGetStarted = () => {
    setCurrentView("dashboard");
  };
  
  const handleNavigate = (view: string) => {
    setCurrentView(view as View);
  };

  const handleViewResults = (data: any) => {
    setEligibilityData(data);
    setCurrentView("results");
  };

  const handleEditDocuments = () => {
    setCurrentView("editor");
  };

  const handleBackToChecker = () => {
    setCurrentView("checker");
  };

  const navigationItems = [
    { id: "dashboard" as View, label: "Dashboard", icon: LayoutDashboard, showOnDesktop: true },
    { id: "checker" as View, label: "Eligibility", icon: FileCheck, showOnDesktop: true },
    { id: "editor" as View, label: "Editor", icon: FileText, showOnDesktop: true },
    { id: "assistant" as View, label: "AI Assistant", icon: Bot, showOnDesktop: true },
    { id: "guide" as View, label: "Guides", icon: Globe, showOnDesktop: false },
    { id: "checklist" as View, label: "Checklist", icon: ClipboardList, showOnDesktop: false },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      {currentView !== "landing" && (
        <header className="bg-white border-b sticky top-0 z-50 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              {/* Logo */}
              <button
                onClick={() => setCurrentView("dashboard")}
                className="flex items-center gap-2 hover:opacity-80 transition-opacity"
              >
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <span className="hidden sm:block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  VisaAI Consultancy
                </span>
              </button>

              {/* Desktop Navigation */}
              <nav className="hidden md:flex items-center gap-2">
                {navigationItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Button
                      key={item.id}
                      variant={currentView === item.id ? "default" : "ghost"}
                      onClick={() => setCurrentView(item.id)}
                      className={
                        currentView === item.id
                          ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                          : ""
                      }
                    >
                      <Icon className="w-4 h-4 mr-2" />
                      {item.label}
                    </Button>
                  );
                })}
              </nav>

              {/* Mobile Menu Button */}
              <button
                className="md:hidden p-2"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>

            {/* Mobile Navigation */}
            {mobileMenuOpen && (
              <div className="md:hidden py-4 space-y-2 border-t">
                {navigationItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setCurrentView(item.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                        currentView === item.id
                          ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                          : "hover:bg-gray-100"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </header>
      )}

      {/* Main Content */}
      <main className="py-8 px-4 sm:px-6 lg:px-8">
        {currentView === "landing" && (
          <LandingPage onGetStarted={handleGetStarted} />
        )}
        {currentView === "dashboard" && (
          <Dashboard onNavigate={handleNavigate} />
        )}
        {currentView === "checker" && (
          <EligibilityChecker onViewResults={handleViewResults} />
        )}
        {currentView === "results" && eligibilityData && (
          <EligibilityResults
            data={eligibilityData}
            onBack={handleBackToChecker}
            onEditDocuments={handleEditDocuments}
          />
        )}
        {currentView === "editor" && <DocumentEditor />}
        {currentView === "assistant" && <AIAssistant />}
        {currentView === "guide" && <CountryGuide />}
        {currentView === "checklist" && <RequirementsChecklist />}
      </main>

      {/* Footer */}
      {currentView !== "landing" && (
        <footer className="bg-white border-t mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
                    <GraduationCap className="w-5 h-5 text-white" />
                  </div>
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    VisaAI Consultancy
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  AI-powered platform helping students achieve their dreams of studying abroad.
                </p>
              </div>
              <div>
                <h4 className="mb-4 text-sm">Quick Links</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>
                    <a href="#" className="hover:text-blue-600">
                      About Us
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-blue-600">
                      Success Stories
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-blue-600">
                      Contact Support
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-blue-600">
                      Privacy Policy
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="mb-4 text-sm">Contact</h4>
                <p className="text-sm text-gray-600">
                  Email: support@visaai.com
                  <br />
                  Phone: +1 (555) 123-4567
                  <br />
                  Available 24/7
                </p>
              </div>
            </div>
            <div className="border-t mt-8 pt-8 text-center text-sm text-gray-500">
              © 2026 VisaAI Consultancy. All rights reserved. | Powered by Advanced AI Technology
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}