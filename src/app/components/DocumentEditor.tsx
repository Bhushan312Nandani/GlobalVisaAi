import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Separator } from "./ui/separator";
import {
  Sparkles,
  FileText,
  CheckCircle2,
  AlertTriangle,
  Copy,
  Download,
  RefreshCw,
  Lightbulb,
} from "lucide-react";
import { Alert, AlertDescription } from "./ui/alert";
import { Progress } from "./ui/progress";

export function DocumentEditor() {
  const [personalStatement, setPersonalStatement] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResults, setAnalysisResults] = useState<any>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    
    // Simulate AI analysis
    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalysisResults({
        overallScore: 78,
        clarity: 85,
        structure: 75,
        relevance: 80,
        grammar: 90,
        wordCount: personalStatement.split(" ").length,
        readabilityScore: 72,
      });

      setSuggestions([
        "Consider adding more specific examples of your academic achievements",
        "Strengthen the connection between your goals and the chosen program",
        "The conclusion could be more impactful - emphasize your unique value",
        "Add quantifiable achievements (e.g., GPA, test scores, publications)",
        "Clarify your long-term career objectives and how this program fits in",
      ]);
    }, 2000);
  };

  const handleAISuggestion = (suggestion: string) => {
    // In a real app, this would use AI to improve the text
    setPersonalStatement(prev => prev + "\n\n[AI Suggestion Applied: " + suggestion + "]");
  };

  const sampleTemplate = `Dear Admissions Committee,

I am writing to express my strong interest in pursuing a Master's degree in [Your Field] at [University Name]. With a solid academic foundation in [Your Background], combined with [X years] of practical experience, I am confident that this program will be instrumental in achieving my career goals.

During my undergraduate studies at [University], I developed a deep passion for [specific area]. My academic performance, reflected in my GPA of [X.XX], demonstrates my commitment to excellence. I have also gained valuable hands-on experience through [internships/projects/research], where I [specific achievements].

What particularly attracts me to [University Name] is [specific program features, faculty, research opportunities]. I am especially interested in [specific area of study] and believe that working with Professor [Name] would provide invaluable mentorship for my research interests in [topic].

My long-term goal is to [career objective], and I believe that [University Name]'s [program name] is the ideal platform to develop the skills and knowledge necessary to achieve this. I am particularly excited about [specific courses/opportunities] that align perfectly with my aspirations.

I am confident that my academic background, practical experience, and dedication make me a strong candidate for this program. I look forward to contributing to the diverse academic community at [University Name] and to the meaningful research being conducted in [department].

Thank you for considering my application.

Sincerely,
[Your Name]`;

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <Card className="border-2">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-purple-600" />
                AI Document Editor
              </CardTitle>
              <CardDescription>
                Edit and enhance your personal statement, SOP, and other documents with AI assistance
              </CardDescription>
            </div>
            <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
              AI-Powered
            </Badge>
          </div>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Editor Section */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Personal Statement / SOP</CardTitle>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPersonalStatement(sampleTemplate)}
                  >
                    Load Template
                  </Button>
                  <Button variant="outline" size="sm">
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Textarea
                value={personalStatement}
                onChange={(e) => setPersonalStatement(e.target.value)}
                placeholder="Start writing your personal statement here, or load a template to get started..."
                className="min-h-[400px] font-mono text-sm"
              />
              <div className="flex items-center justify-between mt-4">
                <span className="text-sm text-gray-500">
                  {personalStatement.split(" ").filter(w => w).length} words
                </span>
                <Button
                  onClick={handleAnalyze}
                  disabled={!personalStatement || isAnalyzing}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
                >
                  {isAnalyzing ? (
                    <>
                      <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Analyze with AI
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Analysis Results */}
          {analysisResults && (
            <Card>
              <CardHeader>
                <CardTitle>AI Analysis Results</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Overall Score */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span>Overall Quality Score</span>
                    <span className="text-2xl font-bold text-purple-600">
                      {analysisResults.overallScore}%
                    </span>
                  </div>
                  <Progress value={analysisResults.overallScore} className="h-3" />
                </div>

                <Separator />

                {/* Detailed Metrics */}
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Clarity", value: analysisResults.clarity },
                    { label: "Structure", value: analysisResults.structure },
                    { label: "Relevance", value: analysisResults.relevance },
                    { label: "Grammar", value: analysisResults.grammar },
                  ].map((metric, index) => (
                    <div key={index}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm">{metric.label}</span>
                        <span className="text-sm font-semibold">{metric.value}%</span>
                      </div>
                      <Progress value={metric.value} className="h-2" />
                    </div>
                  ))}
                </div>

                <Separator />

                {/* Statistics */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="text-sm text-gray-600">Word Count</div>
                    <div className="text-2xl">{analysisResults.wordCount}</div>
                    <div className="text-xs text-gray-500">Recommended: 500-800</div>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <div className="text-sm text-gray-600">Readability</div>
                    <div className="text-2xl">{analysisResults.readabilityScore}%</div>
                    <div className="text-xs text-gray-500">Good for academic writing</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Suggestions Panel */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-yellow-500" />
                AI Suggestions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {suggestions.length > 0 ? (
                suggestions.map((suggestion, index) => (
                  <Alert key={index} className="border-l-4 border-l-purple-600">
                    <AlertDescription className="text-sm">
                      {suggestion}
                      <Button
                        variant="link"
                        size="sm"
                        className="text-purple-600 p-0 h-auto ml-2"
                        onClick={() => handleAISuggestion(suggestion)}
                      >
                        Apply
                      </Button>
                    </AlertDescription>
                  </Alert>
                ))
              ) : (
                <p className="text-sm text-gray-500 text-center py-8">
                  Click "Analyze with AI" to get personalized suggestions
                </p>
              )}
            </CardContent>
          </Card>

          {/* Document Templates */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Quick Templates</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start"
                onClick={() => setPersonalStatement(sampleTemplate)}
              >
                <FileText className="w-4 h-4 mr-2" />
                Personal Statement
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                <FileText className="w-4 h-4 mr-2" />
                Statement of Purpose
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                <FileText className="w-4 h-4 mr-2" />
                Motivation Letter
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                <FileText className="w-4 h-4 mr-2" />
                Cover Letter
              </Button>
            </CardContent>
          </Card>

          {/* Tips */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Writing Tips</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Be specific and provide concrete examples</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Show your unique perspective and experiences</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Connect your past to your future goals</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Research the program thoroughly</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Proofread multiple times</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Export Options */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Export Options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" size="sm" className="w-full">
                <Download className="w-4 h-4 mr-2" />
                Download as PDF
              </Button>
              <Button variant="outline" size="sm" className="w-full">
                <Download className="w-4 h-4 mr-2" />
                Download as Word
              </Button>
              <Button variant="outline" size="sm" className="w-full">
                <Copy className="w-4 h-4 mr-2" />
                Copy to Clipboard
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
