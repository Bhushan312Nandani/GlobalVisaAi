import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { 
  DollarSign, 
  Clock, 
  FileText, 
  GraduationCap, 
  AlertCircle,
  CheckCircle2,
  Globe,
  Calendar
} from "lucide-react";
import { Alert, AlertDescription } from "./ui/alert";

export function CountryGuide() {
  const countries = [
    {
      id: "usa",
      name: "United States",
      flag: "🇺🇸",
      visaType: "F-1 Student Visa",
      processingTime: "3-5 weeks",
      cost: "$510 (SEVIS $350 + Visa $160)",
      requirements: [
        "Valid passport (6+ months validity)",
        "Form I-20 from SEVP-approved school",
        "SEVIS fee payment receipt",
        "Proof of financial support (~$40,000-$80,000/year)",
        "Academic transcripts and certificates",
        "TOEFL (80+) or IELTS (6.5+)",
        "DS-160 form completed online",
        "Passport-size photographs",
      ],
      financialProof: "$40,000 - $80,000 per year (varies by university and location)",
      interviewTips: [
        "Clearly explain your study plans and career goals",
        "Demonstrate strong ties to home country",
        "Show financial capability without hesitation",
        "Be prepared to explain why this specific university",
        "Bring organized documentation",
      ],
      processingSteps: [
        "Receive I-20 from university",
        "Pay SEVIS fee ($350)",
        "Complete DS-160 form online",
        "Schedule visa interview",
        "Attend interview at US Embassy/Consulate",
        "Receive passport with visa (if approved)",
      ],
      additionalInfo: "F-1 visa allows on-campus work (20 hrs/week) and CPT/OPT after graduation. Maintain full-time enrollment to keep status.",
    },
    {
      id: "germany",
      name: "Germany",
      flag: "🇩🇪",
      visaType: "National Visa (Student)",
      processingTime: "6-12 weeks",
      cost: "€75 (~$80)",
      requirements: [
        "Valid passport",
        "University admission letter (Zulassungsbescheid)",
        "Blocked account (Sperrkonto) with €11,208",
        "Health insurance coverage",
        "Proof of accommodation in Germany",
        "Academic certificates (translated if needed)",
        "German language certificate (TestDaF/DSH) or English proficiency",
        "Motivation letter",
        "CV/Resume",
      ],
      financialProof: "€11,208 in blocked account (Sperrkonto) - mandatory",
      interviewTips: [
        "Explain your study and career plans clearly",
        "Show knowledge about German education system",
        "Demonstrate intention to return home after studies",
        "Be prepared to speak basic German (if applicable)",
        "Explain how your studies align with career goals",
      ],
      processingSteps: [
        "Get university admission",
        "Open blocked account (Sperrkonto)",
        "Get health insurance",
        "Schedule appointment at German embassy",
        "Submit application with all documents",
        "Attend interview (if required)",
        "Wait for visa processing (6-12 weeks)",
        "Collect visa",
      ],
      additionalInfo: "Germany allows 120 full days or 240 half days of work per year. Many programs are tuition-free at public universities. After graduation, you can get an 18-month residence permit to find work.",
    },
    {
      id: "uk",
      name: "United Kingdom",
      flag: "🇬🇧",
      visaType: "Student Visa (Tier 4)",
      processingTime: "3 weeks (standard)",
      cost: "£363 + £470/year (health surcharge)",
      requirements: [
        "Valid passport",
        "CAS (Confirmation of Acceptance for Studies)",
        "Proof of English proficiency (IELTS/TOEFL/PTE)",
        "Financial evidence (28 days bank statements)",
        "Academic transcripts and certificates",
        "Tuberculosis test results (from certain countries)",
        "Passport photographs",
        "Biometric information",
      ],
      financialProof: "Tuition fees + £1,334/month (London) or £1,023/month (outside London) for up to 9 months",
      interviewTips: [
        "UK typically doesn't require interviews for student visas",
        "Ensure all documents are genuine and properly certified",
        "Bank statements must show funds for 28 consecutive days",
        "Provide clear evidence of academic progression",
        "Include detailed study plan",
      ],
      processingSteps: [
        "Receive CAS from university",
        "Take tuberculosis test (if required)",
        "Complete online application",
        "Pay visa fee and health surcharge",
        "Book biometric appointment",
        "Submit supporting documents",
        "Receive decision (3 weeks standard)",
      ],
      additionalInfo: "Can work 20 hours/week during term and full-time during breaks. Graduate route visa allows 2 years (3 for PhD) to work after graduation.",
    },
    {
      id: "canada",
      name: "Canada",
      flag: "🇨🇦",
      visaType: "Study Permit",
      processingTime: "8-12 weeks",
      cost: "CAD $150 (~$110)",
      requirements: [
        "Valid passport",
        "Letter of acceptance from DLI",
        "Proof of financial support (CAD $10,000 + tuition)",
        "Statement of Purpose",
        "Academic transcripts",
        "English proficiency (IELTS/TOEFL/CELPIP)",
        "Medical examination (if required)",
        "Police certificate",
        "Biometrics",
      ],
      financialProof: "CAD $10,000 + first year tuition + travel costs",
      interviewTips: [
        "Clearly articulate study plans",
        "Explain choice of program and institution",
        "Show ties to home country",
        "Demonstrate financial capability",
        "Be honest about future plans",
      ],
      processingSteps: [
        "Get acceptance from DLI",
        "Create online account",
        "Complete application form",
        "Pay fees and submit documents",
        "Provide biometrics",
        "Complete medical exam (if required)",
        "Wait for processing",
        "Receive study permit",
      ],
      additionalInfo: "Can work 20 hours/week off-campus. PGWP (Post-Graduation Work Permit) available for 8 months to 3 years based on program length.",
    },
    {
      id: "australia",
      name: "Australia",
      flag: "🇦🇺",
      visaType: "Student Visa (Subclass 500)",
      processingTime: "4-6 weeks",
      cost: "AUD $650 (~$430)",
      requirements: [
        "Valid passport",
        "Confirmation of Enrollment (CoE)",
        "Genuine Temporary Entrant (GTE) statement",
        "English proficiency (IELTS/TOEFL/PTE)",
        "Financial evidence (AUD $21,041/year + tuition)",
        "Overseas Student Health Cover (OSHC)",
        "Academic transcripts",
        "Health examination",
        "Character requirements",
      ],
      financialProof: "AUD $21,041/year living costs + tuition fees + travel",
      interviewTips: [
        "Write compelling GTE statement",
        "Show genuine intention to study",
        "Explain career benefits of Australian education",
        "Demonstrate financial capacity clearly",
        "Show ties to home country",
      ],
      processingSteps: [
        "Receive CoE from institution",
        "Purchase OSHC",
        "Create ImmiAccount",
        "Complete online application",
        "Upload required documents",
        "Complete health examination",
        "Provide biometrics (if required)",
        "Wait for decision",
      ],
      additionalInfo: "Can work 48 hours per fortnight during term, unlimited during breaks. Temporary Graduate visa (485) available for 2-4 years after graduation.",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <Card className="mb-6 border-2">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Globe className="w-6 h-6 text-blue-600" />
            <CardTitle>Country-Specific Visa Guides</CardTitle>
          </div>
          <CardDescription>
            Comprehensive information about student visa requirements for popular study destinations
          </CardDescription>
        </CardHeader>
      </Card>

      <Tabs defaultValue="usa" className="space-y-4">
        <TabsList className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 h-auto">
          {countries.map((country) => (
            <TabsTrigger key={country.id} value={country.id} className="text-sm">
              <span className="mr-2">{country.flag}</span>
              {country.name}
            </TabsTrigger>
          ))}
        </TabsList>

        {countries.map((country) => (
          <TabsContent key={country.id} value={country.id} className="space-y-6">
            {/* Overview Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-3xl">{country.flag}</span>
                  {country.name} Student Visa
                </CardTitle>
                <Badge className="w-fit">{country.visaType}</Badge>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg">
                    <Clock className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                      <div className="text-sm text-gray-600">Processing Time</div>
                      <div>{country.processingTime}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-4 bg-green-50 rounded-lg">
                    <DollarSign className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                      <div className="text-sm text-gray-600">Visa Cost</div>
                      <div>{country.cost}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-4 bg-purple-50 rounded-lg">
                    <FileText className="w-5 h-5 text-purple-600 mt-0.5" />
                    <div>
                      <div className="text-sm text-gray-600">Requirements</div>
                      <div>{country.requirements.length} documents</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Requirements */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Required Documents
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {country.requirements.map((req, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{req}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Financial Requirements */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5" />
                  Financial Requirements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    <span className="font-semibold">Required Amount: </span>
                    {country.financialProof}
                  </AlertDescription>
                </Alert>
                <div className="mt-4 text-sm text-gray-600">
                  <p>Financial documents must typically be:</p>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>Recent (within 3-6 months)</li>
                    <li>In your name or your sponsor's name</li>
                    <li>Translated to English if in another language</li>
                    <li>Certified or notarized copies</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Application Process */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Application Process
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {country.processingSteps.map((step, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white flex items-center justify-center text-sm">
                        {index + 1}
                      </div>
                      <div className="flex-1 pt-1">
                        <p className="text-sm">{step}</p>
                        {index < country.processingSteps.length - 1 && (
                          <div className="w-px h-6 bg-gray-200 ml-4 mt-2"></div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Interview Tips */}
            {country.interviewTips.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <GraduationCap className="w-5 h-5" />
                    {country.id === "uk" ? "Application Tips" : "Interview Tips"}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {country.interviewTips.map((tip, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="bg-blue-100 rounded-full p-1 mt-0.5">
                          <CheckCircle2 className="w-4 h-4 text-blue-600" />
                        </div>
                        <span className="text-sm flex-1">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            {/* Additional Information */}
            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="w-5 h-5" />
                  Important Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm">{country.additionalInfo}</p>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
