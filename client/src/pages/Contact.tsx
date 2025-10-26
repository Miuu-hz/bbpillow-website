import { useState } from "react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const { t } = useLanguage();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSubmitted(false), 3000);
  };

  const contactInfo = [
    {
      icon: Phone,
      titleKey: "contact.phone",
      value: "+66 (0) XX-XXX-XXXX",
      link: "tel:+66XXXXXXXXXX",
    },
    {
      icon: Mail,
      titleKey: "contact.email",
      value: "info@bbpillow.com",
      link: "mailto:info@bbpillow.com",
    },
    {
      icon: MapPin,
      titleKey: "contact.address",
      value: "Bangkok, Thailand",
      link: "#",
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
              {t("contact.title")}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              {t("contact.subtitle")}
            </p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
              {/* Contact Info Cards */}
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <a
                    key={index}
                    href={info.link}
                    className="bg-secondary p-8 rounded hover:shadow-lg transition-shadow"
                  >
                    <Icon className="w-8 h-8 text-foreground mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {t(info.titleKey)}
                    </h3>
                    <p className="text-muted-foreground">{info.value}</p>
                  </a>
                );
              })}
            </div>

            {/* Contact Form */}
            <div className="max-w-2xl mx-auto">
              <div className="bg-secondary p-8 md:p-12 rounded">
                <h2 className="text-2xl font-bold text-foreground mb-8 tracking-tight">
                  {t("contact.sendMessage")}
                </h2>

                {submitted && (
                  <div className="mb-6 p-4 bg-foreground/10 border border-foreground text-foreground rounded">
                    ✓ {t("contact.thankYou")}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Field */}
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      {t("contact.fullName")}
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-border rounded bg-white text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-foreground/50"
                      placeholder={t("contact.yourName")}
                    />
                  </div>

                  {/* Email Field */}
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      {t("contact.emailAddress")}
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-border rounded bg-white text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-foreground/50"
                      placeholder={t("contact.yourEmail")}
                    />
                  </div>

                  {/* Subject Field */}
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      {t("contact.subject")}
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-border rounded bg-white text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-foreground/50"
                      placeholder={t("contact.whatAbout")}
                    />
                  </div>

                  {/* Message Field */}
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      {t("contact.message")}
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 border border-border rounded bg-white text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-foreground/50 resize-none"
                      placeholder={t("contact.tellMore")}
                    />
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    className="w-full bg-foreground hover:bg-foreground/90 text-white py-3"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    {t("contact.sendBtn")}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Business Hours Section */}
        <section className="bg-secondary py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <h2 className="text-2xl font-bold text-foreground mb-8 text-center tracking-tight">
                {t("contact.businessHours")}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded">
                  <h3 className="font-semibold text-foreground mb-3">
                    {t("contact.weekdays")}
                  </h3>
                  <p className="text-muted-foreground whitespace-pre-line">
                    {t("contact.weekdaysTime")}
                  </p>
                </div>
                <div className="bg-white p-6 rounded">
                  <h3 className="font-semibold text-foreground mb-3">
                    {t("contact.weekends")}
                  </h3>
                  <p className="text-muted-foreground whitespace-pre-line">
                    {t("contact.weekendsTime")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}

