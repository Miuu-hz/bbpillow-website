import { useState } from "react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { useLocation } from "wouter";
import { ArrowRight, ArrowLeft, CheckCircle } from "lucide-react";

interface QuizAnswer {
  sleepPosition: string;
  pillowFeel: string;
  sleepIssue: string;
}

interface QuizResult {
  titleEn: string;
  titleTh: string;
  descriptionEn: string;
  descriptionTh: string;
  productsEn: string[];
  productsTh: string[];
  reasonEn: string;
  reasonTh: string;
}

const quizQuestions = [
  {
    id: "sleepPosition",
    questionEn: "What's your primary sleep position?",
    questionTh: "ท่านอนหลักของคุณคืออะไร?",
    options: [
      { value: "back", labelEn: "Back sleeper", labelTh: "นอนหงาย" },
      { value: "side", labelEn: "Side sleeper", labelTh: "นอนตะแคง" },
      { value: "stomach", labelEn: "Stomach sleeper", labelTh: "นอนうต" },
      { value: "mixed", labelEn: "I move around a lot", labelTh: "ฉันเปลี่ยนท่านอนบ่อย" },
    ],
  },
  {
    id: "pillowFeel",
    questionEn: "What pillow feel do you prefer?",
    questionTh: "คุณชอบหมอนแบบไหน?",
    options: [
      { value: "soft", labelEn: "Soft and hugging", labelTh: "นุ่มและอ่อม" },
      { value: "firm", labelEn: "Firm and supportive", labelTh: "แข็งและให้การรองรับ" },
      { value: "medium", labelEn: "Medium firmness", labelTh: "ความแข็งปานกลาง" },
    ],
  },
  {
    id: "sleepIssue",
    questionEn: "Do you have any sleep issues?",
    questionTh: "คุณมีปัญหาการนอนหลับหรือไม่?",
    options: [
      { value: "neck", labelEn: "Neck/shoulder pain", labelTh: "ปวดคอ/ไหล่" },
      { value: "snoring", labelEn: "Snoring", labelTh: "นอนกรน" },
      { value: "hot", labelEn: "Get too hot", labelTh: "นอนแล้วร้อน" },
      { value: "none", labelEn: "No specific issues", labelTh: "ไม่มีปัญหาเฉพาะ" },
    ],
  },
];

const quizResults: Record<string, QuizResult> = {
  "back-soft-none": {
    titleEn: "Premium Down Pillow",
    titleTh: "หมอนขนเป็ด Premium",
    descriptionEn: "Perfect for back sleepers who love softness",
    descriptionTh: "เหมาะสำหรับผู้นอนหงายที่ชอบความนุ่ม",
    productsEn: ["Down Pillow (450฿)", "Bed Sheet (250฿)"],
    productsTh: ["หมอนขนเป็ด (450฿)", "ชุดผ้าปูที่นอน (250฿)"],
    reasonEn:
      "Back sleepers benefit from soft pillows that cradle the head while maintaining support.",
    reasonTh:
      "ผู้นอนหงายได้ประโยชน์จากหมอนนุ่มที่รองรับหัวพร้อมให้การรองรับ",
  },
  "back-firm-neck": {
    titleEn: "Memory Foam Pillow",
    titleTh: "หมอน Memory Foam",
    descriptionEn: "Supportive pillow designed for neck pain relief",
    descriptionTh: "หมอนให้การรองรับออกแบบมาเพื่อบรรเทาปวดคอ",
    productsEn: ["Memory Foam Pillow (350฿)", "Foam Mattress (1,500฿)"],
    productsTh: ["หมอน Memory Foam (350฿)", "ที่นอนโฟม (1,500฿)"],
    reasonEn:
      "Firm pillows provide better neck support and can help reduce pain.",
    reasonTh:
      "หมอนแข็งให้การรองรับคอที่ดีขึ้นและช่วยลดปวด",
  },
  "side-firm-none": {
    titleEn: "BB Pillow Standard",
    titleTh: "หมอน BB Pillow Standard",
    descriptionEn: "Ideal for side sleepers",
    descriptionTh: "เหมาะสำหรับผู้นอนตะแคง",
    productsEn: ["BB Pillow (120฿)", "Bed Sheet (250฿)"],
    productsTh: ["หมอน BB Pillow (120฿)", "ชุดผ้าปูที่นอน (250฿)"],
    reasonEn:
      "Side sleepers need firm support to keep the head and neck aligned.",
    reasonTh:
      "ผู้นอนตะแคงต้องการการรองรับแข็งเพื่อให้หัวและคออยู่ในแนวเดียวกัน",
  },
  "side-medium-hot": {
    titleEn: "Bamboo Pillow",
    titleTh: "หมอนไม้ไผ่",
    descriptionEn: "Pillow with cooling technology",
    descriptionTh: "หมอนพร้อมเทคโนโลยีเย็นตัว",
    productsEn: ["Bamboo Pillow (280฿)", "Bed Sheet (250฿)"],
    productsTh: ["หมอนไม้ไผ่ (280฿)", "ชุดผ้าปูที่นอน (250฿)"],
    reasonEn:
      "If you sleep hot, a breathable pillow helps maintain comfort throughout the night.",
    reasonTh:
      "หากคุณนอนแล้วร้อน หมอนระบายอากาศช่วยให้สบายตลอดคืน",
  },
  "mixed-medium-none": {
    titleEn: "All-Purpose BB Pillow",
    titleTh: "หมอน BB Pillow ใช้ได้ทั่วไป",
    descriptionEn: "Great for all sleep positions",
    descriptionTh: "ยอดเยี่ยมสำหรับท่านอนทั้งหมด",
    productsEn: ["BB Pillow (120฿)", "Foam Mattress (1,500฿)"],
    productsTh: ["หมอน BB Pillow (120฿)", "ที่นอนโฟม (1,500฿)"],
    reasonEn:
      "Medium firmness works well for people who change positions frequently.",
    reasonTh:
      "ความแข็งปานกลางทำงานได้ดีสำหรับผู้ที่เปลี่ยนท่านอนบ่อย",
  },
};

const getDefaultResult = (): QuizResult => ({
  titleEn: "BB Pillow Standard",
  titleTh: "หมอน BB Pillow Standard",
  descriptionEn: "Quality bedding at an affordable price",
  descriptionTh: "เครื่องนอนคุณภาพในราคาที่เข้าถึงได้",
  productsEn: ["BB Pillow (120฿)", "Bed Sheet (250฿)"],
  productsTh: ["หมอน BB Pillow (120฿)", "ชุดผ้าปูที่นอน (250฿)"],
  reasonEn:
    "BB Pillow is a great choice for anyone looking for quality and comfort without breaking the bank.",
  reasonTh:
    "BB Pillow เป็นตัวเลือกที่ดีสำหรับผู้ที่มองหาคุณภาพและความสบายโดยไม่ต้องใช้เงินมาก",
});

export default function SleepQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer>({
    sleepPosition: "",
    pillowFeel: "",
    sleepIssue: "",
  });
  const [showResult, setShowResult] = useState(false);
  const [, navigate] = useLocation();
  const { language, t } = useLanguage();

  const handleAnswer = (value: string) => {
    const question = quizQuestions[currentQuestion];
    setAnswers({
      ...answers,
      [question.id]: value,
    });
  };

  const handleNext = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleReset = () => {
    setCurrentQuestion(0);
    setAnswers({
      sleepPosition: "",
      pillowFeel: "",
      sleepIssue: "",
    });
    setShowResult(false);
  };

  const getResult = (): QuizResult => {
    const key = `${answers.sleepPosition}-${answers.pillowFeel}-${answers.sleepIssue}`;
    return quizResults[key] || getDefaultResult();
  };

  const result = getResult();
  const currentQ = quizQuestions[currentQuestion];
  const isAnswered = answers[currentQ.id as keyof QuizAnswer];
  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <div className="flex-1">
        <div className="container mx-auto px-4 py-12 md:py-20">
          {!showResult ? (
            <div className="max-w-2xl mx-auto">
              {/* Progress Bar */}
              <div className="mb-12">
                <div className="flex justify-between items-center mb-4">
                  <h1 className="text-3xl font-bold text-foreground tracking-tight">
                    {t("sleepQuiz.title")}
                  </h1>
                  <span className="text-sm text-muted-foreground">
                    {currentQuestion + 1} / {quizQuestions.length}
                  </span>
                </div>
                <div className="w-full bg-secondary rounded-full h-2">
                  <div
                    className="bg-foreground h-2 rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              {/* Question */}
              <div className="bg-secondary rounded p-8 md:p-12 mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8 tracking-tight">
                  {language === "en"
                    ? currentQ.questionEn
                    : currentQ.questionTh}
                </h2>

                {/* Options */}
                <div className="space-y-3">
                  {currentQ.options.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => handleAnswer(option.value)}
                      className={`w-full p-4 rounded border-2 transition-all text-left font-medium ${
                        answers[currentQ.id as keyof QuizAnswer] === option.value
                          ? "border-foreground bg-foreground/5 text-foreground"
                          : "border-border bg-white text-foreground hover:border-foreground/50"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            answers[currentQ.id as keyof QuizAnswer] === option.value
                              ? "border-foreground bg-foreground"
                              : "border-border"
                          }`}
                        >
                          {answers[currentQ.id as keyof QuizAnswer] === option.value && (
                            <CheckCircle className="w-4 h-4 text-white" />
                          )}
                        </div>
                        {language === "en" ? option.labelEn : option.labelTh}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Navigation Buttons */}
              <div className="flex gap-4">
                <Button
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={currentQuestion === 0}
                  className="flex-1"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  {t("sleepQuiz.back")}
                </Button>
                <Button
                  onClick={handleNext}
                  disabled={!isAnswered}
                  className="flex-1 bg-foreground hover:bg-foreground/90 text-white"
                >
                  {currentQuestion === quizQuestions.length - 1
                    ? t("sleepQuiz.seeResults")
                    : t("sleepQuiz.next")}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          ) : (
            /* Result Section */
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-12">
                <div className="text-6xl mb-6">✨</div>
                <h1 className="text-4xl font-bold text-foreground mb-4 tracking-tight">
                  {language === "en" ? result.titleEn : result.titleTh}
                </h1>
                <p className="text-lg text-muted-foreground mb-8">
                  {language === "en"
                    ? result.descriptionEn
                    : result.descriptionTh}
                </p>
              </div>

              {/* Reason */}
              <div className="bg-secondary border border-border rounded p-6 mb-8">
                <h3 className="font-semibold text-foreground mb-2">
                  {t("sleepQuiz.whyThisPillow")}
                </h3>
                <p className="text-foreground">
                  {language === "en" ? result.reasonEn : result.reasonTh}
                </p>
              </div>

              {/* Recommended Products */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-foreground mb-4">
                  {t("sleepQuiz.recommendedProducts")}
                </h3>
                <div className="space-y-3">
                  {(language === "en"
                    ? result.productsEn
                    : result.productsTh
                  ).map((product, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-4 bg-secondary rounded"
                    >
                      <CheckCircle className="w-5 h-5 text-foreground flex-shrink-0" />
                      <span className="text-foreground font-medium">{product}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  variant="outline"
                  onClick={handleReset}
                  className="flex-1"
                >
                  {t("sleepQuiz.retakeQuiz")}
                </Button>
                <Button
                  onClick={() => navigate("/products")}
                  className="flex-1 bg-foreground hover:bg-foreground/90 text-white"
                >
                  {t("sleepQuiz.viewProducts")}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}

