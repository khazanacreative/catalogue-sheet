import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Link, useSearchParams } from "react-router-dom";
import { productSheetsService, Product } from "@/src/services/productSheets";
import { Loader2, Package, Tag } from "lucide-react";
import { useLanguage } from "@/src/contexts/LanguageContext";
import { cn } from "@/src/lib/utils";
import { CATALOG_ITEMS } from "@/src/data/catalogProducts";

const PRODUCTS_PER_PAGE = 9;

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchParams, setSearchParams] = useSearchParams();
  const { t } = useLanguage();

  const categories = productSheetsService.getCategories();
  const activeCategory = searchParams.get("category") || "";

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      setError(null);
      try {
        const data = await productSheetsService.getProducts(activeCategory || undefined);
        setProducts(data);
      } catch (err: any) {
        setError(err?.message || "Failed to load products.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
    setCurrentPage(1);
  }, [activeCategory]);

  const totalPages = Math.ceil(products.length / PRODUCTS_PER_PAGE);
  const paginatedProducts = products.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  );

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

  if (error) {
    return (
      <div className="bg-background min-h-[60vh] flex items-center justify-center px-4">
        <div className="max-w-2xl p-8 bg-destructive/10 text-destructive rounded border border-destructive/30 text-center">
          <p className="font-medium">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen text-foreground">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
        <header className="space-y-3">
          <p className="text-primary font-mono text-sm uppercase tracking-widest">
            <Package className="w-4 h-4 inline mr-2" />
            {t.products}
          </p>
          <h1 className="text-4xl font-black tracking-tight">{t.ourProducts}</h1>
          <p className="text-muted-foreground text-lg">{t.productsSubtitle}</p>
        </header>

        {/* Catalog highlight: ready + coming soon */}
        <section className="grid md:grid-cols-2 gap-px bg-border border border-border">
          <div className="bg-background p-6 space-y-4">
            <p className="text-[10px] uppercase tracking-[0.25em] text-primary">Ready</p>
            <h2 className="text-xl font-light tracking-tight">Produk Tersedia</h2>
            <ul className="space-y-2 text-sm">
              {CATALOG_ITEMS.filter((c) => c.status === "ready").map((c) => (
                <li key={c.name} className="flex items-center justify-between border-b border-border/50 pb-2">
                  <span>{c.name}</span>
                  <span className="text-[10px] uppercase tracking-wider text-muted-foreground">{c.category}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-background p-6 space-y-4">
            <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Coming Soon</p>
            <h2 className="text-xl font-light tracking-tight">Akan Release</h2>
            <ul className="space-y-2 text-sm">
              {CATALOG_ITEMS.filter((c) => c.status === "coming-soon").map((c) => (
                <li key={c.name} className="flex items-center justify-between border-b border-border/50 pb-2">
                  <span className="text-muted-foreground">{c.name}</span>
                  <span className="text-[10px] uppercase tracking-wider text-primary/70">Soon</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSearchParams({})}
            className={cn(
              "px-4 py-2 rounded border text-sm font-mono uppercase tracking-wider transition-colors",
              !activeCategory
                ? "bg-primary text-primary-foreground border-primary"
                : "border-border text-muted-foreground hover:text-primary hover:border-primary"
            )}
          >
            {t.allCategories}
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSearchParams({ category: cat })}
              className={cn(
                "px-4 py-2 rounded border text-sm font-mono uppercase tracking-wider transition-colors",
                activeCategory === cat
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-border text-muted-foreground hover:text-primary hover:border-primary"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {products.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            <Package className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>{t.noProducts}</p>
          </div>
        ) : (
          <>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
              {paginatedProducts.map((product, index) => (
                <motion.div
                  key={`${product.category}-${product.id}-${index}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.06 }}
                  className="bg-background flex flex-col"
                >
                  {product.image_url && (
                    <Link to={`/products/${product.slug}`} className="block aspect-square overflow-hidden">
                      <img
                        src={product.image_url}
                        alt={product.name}
                        loading="lazy"
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 opacity-80 hover:opacity-100"
                        referrerPolicy="no-referrer"
                      />
                    </Link>
                  )}
                  <div className="p-5 flex flex-col flex-1 space-y-3">
                    <span className="inline-flex items-center gap-1 text-xs text-muted-foreground font-mono uppercase tracking-wider">
                      <Tag className="w-3 h-3" />
                      {product.category}
                    </span>
                    <Link to={`/products/${product.slug}`}>
                      <h2 className="text-lg font-bold hover:text-primary transition-colors line-clamp-2">
                        {product.name}
                      </h2>
                    </Link>
                    <p className="text-muted-foreground text-sm line-clamp-2 flex-1">
                      {product.description.replace(/[#*_`>]/g, "").slice(0, 120)}
                    </p>
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-primary font-black text-lg">
                        {formatPrice(product.price)}
                      </span>
                      {product.stock && parseInt(product.stock) > 0 && (
                        <span className="text-xs text-muted-foreground font-mono">
                          Stock: {product.stock}
                        </span>
                      )}
                    </div>
                    <Link
                      to={`/products/${product.slug}`}
                      className="text-primary font-bold text-sm hover:opacity-80 transition-opacity uppercase tracking-wider pt-1"
                    >
                      {t.viewDetail} →
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-4 pt-8">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 border border-border rounded text-sm font-mono text-muted-foreground hover:text-primary hover:border-primary transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  {t.previous}
                </button>
                <span className="text-muted-foreground font-mono text-sm">
                  {t.page} {currentPage} {t.of} {totalPages}
                </span>
                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 border border-border rounded text-sm font-mono text-muted-foreground hover:text-primary hover:border-primary transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  {t.next}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
