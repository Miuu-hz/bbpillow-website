import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { CheckCircle, Users, Award, Globe } from "lucide-react";
import { useLocation } from "wouter";

export default function About() {
  const [, navigate] = useLocation();
  const { t } = useLanguage();

  const values = [
    {
      icon: Award,
      titleKey: "about.qualityFirst",
      descKey: "about.qualityFirstDesc",
    },
    {
      icon: Users,
      titleKey: "about.customerFocused",
      descKey: "about.customerFocusedDesc",
    },
    {
      icon: Globe,
      titleKey: "about.madeInThailand",
      descKey: "about.madeInThailandDesc",
    },
  ];

  const timeline = [
    {
      year: "2015",
      titleKey: "about.founded",
      descKey: "about.foundedDesc",
    },
    {
      year: "2017",
      titleKey: "about.expandedProductLine",
      descKey: "about.expandedProductLineDesc",
    },
    {
      year: "2020",
      titleKey: "about.onlinePresence",
      descKey: "about.onlinePresenceDesc",
    },
    {
      year: "2024",
      titleKey: "about.newWebsite",
      descKey: "about.newWebsiteDesc",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <div className="flex-1">
        {/* Header Section */}
        <section className="bg-secondary py-12 md:py-16">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 tracking-tight">
              {t("about.title")}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              {t("about.subtitle")}
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6 tracking-tight">
                  {t("about.ourStory")}
                </h2>
                <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
                  {t("about.storyText1")}
                </p>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  {t("about.storyText2")}
                </p>
                <Button
                  onClick={() => navigate("/products")}
                  className="bg-foreground hover:bg-foreground/90 text-white"
                >
                  {t("about.shopProducts")}
                </Button>
              </div>

              {/* Right Visual */}
              <div className="flex justify-center">
                <div className="w-full max-w-sm aspect-square bg-secondary rounded flex items-center justify-center text-6xl">
                  🏭
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="bg-secondary py-16 md:py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-foreground text-center mb-12 tracking-tight">
              {t("about.ourValues")}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <div key={index} className="bg-white p-8 rounded">
                    <Icon className="w-12 h-12 text-foreground mb-4" />
                    <h3 className="text-xl font-semibold text-foreground mb-3">
                      {t(value.titleKey)}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {t(value.descKey)}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-foreground text-center mb-12 tracking-tight">
              {t("about.ourJourney")}
            </h2>
            <div className="space-y-8">
              {timeline.map((item, index) => (
                <div key={index} className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 bg-foreground rounded-full flex items-center justify-center text-white font-bold">
                      {index + 1}
                    </div>
                    {index < timeline.length - 1 && (
                      <div className="w-1 h-16 bg-border mt-2" />
                    )}
                  </div>
                  <div className="pb-8">
                    <h3 className="text-2xl font-bold text-foreground mb-2">
                      {item.year}
                    </h3>
                    <h4 className="text-lg font-semibold text-foreground mb-2">
                      {t(item.titleKey)}
                    </h4>
                    <p className="text-muted-foreground">{t(item.descKey)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-foreground text-white py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold mb-2">10K+</div>
                <p className="text-lg opacity-90">
                  {t("about.happyCustomers")}
                </p>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">8</div>
                <p className="text-lg opacity-90">
                  {t("about.yearsInBusiness")}
                </p>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">50+</div>
                <p className="text-lg opacity-90">
                  {t("about.productVarieties")}
                </p>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">100%</div>
                <p className="text-lg opacity-90">
                  {t("about.qualityGuarantee")}
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}

