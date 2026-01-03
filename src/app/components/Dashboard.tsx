import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import {
  FileCheck,
  FileText,
  Bot,
  Globe,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle,
  Target,
  Sparkles,
  ClipboardList,
} from "lucide-react";

interface DashboardProps {
  onNavigate: (view: string) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const quickActions = [
    {
      title: "Check Eligibility",
      description: "Get AI-powered analysis of your visa eligibility",
      icon: FileCheck,
      color: "from-blue-500 to-blue-600",
      action: "checker",
    },
    {
      title: "Edit Documents",
      description: "Enhance your personal statement with AI",
      icon: FileText,
      color: "from-purple-500 to-purple-600",
      action: "editor",
    },
    {
      title: "AI Assistant",
      description: "Get instant answers to your visa questions",
      icon: Bot,
      color: "from-pink-500 to-pink-600",
      action: "assistant",
    },
    {
      title: "Document Checklist",
      description: "Track your document preparation progress",
      icon: ClipboardList,
      color: "from-green-500 to-green-600",
      action: "checklist",
    },
  ];

  const applicationProgress = {
    overall: 65,
    steps: [
      { name: "Profile Information", completed: true },
      { name: "Document Preparation", completed: true },
      { name: "Financial Documents", completed: false },
      { name: "Visa Application", completed: false },
    ],
  };

  const topCountries = [
    { name: "United States", applications: "45%", flag: "🇺🇸" },
    { name: "Germany", applications: "22%", flag: "🇩🇪" },
    { name: "United Kingdom", applications: "18%", flag: "🇬🇧" },
    { name: "Canada", applications: "15%", flag: "🇨🇦" },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Welcome Banner */}
      <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
        <CardContent className="py-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h1 className="mb-2 text-white">Welcome to VisaAI Consultancy</h1>
              <p className="text-blue-100 max-w-2xl">
                Your AI-powered companion for student visa applications. We've helped over 50,000 
                students achieve their dreams of studying abroad. Let's get started on your journey!
              </p>
            </div>
            <Badge className="bg-white/20 text-white border-white/30">
              <Sparkles className="w-3 h-3 mr-1" />
              AI Powered
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickActions.map((action, index) => {
          const Icon = action.icon;
          return (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all cursor-pointer border-2 hover:border-blue-400"
              onClick={() => onNavigate(action.action)}
            >
              <CardContent className="pt-6">
                <div
                  className={`bg-gradient-to-r ${action.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="mb-2">{action.title}</h3>
                <p className="text-sm text-gray-600">{action.description}</p>
                <Button
                  variant="ghost"
                  className="mt-4 text-blue-600 hover:text-blue-700 p-0 h-auto"
                >
                  Get Started →
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Application Progress */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5" />
              Your Application Progress
            </CardTitle>
            <CardDescription>Track your visa application journey</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span>Overall Completion</span>
                <span className="text-2xl font-bold text-blue-600">
                  {applicationProgress.overall}%
                </span>
              </div>
              <Progress value={applicationProgress.overall} className="h-3" />
            </div>

            <div className="space-y-4">
              {applicationProgress.steps.map((step, index) => (
                <div key={index} className="flex items-center gap-3">
                  {step.completed ? (
                    <div className="bg-green-100 rounded-full p-1">
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                    </div>
                  ) : (
                    <div className="bg-gray-100 rounded-full p-1">
                      <Clock className="w-5 h-5 text-gray-400" />
                    </div>
                  )}
                  <div className="flex-1">
                    <span
                      className={step.completed ? "text-gray-900" : "text-gray-500"}
                    >
                      {step.name}
                    </span>
                  </div>
                  {step.completed ? (
                    <Badge className="bg-green-100 text-green-700">Complete</Badge>
                  ) : (
                    <Badge variant="outline">Pending</Badge>
                  )}
                </div>
              ))}
            </div>

            <Button
              onClick={() => onNavigate("checker")}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
            >
              Continue Application
            </Button>
          </CardContent>
        </Card>

        {/* Popular Destinations */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Popular Destinations
            </CardTitle>
            <CardDescription>Where students are applying</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {topCountries.map((country, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{country.flag}</span>
                    <span className="text-sm">{country.name}</span>
                  </div>
                  <span className="text-sm font-semibold">{country.applications}</span>
                </div>
                <Progress value={parseInt(country.applications)} className="h-2" />
              </div>
            ))}
            <Button
              variant="outline"
              className="w-full mt-4"
              onClick={() => onNavigate("guide")}
            >
              View All Countries
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Tips & Updates */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-l-4 border-l-blue-600">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <AlertCircle className="w-5 h-5 text-blue-600" />
              Important Reminders
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <div className="bg-blue-100 rounded-full p-0.5 mt-0.5">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                </div>
                <span>Start your visa application 3-4 months before intended travel</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="bg-blue-100 rounded-full p-0.5 mt-0.5">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                </div>
                <span>Ensure all documents are translated to English if needed</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="bg-blue-100 rounded-full p-0.5 mt-0.5">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                </div>
                <span>Keep digital and physical copies of all documents</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="bg-blue-100 rounded-full p-0.5 mt-0.5">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                </div>
                <span>Practice for your visa interview with our AI assistant</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-600">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Sparkles className="w-5 h-5 text-purple-600" />
              AI-Powered Features
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
                <span>Instant eligibility scoring with 98% accuracy</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
                <span>AI-enhanced document editing and suggestions</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
                <span>24/7 AI assistant for all your visa questions</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
                <span>Real-time updates on visa requirements and policies</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}