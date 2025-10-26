import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { ArrowRight } from "lucide-react";

interface Product {
  id: number;
  name: string;
  nameEn: string;
  price: number;
  description: string;
  descriptionEn: string;
}

const featuredProducts: Product[] = [
  {
    id: 1,
    nameEn: "BB Pillow Standard",
    name: "หมอน BB Pillow Standard",
    price: 120,
    descriptionEn: "Soft and supportive pillow",
    description: "หมอนนุ่มและให้การรองรับ",
  },
  {
    id: 2,
    nameEn: "Down Pillow Premium",
    name: "หมอนขนเป็ด Premium",
    price: 450,
    descriptionEn: "Premium down pillow",
    description: "หมอนขนเป็ดพรีเมียม",
  },
  {
    id: 3,
    nameEn: "Foam Mattress",
    name: "ที่นอนโฟม",
    price: 1500,
    descriptionEn: "Supportive foam mattress",
    description: "ที่นอนโฟมให้การรองรับ",
  },
  {
    id: 4,
    nameEn: "Bed Sheet Set",
    name: "ชุดผ้าปูที่นอน",
    price: 250,
    descriptionEn: "Breathable bed sheets",
    description: "ผ้าปูที่นอนระบายอากาศ",
  },
];

export default function Home() {
  const [, navigate] = useLocation();
  const { language, t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <div className="flex-1">
        {/* Hero Section */}
        <section className="py-16 md:py-24 lg:py-32">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div>
                <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight tracking-tight">
                  {t("home.title")}
                </h1>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  {t("home.subtitle")}
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    onClick={() => navigate("/sleep-quiz")}
                    className="bg-foreground hover:bg-foreground/90 text-white"
                  >
                    {t("home.findPillow")}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                  <Button
                    onClick={() => navigate("/products")}
                    variant="outline"
                    className="border-foreground text-foreground hover:bg-foreground/10"
                  >
                    {t("home.viewProducts")}
                  </Button>
                </div>
              </div>

              {/* Right Visual */}
              <div className="flex justify-center">
                <div className="w-full max-w-sm aspect-square bg-secondary rounded flex items-center justify-center text-6xl">
                  🛏️
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Products Section */}
        <section className="bg-secondary py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center mb-12">
              <div>
                <h2 className="text-3xl font-bold text-foreground tracking-tight">
                  {t("home.featuredProducts")}
                </h2>
                <p className="text-muted-foreground mt-2">
                  {t("home.mostPopular")}
                </p>
              </div>
              <button
                onClick={() => navigate("/products")}
                className="hidden md:flex items-center gap-2 text-foreground font-medium hover:opacity-70 transition-opacity"
              >
                {t("home.viewAll")}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded overflow-hidden hover:shadow-lg transition-shadow group"
                >
                  <div className="aspect-square bg-white flex items-center justify-center text-5xl group-hover:scale-105 transition-transform">
                    🛏️
                  </div>
                  <div className="p-6">
                    <h3 className="font-semibold text-foreground mb-2 line-clamp-2">
                      {language === "en" ? product.nameEn : product.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {language === "en"
                        ? product.descriptionEn
                        : product.description}
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-foreground">
                        ฿{product.price.toLocaleString()}
                      </span>
                      <button
                        onClick={() => navigate("/products")}
                        className="text-sm font-medium text-foreground hover:opacity-70 transition-opacity"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="md:hidden mt-8 text-center">
              <Button
                onClick={() => navigate("/products")}
                className="bg-foreground hover:bg-foreground/90 text-white"
              >
                {t("home.viewAll")}
              </Button>
            </div>
          </div>
        </section>

        {/* Sleep Quiz CTA Section */}
        <section className="bg-foreground text-white py-16 md:py-20">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">
              {t("home.findPerfectPillow")}
            </h2>
            <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
              {t("home.findPerfectPillowDesc")}
            </p>
            <Button
              onClick={() => navigate("/sleep-quiz")}
              className="bg-white hover:bg-gray-100 text-foreground"
            >
              {t("home.startQuiz")}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}

