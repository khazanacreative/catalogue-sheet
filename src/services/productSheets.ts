export interface Product {
  id: string;
  name: string;
  slug: string;
  price: string;
  description: string;
  image_url: string;
  stock: string;
  category: string;
}

const SHEETS_CONFIG = {
  apiKey: import.meta.env.VITE_GOOGLE_SHEETS_API_KEY || "AIzaSyCchtBn4Xt0Lq8HaY7bife82s_XryIgkxU",
  spreadsheetId: import.meta.env.VITE_SPREADSHEET_ID || "17nzSLK0wuYpSOdTLBfGwY-ygTEODqSo6jxtt0Bxv7S4",
};

// All product category sheets
const PRODUCT_SHEETS = ["Apparel", "Sock", "Bag", "Suvenir", "T-shirt"];

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/**
 * Expected spreadsheet columns (A-G):
 * A: id | B: name | C: price | D: image_url | E: stock | F: description (supports markdown) | G: slug (optional)
 */
function parseRows(rows: any[][], category: string): Product[] {
  return rows
    .filter((row) => {
        const val = String(row[1] || "").toLowerCase();
        return val && val !== "name"
        })
    .map((row) => {
      const name = String(row[1] || "");
      return {
        id: String(row[0] || ""),
        name,
        price: String(row[2] || "0"),
        image_url: String(row[3] || ""),
        stock: String(row[4] || "0"),
        description: String(row[5] || ""),
        slug: String(row[6] || "") || slugify(name),
        category,
      };
    });
}

async function fetchSheet(sheetName: string): Promise<Product[]> {
  const { apiKey, spreadsheetId } = SHEETS_CONFIG;
  const range = `${sheetName}!A2:G100`;

  // Try API v4
  if (apiKey) {
    try {
      const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${range}?key=${apiKey}`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        const rows = data.values || [];
        if (rows.length > 0) return parseRows(rows, sheetName);
      }
    } catch (e) {
      console.warn(`API v4 error for ${sheetName}:`, e);
    }
  }

  // Fallback GViz
  try {
    const gvizUrl = `https://docs.google.com/spreadsheets/d/${spreadsheetId}/gviz/tq?tqx=out:json&sheet=${sheetName}`;
    const res = await fetch(gvizUrl);
    if (!res.ok) throw new Error(`GViz ${res.status}`);
    const text = await res.text();
    const jsonText = text.substring(text.indexOf("{"), text.lastIndexOf("}") + 1);
    const jsonData = JSON.parse(jsonText);
    const gvizRows = jsonData.table.rows || [];
    return gvizRows
    .map((row: any) => {
        const c = row.c;
        const name = String(c[1]?.v ?? "").trim();

        return {
        id: String(c[0]?.v ?? ""),
        name,
        price: String(c[2]?.v ?? "0"),
        image_url: String(c[3]?.v ?? ""),
        stock: String(c[4]?.v ?? "0"),
        description: String(c[5]?.v ?? ""),
        slug: String(c[6]?.v ?? "") || slugify(name),
        category: sheetName,
        };
    })
    .filter((item) => {
    const n = item.name.toLowerCase().trim();

    return (
        n &&
        !n.includes("name") &&
        !n.includes("nama")
    );
    });

  } catch (e) {
    console.warn(`GViz error for ${sheetName}:`, e);
  }

  return [];
}

export const productSheetsService = {
  getCategories(): string[] {
    return PRODUCT_SHEETS;
  },

  async getProducts(category?: string): Promise<Product[]> {
    const sheets = category ? [category] : PRODUCT_SHEETS;
    const results = await Promise.all(sheets.map((s) => fetchSheet(s)));
    return results.flat();
  },

  async getProductBySlug(slug: string): Promise<Product | null> {
    const all = await this.getProducts();
    return all.find((p) => p.slug === slug) || null;
  },
};
