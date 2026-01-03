import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { Checkbox } from "./ui/checkbox";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import {
  FileText,
  CheckCircle2,
  Download,
  Share2,
  AlertCircle,
} from "lucide-react";

export function RequirementsChecklist() {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const categories = [
    {
      name: "Personal Documents",
      items: [
        "Valid passport (6+ months validity)",
        "Passport-size photographs (as per requirements)",
        "Birth certificate",
        "National ID/Driver's license",
      ],
    },
    {
      name: "Academic Documents",
      items: [
        "High school transcripts",
        "Bachelor's degree certificate",
        "Academic transcripts (all semesters)",
        "Course syllabi/descriptions",
        "Letters of recommendation (2-3)",
        "Resume/CV",
      ],
    },
    {
      name: "Test Scores",
      items: [
        "English proficiency test (TOEFL/IELTS/PTE)",
        "GRE/GMAT scores (if required)",
        "SAT/ACT scores (if required)",
      ],
    },
    {
      name: "University Documents",
      items: [
        "Admission/acceptance letter",
        "I-20 form (USA) / CAS (UK) / CoE (Australia)",
        "Tuition fee payment receipt",
        "Housing confirmation",
      ],
    },
    {
      name: "Financial Documents",
      items: [
        "Bank statements (last 6 months)",
        "Sponsor's bank statements",
        "Affidavit of support",
        "Loan approval letter (if applicable)",
        "Scholarship award letter (if applicable)",
        "Income tax returns",
        "Property documents (if showing assets)",
      ],
    },
    {
      name: "Application Forms",
      items: [
        "Visa application form completed",
        "DS-160 (USA) / Online application completed",
        "SEVIS fee payment receipt (USA)",
        "Visa fee payment receipt",
        "Biometric appointment confirmation",
      ],
    },
    {
      name: "Additional Requirements",
      items: [
        "Statement of Purpose (SOP)",
        "Personal statement",
        "Motivation letter",
        "Research proposal (for research programs)",
        "Portfolio (for creative programs)",
        "Medical examination report",
        "Tuberculosis test results (if required)",
        "Police clearance certificate",
        "Health insurance proof",
      ],
    },
  ];

  const handleCheckItem = (categoryIndex: number, itemIndex: number) => {
    const key = `${categoryIndex}-${itemIndex}`;
    setCheckedItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const getTotalItems = () => {
    return categories.reduce((sum, category) => sum + category.items.length, 0);
  };

  const getCompletedItems = () => {
    return Object.values(checkedItems).filter(Boolean).length;
  };

  const getCompletionPercentage = () => {
    return Math.round((getCompletedItems() / getTotalItems()) * 100);
  };

  const getCategoryCompletion = (categoryIndex: number, itemsCount: number) => {
    const completed = Array.from({ length: itemsCount }, (_, i) =>
      checkedItems[`${categoryIndex}-${i}`]
    ).filter(Boolean).length;
    return Math.round((completed / itemsCount) * 100);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header Card */}
      <Card className="border-2 bg-gradient-to-r from-blue-50 to-purple-50">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-6 h-6 text-blue-600" />
                Document Requirements Checklist
              </CardTitle>
              <CardDescription className="mt-2">
                Track your visa application document preparation progress
              </CardDescription>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">
                {getCompletedItems()}/{getTotalItems()}
              </div>
              <div className="text-xs text-gray-600">Documents Ready</div>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm">Overall Progress</span>
              <span className="text-sm font-semibold">{getCompletionPercentage()}%</span>
            </div>
            <Progress value={getCompletionPercentage()} className="h-3" />
          </div>
        </CardHeader>
      </Card>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3">
        <Button variant="outline">
          <Download className="w-4 h-4 mr-2" />
          Export Checklist
        </Button>
        <Button variant="outline">
          <Share2 className="w-4 h-4 mr-2" />
          Share Progress
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            const allChecked: Record<string, boolean> = {};
            categories.forEach((category, catIndex) => {
              category.items.forEach((_, itemIndex) => {
                allChecked[`${catIndex}-${itemIndex}`] = true;
              });
            });
            setCheckedItems(allChecked);
          }}
        >
          Mark All Complete
        </Button>
        <Button
          variant="outline"
          onClick={() => setCheckedItems({})}
        >
          Clear All
        </Button>
      </div>

      {/* Checklist Categories */}
      <div className="space-y-4">
        {categories.map((category, categoryIndex) => {
          const completion = getCategoryCompletion(categoryIndex, category.items.length);
          const allCompleted = completion === 100;

          return (
            <Card key={categoryIndex} className={allCompleted ? "border-green-300 bg-green-50/30" : ""}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <CardTitle className="text-lg">{category.name}</CardTitle>
                    {allCompleted && (
                      <Badge className="bg-green-100 text-green-700">
                        <CheckCircle2 className="w-3 h-3 mr-1" />
                        Complete
                      </Badge>
                    )}
                  </div>
                  <span className="text-sm text-gray-600">
                    {category.items.filter((_, i) => checkedItems[`${categoryIndex}-${i}`]).length}/{category.items.length}
                  </span>
                </div>
                <Progress value={completion} className="h-2 mt-2" />
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {category.items.map((item, itemIndex) => {
                    const isChecked = checkedItems[`${categoryIndex}-${itemIndex}`] || false;
                    return (
                      <div
                        key={itemIndex}
                        className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${
                          isChecked ? "bg-green-50" : "bg-gray-50 hover:bg-gray-100"
                        }`}
                      >
                        <Checkbox
                          id={`${categoryIndex}-${itemIndex}`}
                          checked={isChecked}
                          onCheckedChange={() => handleCheckItem(categoryIndex, itemIndex)}
                        />
                        <label
                          htmlFor={`${categoryIndex}-${itemIndex}`}
                          className={`flex-1 cursor-pointer text-sm ${
                            isChecked ? "text-green-700 line-through" : ""
                          }`}
                        >
                          {item}
                        </label>
                        {isChecked && (
                          <CheckCircle2 className="w-4 h-4 text-green-600" />
                        )}
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Tips Card */}
      <Card className="border-2 border-blue-200 bg-blue-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <AlertCircle className="w-5 h-5 text-blue-600" />
            Important Tips
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <div className="bg-blue-600 rounded-full p-0.5 mt-1">
                <div className="w-1.5 h-1.5 bg-white rounded-full" />
              </div>
              <span>Keep both digital scans and physical copies of all documents</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="bg-blue-600 rounded-full p-0.5 mt-1">
                <div className="w-1.5 h-1.5 bg-white rounded-full" />
              </div>
              <span>Ensure all documents are translated to English by certified translators</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="bg-blue-600 rounded-full p-0.5 mt-1">
                <div className="w-1.5 h-1.5 bg-white rounded-full" />
              </div>
              <span>Get documents notarized or attested as required by the destination country</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="bg-blue-600 rounded-full p-0.5 mt-1">
                <div className="w-1.5 h-1.5 bg-white rounded-full" />
              </div>
              <span>Organize documents in a clear folder system for easy access during interviews</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="bg-blue-600 rounded-full p-0.5 mt-1">
                <div className="w-1.5 h-1.5 bg-white rounded-full" />
              </div>
              <span>Check document expiry dates - most documents should be valid for at least 6 months</span>
            </li>
          </ul>
        </CardContent>
      </Card>

      {/* Completion Message */}
      {getCompletionPercentage() === 100 && (
        <Card className="border-2 border-green-500 bg-gradient-to-r from-green-50 to-emerald-50">
          <CardContent className="py-8 text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-10 h-10 text-green-600" />
            </div>
            <h3 className="mb-2 text-green-800">Congratulations! 🎉</h3>
            <p className="text-green-700 max-w-md mx-auto">
              You've completed your document checklist. You're now ready to submit your visa application. 
              Good luck with your journey to study abroad!
            </p>
            <Button className="mt-6 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
              Proceed to Application
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
