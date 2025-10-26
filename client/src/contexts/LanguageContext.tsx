import React, { createContext, useContext, useState, ReactNode } from "react";

type Language = "en" | "th";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({
  children,
}) => {
  const [language, setLanguage] = useState<Language>("en");

  const t = (key: string): string => {
    const keys = key.split(".");
    let value: any = translations[language];

    for (const k of keys) {
      if (value && typeof value === "object" && k in value) {
        value = value[k];
      } else {
        return key; // Return key if translation not found
      }
    }

    return typeof value === "string" ? value : key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

// Translation object
const translations = {
  en: {
    nav: {
      home: "Home",
      products: "Products",
      sleepQuiz: "Sleep Quiz",
      about: "About",
      contact: "Contact",
      faq: "FAQ",
    },
    home: {
      title: "Sleep Better, Live Better",
      subtitle:
        "Quality bedding for first jobbers. Affordable comfort that doesn't compromise on quality.",
      findPillow: "Find Your Pillow",
      viewProducts: "View Products",
      featuredProducts: "Featured Products",
      mostPopular: "Our most popular bedding items",
      viewAll: "View All",
      findPerfectPillow: "Find Your Perfect Pillow",
      findPerfectPillowDesc:
        "Take our Sleep Quiz to discover which pillow is perfect for your sleep style and needs.",
      startQuiz: "Start Quiz",
    },
    products: {
      title: "Our Products",
      subtitle:
        "Discover our complete range of quality bedding products designed for comfort and affordability.",
      filterByCategory: "Filter by Category",
      all: "All",
      pillow: "Pillow",
      mattress: "Mattress",
      bedding: "Bedding",
      noProducts: "No products found in this category.",
    },
    about: {
      title: "About BB Pillow",
      subtitle:
        "Quality bedding for first jobbers. Affordable comfort that doesn't compromise on quality.",
      ourStory: "Our Story",
      storyText1:
        "BB Pillow was founded with a simple mission: to provide high-quality bedding products at prices that first jobbers can afford. We understand the challenges of starting your career and building your own space.",
      storyText2:
        "Starting from a small workshop in Bangkok, we've grown into a trusted brand known for quality, affordability, and excellent customer service. Today, we're proud to serve thousands of satisfied customers across Thailand.",
      shopProducts: "Shop Our Products",
      ourValues: "Our Values",
      qualityFirst: "Quality First",
      qualityFirstDesc:
        "We never compromise on the quality of our products. Every item is carefully crafted and tested.",
      customerFocused: "Customer Focused",
      customerFocusedDesc:
        "Your comfort and satisfaction are our top priorities. We listen to your feedback and improve constantly.",
      madeInThailand: "Made in Thailand",
      madeInThailandDesc:
        "Proudly manufactured in Thailand with sustainable practices and fair labor standards.",
      ourJourney: "Our Journey",
      founded: "Founded",
      foundedDesc:
        "BB Pillow was founded with a mission to provide quality bedding at affordable prices.",
      expandedProductLine: "Expanded Product Line",
      expandedProductLineDesc:
        "We expanded our product range to include mattresses, sheets, and other bedding essentials.",
      onlinePresence: "Online Presence",
      onlinePresenceDesc:
        "Launched our online store to reach customers across Thailand and beyond.",
      newWebsite: "New Website",
      newWebsiteDesc:
        "Redesigned our website to provide a better shopping experience for our customers.",
      happyCustomers: "Happy Customers",
      yearsInBusiness: "Years in Business",
      productVarieties: "Product Varieties",
      qualityGuarantee: "Quality Guarantee",
    },
    contact: {
      title: "Contact Us",
      subtitle:
        "Have questions? We'd love to hear from you. Get in touch with our team.",
      phone: "Phone",
      email: "Email",
      address: "Address",
      sendMessage: "Send us a Message",
      fullName: "Full Name",
      yourName: "Your name",
      emailAddress: "Email Address",
      yourEmail: "your@email.com",
      subject: "Subject",
      whatAbout: "What is this about?",
      message: "Message",
      tellMore: "Tell us more about your inquiry...",
      sendBtn: "Send Message",
      thankYou: "Thank you for your message! We'll get back to you soon.",
      businessHours: "Business Hours",
      weekdays: "Weekdays",
      weekdaysTime: "Monday - Friday\n9:00 AM - 6:00 PM",
      weekends: "Weekends",
      weekendsTime: "Saturday - Sunday\n10:00 AM - 4:00 PM",
    },
    faq: {
      title: "Frequently Asked Questions",
      subtitle:
        "Find answers to common questions about our products, shipping, returns, and more.",
      filterByCategory: "Filter by Category",
      all: "All",
      products: "Products",
      shipping: "Shipping",
      returns: "Returns",
      care: "Care",
      payment: "Payment",
      general: "General",
      noQuestions: "No questions found in this category.",
      didntFind: "Didn't find your answer?",
      didntFindDesc:
        "Contact our customer service team. We're here to help!",
      contactUs: "Contact Us",
    },
    sleepQuiz: {
      title: "Find Your Perfect Pillow",
      question1: "What's your primary sleep position?",
      backSleeper: "Back sleeper",
      sideSleeper: "Side sleeper",
      stomachSleeper: "Stomach sleeper",
      mixedSleeper: "I move around a lot",
      question2: "What pillow feel do you prefer?",
      soft: "Soft and hugging",
      firm: "Firm and supportive",
      medium: "Medium firmness",
      question3: "Do you have any sleep issues?",
      neckPain: "Neck/shoulder pain",
      snoring: "Snoring",
      tooHot: "Get too hot",
      noIssues: "No specific issues",
      back: "Back",
      next: "Next",
      seeResults: "See Results",
      whyThisPillow: "Why this pillow?",
      recommendedProducts: "Recommended Products",
      retakeQuiz: "Retake Quiz",
      viewProducts: "View Products",
    },
    footer: {
      quickLinks: "Quick Links",
      followUs: "Follow Us",
      privacyPolicy: "Privacy Policy",
      termsOfService: "Terms of Service",
    },
  },
  th: {
    nav: {
      home: "หน้าแรก",
      products: "สินค้า",
      sleepQuiz: "ค้นหาเครื่องนอน",
      about: "เกี่ยวกับเรา",
      contact: "ติดต่อเรา",
      faq: "คำถามที่พบบ่อย",
    },
    home: {
      title: "นอนสบาย, ชีวิตดีขึ้น",
      subtitle:
        "เครื่องนอนคุณภาพสำหรับคนเริ่มงาน ความสบายที่เข้าถึงได้โดยไม่ประนีประนอมคุณภาพ",
      findPillow: "ค้นหาหมอนของคุณ",
      viewProducts: "ดูสินค้า",
      featuredProducts: "สินค้าแนะนำ",
      mostPopular: "สินค้าเครื่องนอนยอดนิยมของเรา",
      viewAll: "ดูทั้งหมด",
      findPerfectPillow: "ค้นหาหมอนที่เหมาะสมสำหรับคุณ",
      findPerfectPillowDesc:
        "ทำแบบทดสอบของเราเพื่อค้นหาหมอนที่เหมาะสมกับสไตล์การนอนและความต้องการของคุณ",
      startQuiz: "เริ่มแบบทดสอบ",
    },
    products: {
      title: "สินค้าของเรา",
      subtitle:
        "ค้นพบสินค้าเครื่องนอนคุณภาพที่ออกแบบมาเพื่อความสบายและความเข้าถึงได้",
      filterByCategory: "กรองตามหมวดหมู่",
      all: "ทั้งหมด",
      pillow: "หมอน",
      mattress: "ที่นอน",
      bedding: "เครื่องนอน",
      noProducts: "ไม่พบสินค้าในหมวดหมู่นี้",
    },
    about: {
      title: "เกี่ยวกับ BB Pillow",
      subtitle:
        "เครื่องนอนคุณภาพสำหรับคนเริ่มงาน ความสบายที่เข้าถึงได้โดยไม่ประนีประนอมคุณภาพ",
      ourStory: "เรื่องราวของเรา",
      storyText1:
        "BB Pillow ก่อตั้งขึ้นด้วยพันธกิจง่ายๆ คือการจัดหาเครื่องนอนคุณภาพสูงในราคาที่คนเริ่มงานสามารถซื้อได้ เราเข้าใจความท้าทายในการเริ่มอาชีพและสร้างพื้นที่ของตัวเอง",
      storyText2:
        "เริ่มจากโรงงานเล็กๆ ในกรุงเทพ เราได้เติบโตเป็นแบรนด์ที่เชื่อถือได้ซึ่งเป็นที่รู้จักในด้านคุณภาพ ความเข้าถึงได้ และบริการลูกค้าที่ยอดเยี่ยม วันนี้ เราภูมิใจที่ได้รับใจลูกค้าหลายพันคนทั่วประเทศไทย",
      shopProducts: "ช้อปสินค้า",
      ourValues: "ค่านิยมของเรา",
      qualityFirst: "คุณภาพเป็นอันดับแรก",
      qualityFirstDesc:
        "เราไม่เคยประนีประนอมคุณภาพของสินค้า ทุกรายการได้รับการออกแบบและทดสอบอย่างระมัดระวัง",
      customerFocused: "เน้นลูกค้า",
      customerFocusedDesc:
        "ความสบายและความพึงพอใจของคุณเป็นลำดับความสำคัญสูงสุดของเรา เรารับฟังความคิดเห็นของคุณและปรับปรุงอย่างต่อเนื่อง",
      madeInThailand: "ผลิตในไทย",
      madeInThailandDesc:
        "ผลิตด้วยความภูมิใจในประเทศไทยด้วยแนวปฏิบัติที่ยั่งยืนและมาตรฐานแรงงานที่ยุติธรรม",
      ourJourney: "การเดินทางของเรา",
      founded: "ก่อตั้ง",
      foundedDesc:
        "BB Pillow ก่อตั้งขึ้นด้วยพันธกิจในการจัดหาเครื่องนอนคุณภาพในราคาที่เข้าถึงได้",
      expandedProductLine: "ขยายสายผลิตภัณฑ์",
      expandedProductLineDesc:
        "เราขยายสินค้าของเราเพื่อรวมถึงที่นอน ผ้าปูที่นอน และเครื่องนอนที่จำเป็นอื่นๆ",
      onlinePresence: "การมีอยู่ออนไลน์",
      onlinePresenceDesc:
        "เปิดตัวร้านค้าออนไลน์เพื่อเข้าถึงลูกค้าทั่วประเทศไทยและต่างประเทศ",
      newWebsite: "เว็บไซต์ใหม่",
      newWebsiteDesc:
        "ออกแบบเว็บไซต์ใหม่เพื่อให้ประสบการณ์ช้อปปิ้งที่ดีขึ้นสำหรับลูกค้า",
      happyCustomers: "ลูกค้าที่พอใจ",
      yearsInBusiness: "ปีในธุรกิจ",
      productVarieties: "ความหลากหลายของสินค้า",
      qualityGuarantee: "การรับประกันคุณภาพ",
    },
    contact: {
      title: "ติดต่อเรา",
      subtitle:
        "มีคำถามหรือไม่? เราอยากได้ยินจากคุณ ติดต่อทีมของเรา",
      phone: "โทรศัพท์",
      email: "อีเมล",
      address: "ที่อยู่",
      sendMessage: "ส่งข้อความให้เรา",
      fullName: "ชื่อเต็ม",
      yourName: "ชื่อของคุณ",
      emailAddress: "ที่อยู่อีเมล",
      yourEmail: "your@email.com",
      subject: "หัวข้อ",
      whatAbout: "เรื่องนี้เกี่ยวกับอะไร?",
      message: "ข้อความ",
      tellMore: "บอกเราเพิ่มเติมเกี่ยวกับคำถามของคุณ...",
      sendBtn: "ส่งข้อความ",
      thankYou: "ขอบคุณสำหรับข้อความของคุณ! เราจะติดต่อกลับในเร็วๆ นี้",
      businessHours: "เวลาทำการ",
      weekdays: "วันธรรมชาติ",
      weekdaysTime: "จันทร์ - ศุกร์\n9:00 น. - 6:00 น.",
      weekends: "วันหยุด",
      weekendsTime: "เสาร์ - อาทิตย์\n10:00 น. - 4:00 น.",
    },
    faq: {
      title: "คำถามที่พบบ่อย",
      subtitle:
        "ค้นหาคำตอบสำหรับคำถามทั่วไปเกี่ยวกับสินค้า การจัดส่ง การคืนสินค้า และอื่นๆ",
      filterByCategory: "กรองตามหมวดหมู่",
      all: "ทั้งหมด",
      products: "สินค้า",
      shipping: "การจัดส่ง",
      returns: "การคืนสินค้า",
      care: "การดูแล",
      payment: "การชำระเงิน",
      general: "ทั่วไป",
      noQuestions: "ไม่พบคำถามในหมวดหมู่นี้",
      didntFind: "ไม่พบคำตอบของคุณ?",
      didntFindDesc:
        "ติดต่อทีมบริการลูกค้าของเรา เราพร้อมช่วยเหลือ!",
      contactUs: "ติดต่อเรา",
    },
    sleepQuiz: {
      title: "ค้นหาหมอนที่เหมาะสมสำหรับคุณ",
      question1: "ท่านนอนหลักของคุณคืออะไร?",
      backSleeper: "นอนหงาย",
      sideSleeper: "นอนตะแคง",
      stomachSleeper: "นอนうつ",
      mixedSleeper: "ฉันเปลี่ยนท่านอนบ่อย",
      question2: "คุณชอบหมอนแบบไหน?",
      soft: "นุ่มและอ่อม",
      firm: "แข็งและให้การรองรับ",
      medium: "ความแข็งปานกลาง",
      question3: "คุณมีปัญหาการนอนหลับหรือไม่?",
      neckPain: "ปวดคอ/ไหล่",
      snoring: "นอนกรน",
      tooHot: "นอนแล้วร้อน",
      noIssues: "ไม่มีปัญหาเฉพาะ",
      back: "ย้อนกลับ",
      next: "ถัดไป",
      seeResults: "ดูผลลัพธ์",
      whyThisPillow: "ทำไมหมอนนี้?",
      recommendedProducts: "สินค้าแนะนำ",
      retakeQuiz: "ทำแบบทดสอบใหม่",
      viewProducts: "ดูสินค้า",
    },
    footer: {
      quickLinks: "ลิงก์ด่วน",
      followUs: "ติดตามเรา",
      privacyPolicy: "นโยบายความเป็นส่วนตัว",
      termsOfService: "เงื่อนไขการให้บริการ",
    },
  },
};

