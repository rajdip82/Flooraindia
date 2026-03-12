import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import Database from "better-sqlite3";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Database Initialization
const db = new Database("database.sqlite");

// Create Tables
db.exec(`
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    price INTEGER,
    description TEXT,
    modules TEXT,
    files TEXT
  );

  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_name TEXT,
    email TEXT,
    phone TEXT,
    country TEXT,
    learning_category TEXT,
    has_youtube_channel TEXT,
    channel_name TEXT,
    channel_link TEXT,
    product_id INTEGER,
    amount INTEGER,
    payment_id TEXT,
    status TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS support_messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_name TEXT,
    email TEXT,
    message TEXT,
    status TEXT DEFAULT 'Pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS site_settings (
    key TEXT PRIMARY KEY,
    value TEXT
  );

  CREATE TABLE IF NOT EXISTS testimonials (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    role TEXT,
    content TEXT,
    rating INTEGER,
    avatar TEXT
  );

  CREATE TABLE IF NOT EXISTS faqs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    question TEXT,
    answer TEXT
  );
`);

// Seed Initial Product
const productExists = db.prepare("SELECT * FROM products WHERE name = ?").get("YouTube Growth & AI Creator System");
if (!productExists) {
  db.prepare("INSERT INTO products (name, price, description, modules) VALUES (?, ?, ?, ?)").run(
    "YouTube Growth & AI Creator System",
    99,
    "Master YouTube growth and AI tools.",
    JSON.stringify(["YouTube Growth", "Documentary Videos", "3D Character Videos", "Website Mastery", "AI Tools"])
  );
}

// Seed Testimonials
const testimonialCount = db.prepare("SELECT COUNT(*) as count FROM testimonials").get() as { count: number };
if (testimonialCount.count === 0) {
  const testimonials = [
    { name: "Rahul Sharma", role: "Verified Indian Creator • Mumbai", content: "This course helped me start my YouTube documentary channel. The AI workflow is a game changer for Indian creators!", rating: 5, avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&h=150&auto=format&fit=crop" },
    { name: "Arjun Mehta", role: "Verified Indian Creator • Ahmedabad", content: "Best ₹99 investment for creators. The 3D character section is incredibly detailed yet simple. Highly recommended!", rating: 5, avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&h=150&auto=format&fit=crop" },
    { name: "Vikram Singh", role: "Verified Indian Creator • Delhi", content: "The growth strategies are practical and up-to-date. My views increased by 40% in just 2 weeks. Real results!", rating: 5, avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&h=150&auto=format&fit=crop" },
    { name: "Prakash Das", role: "Verified Indian Creator • Kolkata", content: "As an educational creator, I found the AI scripting tools extremely useful. It saved me hours of work every week.", rating: 5, avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=150&h=150&auto=format&fit=crop" },
    { name: "Amit Verma", role: "Verified Indian Creator • Bangalore", content: "The documentary style editing tips are top-notch. I never thought I could produce such high-quality videos at home.", rating: 5, avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=150&h=150&auto=format&fit=crop" },
    { name: "Sanjay Reddy", role: "Verified Indian Creator • Hyderabad", content: "The bonuses alone are worth 10x the price. The community support is also very active and helpful.", rating: 5, avatar: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?q=80&w=150&h=150&auto=format&fit=crop" }
  ];
  const insert = db.prepare("INSERT INTO testimonials (name, role, content, rating, avatar) VALUES (?, ?, ?, ?, ?)");
  for (const t of testimonials) {
    insert.run(t.name, t.role, t.content, t.rating, t.avatar);
  }
}

// Seed FAQs
const faqCount = db.prepare("SELECT COUNT(*) as count FROM faqs").get() as { count: number };
if (faqCount.count === 0) {
  const faqs = [
    { question: "Is this beginner friendly?", answer: "Yes! We start from the absolute basics and move to advanced AI-driven workflows. No prior experience needed." },
    { question: "How will I receive the product?", answer: "Immediately after payment, you will be redirected to the dashboard and receive an email with your access credentials." },
    { question: "Is payment secure?", answer: "Absolutely. We use Razorpay, India's most trusted payment gateway, ensuring your transaction is 100% secure." },
    { question: "Can I access it anytime?", answer: "Yes, you get lifetime access to all the materials, including future updates." }
  ];
  const insert = db.prepare("INSERT INTO faqs (question, answer) VALUES (?, ?)");
  for (const f of faqs) {
    insert.run(f.question, f.answer);
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // --- Public Purchase Route ---
  app.post("/api/purchase", (req, res) => {
    const { 
      name, email, phone, country, 
      learningCategory, hasYoutubeChannel, 
      channelName, channelLink, productId 
    } = req.body;
    
    const product = db.prepare("SELECT * FROM products WHERE id = ?").get(productId || 1) as any;
    
    const info = db.prepare(`
      INSERT INTO orders (
        customer_name, email, phone, country, 
        learning_category, has_youtube_channel, 
        channel_name, channel_link, 
        product_id, amount, payment_id, status
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      name, email, phone, country || '', 
      learningCategory, hasYoutubeChannel, 
      channelName || '', channelLink || '', 
      product.id, product.price, 
      "PAY-" + Math.random().toString(36).substr(2, 9), "Success"
    );

    res.json({ success: true, orderId: info.lastInsertRowid });
  });

  // --- Support Routes ---
  app.post("/api/support/message", (req, res) => {
    const { name, email, message } = req.body;
    db.prepare("INSERT INTO support_messages (user_name, email, message) VALUES (?, ?, ?)").run(name, email, message);
    res.json({ success: true });
  });

  // --- Site Settings Routes ---
  app.get("/api/settings", (req, res) => {
    const settings = db.prepare("SELECT * FROM site_settings").all();
    const settingsMap = settings.reduce((acc: any, curr: any) => {
      acc[curr.key] = curr.value;
      return acc;
    }, {});
    res.json(settingsMap);
  });

  // --- Testimonials & FAQs Routes ---
  app.get("/api/testimonials", (req, res) => {
    const testimonials = db.prepare("SELECT * FROM testimonials").all();
    res.json(testimonials);
  });

  app.get("/api/faqs", (req, res) => {
    const faqs = db.prepare("SELECT * FROM faqs").all();
    res.json(faqs);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
