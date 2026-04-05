import { ReactNode } from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Shirt, Footprints, ShoppingBag, Gift, MessageCircle, Truck, Shield, Star, Phone } from "lucide-react";
import { useLanguage } from "@/src/contexts/LanguageContext";
import heroImage from "@/src/assets/hero-image.jpg";

const CATEGORIES = [
  { name: "Apparel", icon: Shirt, descId: "Jaket, hoodie, dan pakaian berkualitas", descEn: "Jackets, hoodies, and quality clothing" },
  { name: "Sock", icon: Footprints, descId: "Kaos kaki nyaman untuk segala aktivitas", descEn: "Comfortable socks for every activity" },
  { name: "Bag", icon: ShoppingBag, descId: "Tas stylish untuk kebutuhan sehari-hari", descEn: "Stylish bags for everyday needs" },
  { name: "Suvenir", icon: Gift, descId: "Suvenir unik untuk kenang-kenangan", descEn: "Unique souvenirs for memorabilia" },
  { name: "T-shirt", icon: Shirt, descId: "Kaos premium dengan desain menarik", descEn: "Premium t-shirts with attractive designs" },
];

const SERVICES = [
  { icon: Truck, titleId: "Pengiriman Cepat", titleEn: "Fast Shipping", descId: "Pengiriman ke seluruh Indonesia dengan estimasi 2-5 hari kerja", descEn: "Shipping across Indonesia with 2-5 business days estimate" },
  { icon: Shield, titleId: "Garansi Produk", titleEn: "Product Guarantee", descId: "Jaminan kualitas produk dan pengembalian jika tidak sesuai", descEn: "Product quality guarantee and returns if not as described" },
  { icon: MessageCircle, titleId: "Konsultasi via WA", titleEn: "WA Consultation", descId: "Tanya langsung via WhatsApp untuk rekomendasi produk terbaik", descEn: "Ask directly via WhatsApp for the best product recommendations" },
  { icon: Star, titleId: "Produk Berkualitas", titleEn: "Quality Products", descId: "Bahan premium pilihan dengan Quality Control ketat", descEn: "Selected premium materials with strict Quality Control" },
];

export default function Home() {
  const { t, lang } = useLanguage();

  return (
    <div className="bg-background text-foreground min-h-screen">
      {/* Hero Section */}
      <section className="relative py-28 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="space-y-8"
            >
              <div className="inline-block px-4 py-1.5 bg-primary/10 border border-primary/30 rounded text-primary text-xs font-mono uppercase tracking-widest">
                {lang === "id" ? "Toko Online Terpercaya" : "Trusted Online Store"}
              </div>
              <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[0.95]">
                {lang === "id" ? "Katalog" : "Product"}
                <br />
                <span className="text-primary">{lang === "id" ? "Produk" : "Catalog"}</span>
                <br />
                {lang === "id" ? "Terlengkap." : "Complete."}
              </h1>
              <p className="max-w-lg text-muted-foreground text-lg leading-relaxed">
                {lang === "id"
                  ? "Temukan berbagai produk berkualitas mulai dari pakaian, kaos kaki, tas, suvenir, hingga kaos premium. Belanja mudah langsung via WhatsApp."
                  : "Discover quality products from clothing, socks, bags, souvenirs, to premium t-shirts. Easy shopping directly via WhatsApp."}
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Link
                  to="/products"
                  className="bg-primary text-primary-foreground px-8 py-4 font-bold hover:opacity-90 transition-opacity flex items-center gap-2 text-sm uppercase tracking-wider"
                >
                  {lang === "id" ? "Lihat Produk" : "View Products"} <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="border border-border text-foreground px-8 py-4 font-bold hover:border-primary hover:text-primary transition-colors flex items-center gap-2 text-sm uppercase tracking-wider"
                >
                  <Phone className="w-4 h-4" /> {lang === "id" ? "Hubungi Kami" : "Contact Us"}
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden lg:block"
            >
              <img
                src={heroImage}
                alt="Product Catalog"
                width={1920}
                height={1080}
                className="w-full h-auto rounded-lg shadow-2xl border border-border"
              />
            </motion.div>
          </div>
        </div>

        <div className="absolute inset-0 -z-10 opacity-[0.04]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      </section>

      {/* Product Categories */}
      <section className="border-t border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="space-y-16">
            <div className="space-y-3">
              <p className="text-primary font-mono text-sm uppercase tracking-widest">
                {lang === "id" ? "Kategori Produk" : "Product Categories"}
              </p>
              <h2 className="text-3xl md:text-4xl font-black tracking-tight">
                {lang === "id" ? "Temukan yang Kamu Butuhkan" : "Find What You Need"}
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {CATEGORIES.map((cat, i) => (
                <motion.div
                  key={cat.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    to={`/products?category=${cat.name}`}
                    className="block bg-muted/50 border border-border p-8 hover:border-primary/50 hover:bg-muted transition-all group space-y-4"
                  >
                    <cat.icon className="w-8 h-8 text-primary" />
                    <h3 className="text-lg font-bold group-hover:text-primary transition-colors">{cat.name}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {lang === "id" ? cat.descId : cat.descEn}
                    </p>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="border-t border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="space-y-16">
            <div className="space-y-3">
              <p className="text-primary font-mono text-sm uppercase tracking-widest">
                {lang === "id" ? "Layanan Kami" : "Our Services"}
              </p>
              <h2 className="text-3xl md:text-4xl font-black tracking-tight">
                {lang === "id" ? "Kenapa Belanja di Sini?" : "Why Shop Here?"}
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-px bg-border">
              {SERVICES.map((svc) => (
                <motion.div
                  key={svc.titleId}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="bg-background p-10 space-y-4"
                >
                  <svc.icon className="w-6 h-6 text-primary" />
                  <h3 className="text-lg font-bold">{lang === "id" ? svc.titleId : svc.titleEn}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{lang === "id" ? svc.descId : svc.descEn}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center space-y-6">
          <h2 className="text-3xl font-black tracking-tight">
            {lang === "id" ? "Tertarik? Yuk Belanja Sekarang!" : "Interested? Start Shopping Now!"}
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            {lang === "id"
              ? "Lihat katalog lengkap kami atau hubungi langsung via WhatsApp untuk konsultasi."
              : "Browse our full catalog or contact us directly via WhatsApp for consultation."}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-10 py-4 font-bold hover:opacity-90 transition-opacity text-sm uppercase tracking-wider"
            >
              {lang === "id" ? "Lihat Produk" : "View Products"} <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://api.whatsapp.com/send/?phone=6282245767700&text=Halo%2C%20saya%20tertarik%20dengan%20produk%20Anda"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[hsl(142,70%,45%)] text-white px-10 py-4 font-bold hover:bg-[hsl(142,70%,40%)] transition-colors text-sm uppercase tracking-wider"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
