import { useState } from "react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { ShoppingCart, Star } from "lucide-react";

interface Product {
  id: number;
  nameEn: string;
  nameTh: string;
  price: number;
  category: string;
  descriptionEn: string;
  descriptionTh: string;
  detailsEn: string;
  detailsTh: string;
  rating: number;
  reviews: number;
}

const products: Product[] = [
  {
    id: 1,
    nameEn: "BB Pillow Standard",
    nameTh: "หมอน BB Pillow Standard",
    price: 120,
    category: "Pillow",
    descriptionEn: "Soft and supportive pillow for everyday comfort",
    descriptionTh: "หมอนนุ่มและให้การรองรับสำหรับความสบายในแต่วัน",
    detailsEn:
      "Made from premium polyester, this pillow provides excellent support for all sleep positions. Anti-dust mite, washable, and hypoallergenic.",
    detailsTh:
      "ทำจากโพลีเอสเตอร์พรีเมียม หมอนนี้ให้การรองรับที่ยอดเยี่ยมสำหรับท่านอนทั้งหมด ป้องกันไรฝุ่น สามารถซักได้ และไม่ก่อให้เกิดภูมิแพ้",
    rating: 4.5,
    reviews: 128,
  },
  {
    id: 2,
    nameEn: "Down Pillow Premium",
    nameTh: "หมอนขนเป็ด Premium",
    price: 450,
    category: "Pillow",
    descriptionEn: "Premium down pillow for ultimate softness",
    descriptionTh: "หมอนขนเป็ดพรีเมียมสำหรับความนุ่มสูงสุด",
    detailsEn:
      "Filled with 100% natural down, this pillow offers the ultimate in comfort and luxury. Perfect for side sleepers and those who prefer a softer feel.",
    detailsTh:
      "บรรจุด้วยขนเป็ด 100% ธรรมชาติ หมอนนี้ให้ความสบายและความหรูหราสูงสุด เหมาะสำหรับผู้นอนตะแคงและผู้ที่ชอบความนุ่ม",
    rating: 4.8,
    reviews: 95,
  },
  {
    id: 3,
    nameEn: "Foam Mattress Comfort",
    nameTh: "ที่นอนโฟม Comfort",
    price: 1500,
    category: "Mattress",
    descriptionEn: "Supportive foam mattress for better sleep",
    descriptionTh: "ที่นอนโฟมให้การรองรับสำหรับการนอนที่ดีขึ้น",
    detailsEn:
      "High-density foam provides excellent support and comfort. Designed to reduce pressure points and improve sleep quality. Available in multiple sizes.",
    detailsTh:
      "โฟมความหนาแน่นสูงให้การรองรับและความสบายที่ยอดเยี่ยม ออกแบบมาเพื่อลดจุดกดดันและปรับปรุงคุณภาพการนอน มีหลายขนาด",
    rating: 4.6,
    reviews: 87,
  },
  {
    id: 4,
    nameEn: "Bed Sheet Set",
    nameTh: "ชุดผ้าปูที่นอน",
    price: 250,
    category: "Bedding",
    descriptionEn: "Breathable and durable bed sheets",
    descriptionTh: "ผ้าปูที่นอนระบายอากาศและทนทาน",
    detailsEn:
      "100% cotton bed sheets that are soft, breathable, and durable. Machine washable and easy to care for. Comes in standard and queen sizes.",
    detailsTh:
      "ผ้าปูที่นอนฝ้าย 100% นุ่ม ระบายอากาศ และทนทาน สามารถซักเครื่องได้และง่ายต่อการดูแล มีขนาดมาตรฐานและควีนไซส์",
    rating: 4.4,
    reviews: 156,
  },
  {
    id: 5,
    nameEn: "Memory Foam Pillow",
    nameTh: "หมอน Memory Foam",
    price: 350,
    category: "Pillow",
    descriptionEn: "Contouring memory foam for neck support",
    descriptionTh: "โฟมหน่วยความจำที่ปรับตัวสำหรับการรองรับคอ",
    detailsEn:
      "Contours to your head and neck for personalized support. Helps reduce neck pain and improves sleep quality. Cooling gel technology keeps you comfortable.",
    detailsTh:
      "ปรับตัวตามหัวและคอของคุณเพื่อการรองรับส่วนตัว ช่วยลดปวดคอและปรับปรุงคุณภาพการนอน เทคโนโลยีเจลเย็นช่วยให้คุณสบาย",
    rating: 4.7,
    reviews: 112,
  },
  {
    id: 6,
    nameEn: "Weighted Blanket",
    nameTh: "ผ้าห่มถ่วงน้ำหนัก",
    price: 800,
    category: "Bedding",
    descriptionEn: "Calming weighted blanket for better sleep",
    descriptionTh: "ผ้าห่มถ่วงน้ำหนักสำหรับการนอนที่ดีขึ้น",
    detailsEn:
      "Filled with glass beads for gentle pressure. Helps reduce anxiety and promotes deeper sleep. Available in multiple weights.",
    detailsTh:
      "บรรจุด้วยลูกปัดแก้วเพื่อความกดดันที่อ่อนโยน ช่วยลดความวิตกกังวลและส่งเสริมการนอนลึกขึ้น มีหลายน้ำหนัก",
    rating: 4.5,
    reviews: 78,
  },
  {
    id: 7,
    nameEn: "Bamboo Pillow",
    nameTh: "หมอนไม้ไผ่",
    price: 280,
    category: "Pillow",
    descriptionEn: "Eco-friendly bamboo pillow with cooling gel",
    descriptionTh: "หมอนไม้ไผ่ที่เป็นมิตรต่อสิ่งแวดล้อมพร้อมเจลเย็น",
    detailsEn:
      "Made from sustainable bamboo with cooling gel technology. Hypoallergenic, breathable, and environmentally friendly.",
    detailsTh:
      "ทำจากไม้ไผ่ที่ยั่งยืนพร้อมเทคโนโลยีเจลเย็น ไม่ก่อให้เกิดภูมิแพ้ ระบายอากาศ และเป็นมิตรต่อสิ่งแวดล้อม",
    rating: 4.6,
    reviews: 92,
  },
  {
    id: 8,
    nameEn: "Latex Mattress Topper",
    nameTh: "ท็อปเปอร์ที่นอนยางธรรมชาติ",
    price: 600,
    category: "Mattress",
    descriptionEn: "Natural latex topper for added comfort",
    descriptionTh: "ท็อปเปอร์ยางธรรมชาติสำหรับความสบายเพิ่มเติม",
    detailsEn:
      "100% natural latex provides excellent support and comfort. Hypoallergenic and resistant to dust mites. Extends mattress life.",
    detailsTh:
      "ยางธรรมชาติ 100% ให้การรองรับและความสบายที่ยอดเยี่ยม ไม่ก่อให้เกิดภูมิแพ้และต้านทานไรฝุ่น ขยายอายุของที่นอน",
    rating: 4.5,
    reviews: 64,
  },
];

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const { language, t } = useLanguage();

  const categories = [
    "All",
    "Pillow",
    "Mattress",
    "Bedding",
  ];

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const getCategoryLabel = (category: string) => {
    const categoryMap: { [key: string]: string } = {
      All: t("products.all"),
      Pillow: t("products.pillow"),
      Mattress: t("products.mattress"),
      Bedding: t("products.bedding"),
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
              {t("products.title")}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              {t("products.subtitle")}
            </p>
          </div>
        </section>

        {/* Products Section */}
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            {/* Category Filter */}
            <div className="mb-12">
              <h2 className="text-lg font-semibold text-foreground mb-4">
                {t("products.filterByCategory")}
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

            {/* Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-white border border-border rounded overflow-hidden hover:shadow-lg transition-shadow group"
                >
                  {/* Product Image */}
                  <div className="aspect-square bg-secondary flex items-center justify-center text-5xl group-hover:scale-105 transition-transform">
                    🛏️
                  </div>

                  {/* Product Info */}
                  <div className="p-6">
                    <div className="mb-3">
                      <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                        {product.category}
                      </span>
                      <h3 className="font-semibold text-foreground mt-2 line-clamp-2">
                        {language === "en" ? product.nameEn : product.nameTh}
                      </h3>
                    </div>

                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(product.rating)
                                ? "fill-foreground text-foreground"
                                : "text-border"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-muted-foreground">
                        ({product.reviews})
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {language === "en"
                        ? product.descriptionEn
                        : product.descriptionTh}
                    </p>

                    {/* Price and Button */}
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-foreground">
                        ฿{product.price.toLocaleString()}
                      </span>
                      <Button
                        size="sm"
                        className="bg-foreground hover:bg-foreground/90 text-white"
                      >
                        <ShoppingCart className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* No Products Message */}
            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-lg text-muted-foreground">
                  {t("products.noProducts")}
                </p>
              </div>
            )}
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}

