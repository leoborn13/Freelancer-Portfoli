import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_FILE = path.join(__dirname, 'store.json');
// Default initial database state with rich sample data
const initialData = {
  inquiries: [
    {
      id: "inq-101",
      name: "Rahul Verma",
      email: "rahul.verma@example.com",
      phone: "+91 9876543210",
      service: "Ecommerce Website Development",
      message: "Hi Sayed Amir, we need a modern multi-vendor e-commerce platform built with Node.js and custom payment gateway integration.",
      status: "Unread",
      date: "2026-08-17T14:30:00.000Z"
    },
    {
      id: "inq-102",
      name: "Priya Sharma (Divine Healthcare)",
      email: "priya@divinehealth.org",
      phone: "+91 9123456789",
      service: "Custom Website",
      message: "We need a complete hospital setup portal with appointment booking and patient records dashboard.",
      status: "Replied",
      date: "2026-08-16T11:15:00.000Z"
    }
  ],
  quotes: [
    {
      id: "q-201",
      clientName: "Aarav Gupta",
      clientEmail: "aarav@fashionwear.in",
      serviceType: "Website Redesigning",
      budget: "₹50,000 - ₹1,000,000",
      details: "Redesigning existing online boutique website into a ultra 3D high-converting store.",
      date: "2026-08-18T08:00:00.000Z"
    }
  ],
  blogs: [
    {
      id: "blog-1",
      title: "Building High-Converting 3D Web Apps in 2026",
      category: "Web Development",
      author: "Sayed Amir Sumro",
      date: "August 12, 2026",
      readTime: "5 min read",
      excerpt: "Explore how interactive 3D WebGL elements and smooth micro-interactions boost client engagement and conversion rates.",
      content: `
        <h3>Why 3D Web Design is Dominating Modern Web Experiences</h3>
        <p>In 2026, standard flat websites no longer capture maximum user attention. Modern clients demand dynamic, immersive visual experiences that reflect cutting-edge technology and premium quality.</p>
        <p>By blending lightweight WebGL/Three.js shaders with optimized CSS glassmorphism, web applications can achieve 60fps fluid visual feedback while maintaining ultra-fast core web vitals (LCP < 1.2s).</p>
        <h4>Key Technical Strategies:</h4>
        <ul>
          <li>Interactive Canvas Shaders responding to user cursor movement</li>
          <li>Hardware-accelerated CSS 3D perspective transforms on hover</li>
          <li>Lazy-loaded high dynamic range portfolio showcases</li>
        </ul>
        <p>As a freelance web developer in Delhi, integrating these 3D visual standards into client projects has consistently increased user session duration by over 240%.</p>
      `
    },
    {
      id: "blog-2",
      title: "Mastering SEO & Performance for E-Commerce Platforms",
      category: "SEO & E-Commerce",
      author: "Sayed Amir Sumro",
      date: "August 04, 2026",
      readTime: "7 min read",
      excerpt: "A comprehensive guide on structured schema markup, fast server-side response times, and converting visitors into loyal customers.",
      content: `
        <h3>Maximizing Search Engine Visibility for Delhi Businesses</h3>
        <p>SEO implementation is more than just keyphrases; it requires seamless technical architecture, high-frequency indexing, and clean structured data.</p>
        <p>Whether you're running a custom WooCommerce solution, Magento store, or a bespoke Node.js e-commerce engine, proper schema markup ensures Google rich snippets (pricing, stock availability, star ratings) highlight your products directly on search results.</p>
        <h4>Actionable SEO Checklist:</h4>
        <ul>
          <li>Dynamic JSON-LD Schema generation for all services and products</li>
          <li>Sub-second Time To First Byte (TTFB) via optimized server caching</li>
          <li>Semantic HTML structure with single high-impact H1 hierarchy</li>
        </ul>
      `
    },
    {
      id: "blog-3",
      title: "Custom Node.js & PHP Backends vs Ready-Made CMS",
      category: "Full-Stack Engineering",
      author: "Sayed Amir Sumro",
      date: "July 28, 2026",
      readTime: "6 min read",
      excerpt: "Comparing scalable custom web architecture with WordPress implementations for growing enterprise clients.",
      content: `
        <h3>Choosing the Right Technology Stack for Your Project</h3>
        <p>Every business requirement is unique. While WordPress and PHP frameworks allow rapid deployment for catalog-driven businesses, custom Node.js and RESTful API solutions shine when extreme customization and database scalability are required.</p>
        <p>With expertise across both PHP Frameworks (CodeIgniter, Laravel), WordPress theme/plugin development, and full-stack JavaScript, Sayed Amir Sumro recommends selecting architecture based on long-term maintainability, security, and performance budget.</p>
      `
    }
  ]
};
// Helper functions to read/write DB
function loadData() {
  try {
    if (!fs.existsSync(DB_FILE)) {
      fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2), 'utf-8');
      return initialData;
    }
    const raw = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error reading database file:', err);
    return initialData;
  }
}
function saveData(data) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error('Error writing database file:', err);
    return false;
  }
}
export const db = {
  getInquiries: () => {
    const data = loadData();
    return data.inquiries || [];
  },
  addInquiry: (inquiry) => {
    const data = loadData();
    const newInquiry = {
      id: 'inq-' + Date.now(),
      date: new Date().toISOString(),
      status: 'New',
      ...inquiry
    };
    data.inquiries.unshift(newInquiry);
    saveData(data);
    return newInquiry;
  },
  markInquiryRead: (id) => {
    const data = loadData();
    const item = data.inquiries.find(i => i.id === id);
    if (item) {
      item.status = 'Read';
      saveData(data);
    }
    return item;
  },
  deleteInquiry: (id) => {
    const data = loadData();
    data.inquiries = data.inquiries.filter(i => i.id !== id);
    saveData(data);
    return true;
  },
  addQuote: (quote) => {
    const data = loadData();
    const newQuote = {
      id: 'q-' + Date.now(),
      date: new Date().toISOString(),
      ...quote
    };
    if (!data.quotes) data.quotes = [];
    data.quotes.unshift(newQuote);
    saveData(data);
    return newQuote;
  },
  getBlogs: () => {
    const data = loadData();
    return data.blogs || [];
  }
};