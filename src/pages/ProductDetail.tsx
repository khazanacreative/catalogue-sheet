import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { productSheetsService, Product } from "@/src/services/productSheets";
import { Loader2, ArrowLeft, Tag, Package } from "lucide-react";
import { motion } from "motion/react";
import { useLanguage } from "@/src/contexts/LanguageContext";
import MarkdownContent from "@/src/components/MarkdownContent";

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { t } = useLanguage();

  useEffect(() => {
    async function fetchProduct() {
      if (!slug) return;
      try {
        const data = await productSheetsService.getProductBySlug(slug);
        setProduct(data);
      } catch (err) {
        setError("Product not found.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [slug]);

  const formatPrice = (price: string) => {
    const num = parseFloat(price);
    if (isNaN(num)) return price;
    return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(num);
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-background">
        <Loader2 className="w-10 h-10 text-primary animate-spin" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="bg-background min-h-[60vh] flex items-center justify-center px-4">
        <div className="text-center space-y-4">
          <p className="text-destructive font-medium">{error || "Product not found"}</p>
          <Link to="/products" className="inline-block text-primary hover:opacity-80 font-bold text-sm uppercase tracking-wider">
            ← {t.back}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen text-foreground">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
      >
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-10 font-mono text-sm uppercase tracking-wider"
        >
          <ArrowLeft className="w-4 h-4" /> {t.back}
        </Link>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Image */}
          {product.image_url && (
            <div className="aspect-square overflow-hidden rounded-lg border border-border">
              <img
                src={product.image_url}
                alt={product.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          )}

          {/* Info */}
          <div className="space-y-6">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground font-mono uppercase tracking-wider border border-border rounded px-2.5 py-1">
                <Tag className="w-3 h-3" />
                {product.category}
              </span>
              <h1 className="text-3xl md:text-4xl font-black tracking-tight">
                {product.name}
              </h1>
            </div>

            <p className="text-3xl text-primary font-black">
              {formatPrice(product.price)}
            </p>

            {product.stock && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground font-mono">
                <Package className="w-4 h-4" />
                Stock: {product.stock}
              </div>
            )}

            <div className="border-t border-border pt-6">
              <h3 className="font-bold text-sm uppercase tracking-wider text-muted-foreground mb-4">
                {t.productDescription}
              </h3>
              <MarkdownContent content={product.description} />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
