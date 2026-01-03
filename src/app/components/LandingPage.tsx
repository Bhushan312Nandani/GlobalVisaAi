import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { GraduationCap, FileText, Brain, CheckCircle, Globe, Award } from "lucide-react";

interface LandingPageProps {
  onGetStarted: () => void;
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 rounded-2xl">
                <GraduationCap className="w-16 h-16 text-white" />
              </div>
            </div>
            <h1 className="mb-6 text-4xl sm:text-6xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              AI-Powered Student Visa Consultancy
            </h1>
            <p className="mb-8 text-gray-600 max-w-2xl mx-auto">
              Get instant AI-driven insights on your visa eligibility for studying abroad. 
              Perfect your documents, check your eligibility score, and receive personalized guidance 
              for US, Germany, and other top study destinations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={onGetStarted}
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8"
              >
                Check Your Eligibility
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-center mb-12">
          Why Choose Our AI Platform?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="border-2 hover:border-blue-400 transition-all hover:shadow-lg">
            <CardContent className="pt-6">
              <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Brain className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="mb-2">AI-Powered Analysis</h3>
              <p className="text-gray-600">
                Advanced AI algorithms analyze your profile and provide instant eligibility assessments 
                with personalized recommendations.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-purple-400 transition-all hover:shadow-lg">
            <CardContent className="pt-6">
              <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <FileText className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="mb-2">Document Editing Services</h3>
              <p className="text-gray-600">
                AI-enhanced editing for personal statements, SOPs, and other visa documents 
                to maximize your chances of approval.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-pink-400 transition-all hover:shadow-lg">
            <CardContent className="pt-6">
              <div className="bg-pink-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <CheckCircle className="w-6 h-6 text-pink-600" />
              </div>
              <h3 className="mb-2">Eligibility Score</h3>
              <p className="text-gray-600">
                Get a comprehensive eligibility percentage and visual insights showing 
                how well you match visa requirements.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-green-400 transition-all hover:shadow-lg">
            <CardContent className="pt-6">
              <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Globe className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="mb-2">Multi-Country Support</h3>
              <p className="text-gray-600">
                Specialized guidance for student visas in USA, Germany, UK, Canada, 
                Australia, and other popular destinations.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-orange-400 transition-all hover:shadow-lg">
            <CardContent className="pt-6">
              <div className="bg-orange-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="mb-2">Background Verification</h3>
              <p className="text-gray-600">
                Check your criminal record, academic history, and other background factors 
                that affect visa eligibility.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-teal-400 transition-all hover:shadow-lg">
            <CardContent className="pt-6">
              <div className="bg-teal-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <GraduationCap className="w-6 h-6 text-teal-600" />
              </div>
              <h3 className="mb-2">Student-Focused</h3>
              <p className="text-gray-600">
                Tailored specifically for student visas with academic evaluation, 
                financial assessment, and university-specific requirements.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-white">
            <div>
              <div className="mb-2">98%</div>
              <p className="text-blue-100">Accuracy Rate</p>
            </div>
            <div>
              <div className="mb-2">50,000+</div>
              <p className="text-blue-100">Students Helped</p>
            </div>
            <div>
              <div className="mb-2">15+</div>
              <p className="text-blue-100">Countries Supported</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="mb-4">Ready to Start Your Journey?</h2>
        <p className="mb-8 text-gray-600">
          Join thousands of students who have successfully obtained their student visas with our AI-powered platform.
        </p>
        <Button
          onClick={onGetStarted}
          size="lg"
          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8"
        >
          Get Started Now
        </Button>
      </div>
    </div>
  );
}
