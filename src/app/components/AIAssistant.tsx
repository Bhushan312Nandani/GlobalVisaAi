import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { ScrollArea } from "./ui/scroll-area";
import { Badge } from "./ui/badge";
import { Bot, Send, User, Sparkles } from "lucide-react";

interface Message {
  id: string;
  text: string;
  sender: "user" | "ai";
  timestamp: Date;
}

export function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hello! I'm your AI visa consultant. I can help you with questions about student visa requirements, document preparation, eligibility criteria, and more. How can I assist you today?",
      sender: "ai",
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const generateAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    // Sample AI responses based on keywords
    if (lowerMessage.includes("usa") || lowerMessage.includes("united states") || lowerMessage.includes("f-1")) {
      return "For a US F-1 student visa, you'll need: 1) Valid passport, 2) I-20 form from your university, 3) SEVIS fee payment receipt, 4) Proof of financial support, 5) Academic transcripts, 6) English proficiency scores (TOEFL/IELTS), and 7) Visa application fee payment. The interview typically takes 3-5 minutes. Would you like specific details about any of these requirements?";
    }

    if (lowerMessage.includes("germany") || lowerMessage.includes("german")) {
      return "For a German student visa, key requirements include: 1) Blocked account (Sperrkonto) with €11,208, 2) Admission letter from a German university, 3) Health insurance, 4) Proof of accommodation, 5) Academic certificates, and 6) German language proficiency (for German-taught programs) or English proficiency. Processing time is typically 6-12 weeks. Would you like to know more about the blocked account or other specific requirements?";
    }

    if (lowerMessage.includes("personal statement") || lowerMessage.includes("sop")) {
      return "A strong personal statement should: 1) Clearly state your academic and career goals, 2) Explain why you chose this specific program and university, 3) Highlight relevant experiences and achievements, 4) Demonstrate your unique perspective, and 5) Show how the program aligns with your future plans. Keep it 500-800 words, specific, and authentic. Would you like me to review your draft or provide a template?";
    }

    if (lowerMessage.includes("ielts") || lowerMessage.includes("toefl") || lowerMessage.includes("english")) {
      return "For most countries: IELTS requires 6.5-7.0 overall (no band below 6.0), or TOEFL 80-100+ iBT. Top universities often require higher scores. The scores are valid for 2 years. Consider taking preparation courses if you're scoring below requirements. Would you like tips for improving your English test scores?";
    }

    if (lowerMessage.includes("financial") || lowerMessage.includes("funds") || lowerMessage.includes("money")) {
      return "Financial requirements vary by country: USA: Proof of funds for 1 year of tuition + living expenses (~$40,000-$80,000). Germany: Blocked account with €11,208. UK: Tuition + £1,334/month (London) or £1,023/month (outside London). You can show: bank statements, scholarship letters, loan approval letters, or sponsor affidavits. Documents should be recent (within 6 months). Need country-specific details?";
    }

    if (lowerMessage.includes("interview") || lowerMessage.includes("embassy")) {
      return "Visa interview tips: 1) Be honest and confident, 2) Clearly explain your study plans and future goals, 3) Show strong ties to your home country, 4) Demonstrate financial capability, 5) Know your program and university well, 6) Dress professionally, and 7) Bring all required documents organized. Common questions include: Why this university? What will you study? What are your career plans? Will you return home? Practice your answers beforehand!";
    }

    if (lowerMessage.includes("reject") || lowerMessage.includes("denial") || lowerMessage.includes("refused")) {
      return "If your visa is rejected: 1) Request detailed reasons for denial, 2) Address the specific issues mentioned, 3) Gather additional supporting documents, 4) Consider consulting an immigration lawyer, 5) Wait appropriate time before reapplying (varies by country), and 6) Be honest about previous rejection in new application. Common rejection reasons: insufficient financial proof, unclear study plans, suspected immigration intent, or incomplete documentation. Would you like specific advice for your situation?";
    }

    if (lowerMessage.includes("timeline") || lowerMessage.includes("how long") || lowerMessage.includes("processing time")) {
      return "Typical visa processing times: USA (F-1): 3-5 weeks after interview, Germany: 6-12 weeks, UK: 3 weeks (standard), Canada: 8-12 weeks, Australia: 4-6 weeks. Start your application 3-4 months before your intended travel date. Some countries offer expedited processing for additional fees. Summer months typically have longer processing times. Need a detailed timeline for your country?";
    }

    if (lowerMessage.includes("document") || lowerMessage.includes("papers") || lowerMessage.includes("requirements")) {
      return "Common documents for student visas: 1) Valid passport (6+ months validity), 2) University admission letter, 3) Financial proof, 4) Academic transcripts and certificates, 5) English proficiency scores, 6) Passport photos, 7) Visa application form, 8) Health insurance, 9) Medical examination (if required), 10) Police clearance certificate (some countries). Each country has specific requirements - which country are you applying to?";
    }

    if (lowerMessage.includes("scholarship") || lowerMessage.includes("funding")) {
      return "Scholarship options for international students: 1) University-specific scholarships (check each university's website), 2) Government scholarships (Fulbright, DAAD, Chevening, etc.), 3) Private organizations, 4) Merit-based awards, 5) Research assistantships, and 6) Teaching assistantships. Apply early as deadlines are often 6-12 months before program start. A strong application, good scores, and compelling essays increase your chances. Would you like specific scholarship recommendations for your field?";
    }

    // Default response for other queries
    return "That's a great question! I can help you with information about visa requirements, document preparation, eligibility assessment, interview preparation, financial requirements, and more. Could you please provide more specific details about what you'd like to know? For example, which country are you interested in, or what specific aspect of the visa process would you like help with?";
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setIsTyping(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: generateAIResponse(inputMessage),
        sender: "ai",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const quickQuestions = [
    "What are USA F-1 visa requirements?",
    "How much money do I need for Germany?",
    "Tips for visa interview",
    "IELTS score requirements",
  ];

  const handleQuickQuestion = (question: string) => {
    setInputMessage(question);
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-200px)] flex flex-col">
      <Card className="flex-1 flex flex-col border-2">
        <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <CardTitle className="flex items-center gap-2">
            <Bot className="w-6 h-6" />
            AI Visa Assistant
            <Badge className="bg-white/20 text-white ml-auto">
              <Sparkles className="w-3 h-3 mr-1" />
              24/7 Available
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col p-0">
          {/* Messages Area */}
          <ScrollArea className="flex-1 p-4" ref={scrollRef}>
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${
                    message.sender === "user" ? "flex-row-reverse" : "flex-row"
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.sender === "user"
                        ? "bg-blue-600"
                        : "bg-gradient-to-r from-purple-600 to-pink-600"
                    }`}
                  >
                    {message.sender === "user" ? (
                      <User className="w-4 h-4 text-white" />
                    ) : (
                      <Bot className="w-4 h-4 text-white" />
                    )}
                  </div>
                  <div
                    className={`flex-1 max-w-[80%] ${
                      message.sender === "user" ? "items-end" : "items-start"
                    }`}
                  >
                    <div
                      className={`rounded-lg p-3 ${
                        message.sender === "user"
                          ? "bg-blue-600 text-white"
                          : "bg-gray-100 text-gray-900"
                      }`}
                    >
                      <p className="text-sm whitespace-pre-wrap">{message.text}</p>
                    </div>
                    <span className="text-xs text-gray-500 mt-1 block">
                      {message.timestamp.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-gray-100 rounded-lg p-3">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          {/* Quick Questions */}
          {messages.length === 1 && (
            <div className="px-4 py-2 border-t bg-gray-50">
              <p className="text-xs text-gray-600 mb-2">Quick questions:</p>
              <div className="flex flex-wrap gap-2">
                {quickQuestions.map((question, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    onClick={() => handleQuickQuestion(question)}
                    className="text-xs"
                  >
                    {question}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {/* Input Area */}
          <div className="p-4 border-t bg-white">
            <div className="flex gap-2">
              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything about student visas..."
                className="flex-1"
              />
              <Button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim() || isTyping}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
