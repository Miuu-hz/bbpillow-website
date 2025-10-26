import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { ChevronDown } from "lucide-react";
import { useLocation } from "wouter";

interface FAQItem {
  id: number;
  questionEn: string;
  questionTh: string;
  answerEn: string;
  answerTh: string;
  category: string;
}

const faqItems: FAQItem[] = [
  {
    id: 1,
    category: "Products",
    questionEn: "What materials are BB Pillow products made from?",
    questionTh: "สินค้า BB Pillow ทำจากวัสดุอะไร?",
    answerEn:
      "Our pillows are made from premium polyester, down, or memory foam depending on the product. All materials are hypoallergenic and tested for quality and durability.",
    answerTh:
      "หมอนของเราทำจากโพลีเอสเตอร์พรีเมียม ขนเป็ด หรือโฟมหน่วยความจำขึ้นอยู่กับสินค้า วัสดุทั้งหมดไม่ก่อให้เกิดภูมิแพ้และทดสอบคุณภาพและความทนทาน",
  },
  {
    id: 2,
    category: "Products",
    questionEn: "Are your products eco-friendly?",
    questionTh: "สินค้าของคุณเป็นมิตรต่อสิ่งแวดล้อมหรือไม่?",
    answerEn:
      "We are committed to sustainability. Many of our products are made from eco-friendly materials, and we continuously work to reduce our environmental impact.",
    answerTh:
      "เรามีความมุ่งมั่นต่อความยั่งยืน สินค้าจำนวนมากของเราทำจากวัสดุที่เป็นมิตรต่อสิ่งแวดล้อม และเรากำลังพยายามลดผลกระทบต่อสิ่งแวดล้อมอย่างต่อเนื่อง",
  },
  {
    id: 3,
    category: "Shipping",
    questionEn: "How long does shipping take?",
    questionTh: "การจัดส่งใช้เวลานานเท่าไร?",
    answerEn:
      "Standard shipping within Bangkok takes 1-2 business days. Provincial areas typically take 3-5 business days. Express shipping options are also available.",
    answerTh:
      "การจัดส่งมาตรฐานภายในกรุงเทพใช้เวลา 1-2 วันทำการ พื้นที่จังหวัรมักใช้เวลา 3-5 วันทำการ ตัวเลือกการจัดส่งด่วนก็มีให้เลือกด้วย",
  },
  {
    id: 4,
    category: "Shipping",
    questionEn: "Do you ship internationally?",
    questionTh: "คุณจัดส่งไปต่างประเทศหรือไม่?",
    answerEn:
      "Currently, we ship within Thailand. We are working on international shipping options. Please contact us for more information.",
    answerTh:
      "ปัจจุบันเราจัดส่งภายในประเทศไทยเท่านั้น เรากำลังทำงานเพื่อตัวเลือกการจัดส่งระหว่างประเทศ โปรดติดต่อเราสำหรับข้อมูลเพิ่มเติม",
  },
  {
    id: 5,
    category: "Returns",
    questionEn: "What is your return policy?",
    questionTh: "นโยบายการคืนสินค้าของคุณคืออะไร?",
    answerEn:
      "We offer a 30-day money-back guarantee on all products. If you're not satisfied, simply contact us for a return label and refund.",
    answerTh:
      "เรามีการรับประกันคืนเงิน 30 วันสำหรับสินค้าทั้งหมด หากคุณไม่พอใจ เพียงติดต่อเราเพื่อขอป้ายคืนสินค้าและเงินคืน",
  },
  {
    id: 6,
    category: "Returns",
    questionEn: "How do I return a product?",
    questionTh: "ฉันจะคืนสินค้าได้อย่างไร?",
    answerEn:
      "Contact our customer service team with your order number. We'll provide you with a return label. Once we receive and inspect the item, we'll process your refund within 5-7 business days.",
    answerTh:
      "ติดต่อทีมบริการลูกค้าของเราพร้อมหมายเลขคำสั่งซื้อ เราจะให้ป้ายคืนสินค้าให้คุณ เมื่อเราได้รับและตรวจสอบสินค้า เราจะประมวลผลเงินคืนของคุณภายใน 5-7 วันทำการ",
  },
  {
    id: 7,
    category: "Care",
    questionEn: "How do I care for my pillow?",
    questionTh: "ฉันจะดูแลหมอนของฉันได้อย่างไร?",
    answerEn:
      "Most of our pillows are machine washable. Use cold water and mild detergent. Air dry completely before use. Check the care tag on your specific product for detailed instructions.",
    answerTh:
      "หมอนส่วนใหญ่ของเราสามารถซักเครื่องได้ ใช้น้ำเย็นและสารซักฟอกอ่อน ตากให้แห้งสมบูรณ์ก่อนใช้ ตรวจสอบป้ายดูแลในสินค้าของคุณเพื่อดูคำแนะนำโดยละเอียด",
  },
  {
    id: 8,
    category: "Care",
    questionEn: "How often should I replace my pillow?",
    questionTh: "ฉันควรเปลี่ยนหมอนบ่อยแค่ไหน?",
    answerEn:
      "Pillows typically last 1-2 years with proper care. If you notice lumping, loss of shape, or persistent odor, it's time for a replacement.",
    answerTh:
      "หมอนมักจะใช้ได้ 1-2 ปีด้วยการดูแลที่เหมาะสม หากคุณสังเกตเห็นการเกาะกลุ่ม การสูญเสียรูปร่าง หรือกลิ่นคงที่ ถึงเวลาเปลี่ยนแล้ว",
  },
  {
    id: 9,
    category: "Payment",
    questionEn: "What payment methods do you accept?",
    questionTh: "คุณยอมรับวิธีการชำระเงินใด?",
    answerEn:
      "We accept credit cards, debit cards, and bank transfers. We also offer installment payment options through selected financial partners.",
    answerTh:
      "เรายอมรับบัตรเครดิต บัตรเดบิต และการโอนเงินธนาคาร เรายังมีตัวเลือกการชำระเงินแบบผ่อนชำระผ่านพันธมิตรทางการเงินที่เลือก",
  },
  {
    id: 10,
    category: "General",
    questionEn: "Do you offer bulk orders or wholesale pricing?",
    questionTh: "คุณมีการสั่งซื้อจำนวนมากหรือราคาส่งหรือไม่?",
    answerEn:
      "Yes! We offer special pricing for bulk orders and wholesale customers. Please contact our sales team for a quote.",
    answerTh:
      "ใช่! เรามีราคาพิเศษสำหรับการสั่งซื้อจำนวนมากและลูกค้าส่ง โปรดติดต่อทีมขายของเราเพื่อขอใบเสนอราคา",
  },
];

export default function FAQ() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [, navigate] = useLocation();
  const { language, t } = useLanguage();

  const categories = [
    "All",
    ...Array.from(new Set(faqItems.map((item) => item.category))),
  ];

  const filteredItems =
    selectedCategory === "All"
      ? faqItems
      : faqItems.filter((item) => item.category === selectedCategory);

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const getCategoryLabel = (category: string) => {
    const categoryMap: { [key: string]: string } = {
      All: t("faq.all"),
      Products: t("faq.products"),
      Shipping: t("faq.shipping"),
      Returns: t("faq.returns"),
      Care: t("faq.care"),
      Payment: t("faq.payment"),
      General: t("faq.general"),
    };
    return categoryMap[category] || category;
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <div className="flex-1">
        {/* Header Section */}
        <section className="bg-secondary py-12 md:py-16">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 tracking-tight">
              {t("faq.title")}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              {t("faq.subtitle")}
            </p>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              {/* Category Filter */}
              <div className="mb-12">
                <h2 className="text-lg font-semibold text-foreground mb-4">
                  {t("faq.filterByCategory")}
                </h2>
                <div className="flex flex-wrap gap-3">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-6 py-2 rounded font-medium transition-all ${
                        selectedCategory === category
                          ? "bg-foreground text-white"
                          : "bg-secondary text-foreground hover:bg-foreground/10"
                      }`}
                    >
                      {getCategoryLabel(category)}
                    </button>
                  ))}
                </div>
              </div>

              {/* FAQ Items */}
              <div className="space-y-4">
                {filteredItems.map((item) => (
                  <div
                    key={item.id}
                    className="border border-border rounded overflow-hidden"
                  >
                    <button
                      onClick={() => toggleExpand(item.id)}
                      className="w-full px-6 py-4 flex items-center justify-between hover:bg-secondary transition-colors text-left"
                    >
                      <div className="flex-1">
                        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                          {item.category}
                        </span>
                        <h3 className="text-lg font-semibold text-foreground mt-1">
                          {language === "en"
                            ? item.questionEn
                            : item.questionTh}
                        </h3>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-foreground transition-transform flex-shrink-0 ml-4 ${
                          expandedId === item.id ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {expandedId === item.id && (
                      <div className="px-6 py-4 bg-secondary border-t border-border">
                        <p className="text-foreground leading-relaxed">
                          {language === "en" ? item.answerEn : item.answerTh}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* No Results */}
              {filteredItems.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-lg text-muted-foreground">
                    {t("faq.noQuestions")}
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="bg-foreground text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4 tracking-tight">
              {t("faq.didntFind")}
            </h2>
            <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
              {t("faq.didntFindDesc")}
            </p>
            <button
              onClick={() => navigate("/contact")}
              className="inline-block px-8 py-3 bg-white text-foreground font-medium rounded hover:bg-gray-100 transition-colors"
            >
              {t("faq.contactUs")}
            </button>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}

