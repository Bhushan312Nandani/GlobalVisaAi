import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  TrendingUp,
  FileText,
  GraduationCap,
  DollarSign,
  Shield,
  Award,
  ArrowLeft,
} from "lucide-react";
import {
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from "recharts";

interface EligibilityResultsProps {
  data: any;
  onBack: () => void;
  onEditDocuments: () => void;
}

export function EligibilityResults({ data, onBack, onEditDocuments }: EligibilityResultsProps) {
  const score = data.eligibilityScore;
  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreBadge = (score: number) => {
    if (score >= 80) return { label: "Excellent", variant: "default" as const, bg: "bg-green-100 text-green-700" };
    if (score >= 60) return { label: "Good", variant: "secondary" as const, bg: "bg-yellow-100 text-yellow-700" };
    return { label: "Needs Improvement", variant: "destructive" as const, bg: "bg-red-100 text-red-700" };
  };

  const radialData = [
    {
      name: "Eligibility",
      value: score,
      fill: score >= 80 ? "#10b981" : score >= 60 ? "#f59e0b" : "#ef4444",
    },
  ];

  // Component scores
  const componentScores = [
    { name: "Academic", score: parseFloat(data.gpa) * 25, icon: GraduationCap, color: "#3b82f6" },
    { name: "English", score: (parseInt(data.englishScore) / 120) * 100, icon: FileText, color: "#8b5cf6" },
    { name: "Financial", score: data.financialStatus === "excellent" ? 100 : data.financialStatus === "good" ? 75 : 50, icon: DollarSign, color: "#10b981" },
    { name: "Background", score: data.criminalRecord === "none" ? 100 : data.criminalRecord === "minor" ? 50 : 20, icon: Shield, color: "#f59e0b" },
  ];

  const barChartData = componentScores.map(item => ({
    name: item.name,
    score: item.score,
  }));

  const recommendations = [
    {
      title: "Personal Statement",
      description: "Enhance your personal statement with AI-powered suggestions",
      action: "Edit Now",
      icon: FileText,
      variant: "default" as const,
    },
    {
      title: "English Proficiency",
      description: data.englishScore < 80 ? "Consider retaking your English proficiency test" : "Your English score is strong",
      icon: Award,
      variant: data.englishScore < 80 ? "destructive" as const : "default" as const,
    },
    {
      title: "Financial Documentation",
      description: "Prepare comprehensive financial documents showing proof of funds",
      icon: DollarSign,
      variant: "secondary" as const,
    },
  ];

  const countrySpecificTips = {
    usa: [
      "Prepare for F-1 visa interview",
      "Show strong ties to home country",
      "Demonstrate sufficient funds for tuition and living expenses",
      "Obtain I-20 form from your university",
    ],
    germany: [
      "Open a blocked account with minimum €11,208",
      "Get health insurance coverage",
      "Prepare German language proficiency (if applicable)",
      "Obtain admission letter from German university",
    ],
    uk: [
      "Obtain CAS (Confirmation of Acceptance for Studies)",
      "Meet financial requirements (£1,334/month for London)",
      "Pass tuberculosis test if required",
      "Provide English language proficiency proof",
    ],
  };

  const tips = countrySpecificTips[data.country as keyof typeof countrySpecificTips] || [
    "Prepare all required documents",
    "Show proof of financial capability",
    "Demonstrate academic qualifications",
    "Maintain clear criminal record",
  ];

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <Button variant="ghost" onClick={onBack} className="mb-4">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Assessment
      </Button>

      {/* Main Score Card */}
      <Card className="border-2 bg-gradient-to-br from-blue-50 to-purple-50">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl">Your Eligibility Score</CardTitle>
          <CardDescription>Based on AI analysis of your profile</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center">
          <div className="w-full max-w-xs h-64 mb-4">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart
                cx="50%"
                cy="50%"
                innerRadius="60%"
                outerRadius="90%"
                barSize={20}
                data={radialData}
                startAngle={180}
                endAngle={0}
              >
                <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
                <RadialBar
                  background
                  dataKey="value"
                  cornerRadius={10}
                  fill={radialData[0].fill}
                />
                <text
                  x="50%"
                  y="45%"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className={`text-5xl ${getScoreColor(score)}`}
                >
                  {score}%
                </text>
                <text x="50%" y="60%" textAnchor="middle" className="text-gray-500">
                  Eligibility
                </text>
              </RadialBarChart>
            </ResponsiveContainer>
          </div>
          <Badge className={getScoreBadge(score).bg + " text-lg px-4 py-2"}>
            {getScoreBadge(score).label}
          </Badge>
        </CardContent>
      </Card>

      {/* Component Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Score Breakdown</CardTitle>
          <CardDescription>Detailed analysis of each component</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {componentScores.map((component, index) => {
              const Icon = component.icon;
              return (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Icon className="w-5 h-5" style={{ color: component.color }} />
                      <span>{component.name}</span>
                    </div>
                    <span className="text-sm">{Math.round(component.score)}%</span>
                  </div>
                  <Progress value={component.score} className="h-2" />
                </div>
              );
            })}
          </div>

          <div className="mt-8">
            <h4 className="mb-4">Visual Comparison</h4>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={barChartData}>
                <XAxis dataKey="name" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Bar dataKey="score" radius={[8, 8, 0, 0]}>
                  {barChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={componentScores[index].color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle>AI-Powered Recommendations</CardTitle>
          <CardDescription>Steps to improve your visa application</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {recommendations.map((rec, index) => {
            const Icon = rec.icon;
            return (
              <div
                key={index}
                className="flex items-start gap-4 p-4 border rounded-lg hover:border-blue-400 transition-all"
              >
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Icon className="w-6 h-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h4 className="mb-1">{rec.title}</h4>
                  <p className="text-sm text-gray-600 mb-2">{rec.description}</p>
                  {index === 0 && (
                    <Button size="sm" onClick={onEditDocuments}>
                      {rec.action}
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Country-Specific Requirements */}
      <Card>
        <CardHeader>
          <CardTitle>
            {data.country === "usa"
              ? "USA"
              : data.country === "germany"
              ? "Germany"
              : data.country === "uk"
              ? "UK"
              : "Country"}{" "}
            Visa Requirements
          </CardTitle>
          <CardDescription>Key requirements for your selected destination</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {tips.map((tip, index) => (
              <li key={index} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Button
          onClick={onEditDocuments}
          className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
        >
          <FileText className="w-4 h-4 mr-2" />
          Edit Documents with AI
        </Button>
        <Button variant="outline" className="flex-1">
          <TrendingUp className="w-4 h-4 mr-2" />
          Download Detailed Report
        </Button>
      </div>
    </div>
  );
}
