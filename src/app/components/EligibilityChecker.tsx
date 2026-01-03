import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { AlertCircle, CheckCircle2, XCircle, TrendingUp } from "lucide-react";
import { Alert, AlertDescription } from "./ui/alert";

interface EligibilityCheckerProps {
  onViewResults: (data: any) => void;
}

export function EligibilityChecker({ onViewResults }: EligibilityCheckerProps) {
  const [formData, setFormData] = useState({
    country: "",
    age: "",
    education: "",
    englishScore: "",
    gpa: "",
    financialStatus: "",
    criminalRecord: "",
    previousVisa: "",
    workExperience: "",
  });

  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAnalyzing(true);

    // Simulate AI analysis
    setTimeout(() => {
      const eligibilityScore = calculateEligibilityScore(formData);
      setIsAnalyzing(false);
      onViewResults({ ...formData, eligibilityScore });
    }, 2000);
  };

  const calculateEligibilityScore = (data: any): number => {
    let score = 0;
    
    // Age factor
    const age = parseInt(data.age);
    if (age >= 18 && age <= 25) score += 20;
    else if (age > 25 && age <= 30) score += 15;
    
    // Education factor
    if (data.education === "bachelors") score += 20;
    if (data.education === "masters") score += 25;
    
    // English proficiency
    const englishScore = parseInt(data.englishScore);
    if (englishScore >= 100) score += 20;
    else if (englishScore >= 80) score += 15;
    else if (englishScore >= 60) score += 10;
    
    // GPA
    const gpa = parseFloat(data.gpa);
    if (gpa >= 3.5) score += 15;
    else if (gpa >= 3.0) score += 10;
    else if (gpa >= 2.5) score += 5;
    
    // Financial status
    if (data.financialStatus === "excellent") score += 10;
    if (data.financialStatus === "good") score += 7;
    
    // Criminal record
    if (data.criminalRecord === "none") score += 10;
    
    return Math.min(score, 100);
  };

  const isFormValid = formData.country && formData.age && formData.education && 
                      formData.englishScore && formData.gpa && formData.financialStatus && 
                      formData.criminalRecord;

  return (
    <div className="max-w-4xl mx-auto">
      <Card className="border-2">
        <CardHeader>
          <CardTitle>Student Visa Eligibility Assessment</CardTitle>
          <CardDescription>
            Fill in your details to get an AI-powered analysis of your visa eligibility
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Country Selection */}
            <div className="space-y-2">
              <Label htmlFor="country">Target Country *</Label>
              <Select
                value={formData.country}
                onValueChange={(value) => setFormData({ ...formData, country: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select your destination country" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="usa">United States</SelectItem>
                  <SelectItem value="germany">Germany</SelectItem>
                  <SelectItem value="uk">United Kingdom</SelectItem>
                  <SelectItem value="canada">Canada</SelectItem>
                  <SelectItem value="australia">Australia</SelectItem>
                  <SelectItem value="netherlands">Netherlands</SelectItem>
                  <SelectItem value="france">France</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Personal Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="age">Age *</Label>
                <Input
                  id="age"
                  type="number"
                  placeholder="Enter your age"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="education">Highest Education *</Label>
                <Select
                  value={formData.education}
                  onValueChange={(value) => setFormData({ ...formData, education: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select education level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="highschool">High School</SelectItem>
                    <SelectItem value="bachelors">Bachelor's Degree</SelectItem>
                    <SelectItem value="masters">Master's Degree</SelectItem>
                    <SelectItem value="phd">PhD</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Academic Performance */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="gpa">GPA (4.0 scale) *</Label>
                <Input
                  id="gpa"
                  type="number"
                  step="0.01"
                  placeholder="e.g., 3.5"
                  value={formData.gpa}
                  onChange={(e) => setFormData({ ...formData, gpa: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="englishScore">English Proficiency Score *</Label>
                <Input
                  id="englishScore"
                  type="number"
                  placeholder="TOEFL/IELTS equivalent (0-120)"
                  value={formData.englishScore}
                  onChange={(e) => setFormData({ ...formData, englishScore: e.target.value })}
                />
              </div>
            </div>

            {/* Financial and Background */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="financialStatus">Financial Status *</Label>
                <Select
                  value={formData.financialStatus}
                  onValueChange={(value) => setFormData({ ...formData, financialStatus: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select financial status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="excellent">Excellent (Full funding available)</SelectItem>
                    <SelectItem value="good">Good (Partial funding)</SelectItem>
                    <SelectItem value="moderate">Moderate (Loans available)</SelectItem>
                    <SelectItem value="limited">Limited</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="criminalRecord">Criminal Record *</Label>
                <Select
                  value={formData.criminalRecord}
                  onValueChange={(value) => setFormData({ ...formData, criminalRecord: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No Criminal Record</SelectItem>
                    <SelectItem value="minor">Minor Offenses</SelectItem>
                    <SelectItem value="major">Major Offenses</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Additional Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="previousVisa">Previous Visa Rejections</Label>
                <Select
                  value={formData.previousVisa}
                  onValueChange={(value) => setFormData({ ...formData, previousVisa: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">None</SelectItem>
                    <SelectItem value="one">One</SelectItem>
                    <SelectItem value="multiple">Multiple</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="workExperience">Work Experience (years)</Label>
                <Input
                  id="workExperience"
                  type="number"
                  placeholder="Years of experience"
                  value={formData.workExperience}
                  onChange={(e) => setFormData({ ...formData, workExperience: e.target.value })}
                />
              </div>
            </div>

            {/* Warning Alert */}
            {formData.criminalRecord === "major" && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  Major criminal offenses may significantly impact your visa eligibility. 
                  We recommend consulting with an immigration lawyer.
                </AlertDescription>
              </Alert>
            )}

            {/* Submit Button */}
            <div className="flex justify-end pt-4">
              <Button
                type="submit"
                disabled={!isFormValid || isAnalyzing}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8"
              >
                {isAnalyzing ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Analyzing...
                  </>
                ) : (
                  "Calculate Eligibility"
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
