const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

dotenv.config();
mongoose.connect(process.env.MONGO_URI);

const dummyJewelry = [
  {
    name: "Lumina NS821 Diamond Necklace Set",
    description: "Exquisite handcrafted diamond-studded necklace set (Design no. NS821).",
    price: 1000,
    images: ["/assets/ns821.jpg"], 
    hoverImage: "",
    video: "",
    category: "Necklace",
    stock: 5,
    salesCount: 250, 
    likes: 45
  },
  {
    name: "Ruby Elegance NS820 Necklace Set",
    description: "Premium ruby-stone studded necklace with wave design (Design no. NS820).",
    price: 1050,
    images: ["/assets/ns820.jpg"], 
    hoverImage: "",
    video: "",
    category: "Necklace",
    stock: 5,
    salesCount: 180, 
    likes: 62
  },
  {
    name: "Royal Diamond NS801 Necklace Set",
    description: "Elegant diamond-studded premium necklace set (Design no. NS801).",
    price: 1500,
    images: ["/assets/WhatsApp Image 2026-04-25 at 7.19.36 PM.jpeg"], 
    hoverImage: "/assets/430097bf-298c-41de-9cd1-a9e6327affcf.jpg",
    video: "",
    category: "Necklace",
    stock: 5,
    salesCount: 120, 
    likes: 38
  },
  {
    name: "Emerald NS802 Stone Necklace",
    description: "Beautiful emerald stone jewelry set (Design no. NS802).",
    price: 1200,
    images: ["/assets/WhatsApp Image 2026-04-25 at 7.19.35 PM.jpeg"], 
    hoverImage: "",
    video: "",
    category: "Necklace",
    stock: 5,
    salesCount: 95, 
    likes: 28
  },
  {
    name: "Pearl Royal NS803 Necklace Set",
    description: "Classic pearl jewelry with royal design (Design no. NS803).",
    price: 900,
    images: ["/assets/ce431fe3-d6c8-4e65-b7ac-a86c54c91ba2.jpg"], 
    hoverImage: "/assets/e5c4159b-375a-4fe5-abcb-2c25a912bfc9.jpg",
    video: "",
    category: "Necklace",
    stock: 5,
    salesCount: 75, 
    likes: 22
  },
  {
    name: "Gold Plated NS804 Choker Necklace",
    description: "Premium gold plated choker necklace (Design no. NS804).",
    price: 850,
    images: ["/assets/1ef734c9-af5c-4cfa-8d8f-5db81638fa38.jpg"], 
    hoverImage: "",
    video: "",
    category: "Choker",
    stock: 5,
    salesCount: 60, 
    likes: 18
  },
  {
    name: "Temple Jewellery NS805 Necklace",
    description: "Traditional temple jewellery with intricate work (Design no. NS805).",
    price: 1800,
    images: ["/assets/0d0731fa-ca60-4aea-875c-a10eb000cbd4.jpg"], 
    hoverImage: "",
    video: "",
    category: "Necklace",
    stock: 5,
    salesCount: 110, 
    likes: 42
  },
  {
    name: "Kundan Jhumka NS806 Earrings Set",
    description: "Beautiful kundan jhumka with matching necklace (Design no. NS806).",
    price: 950,
    images: ["/assets/17bd922a-6c30-4f03-89c5-ae6b76023ee7.jpg"], 
    hoverImage: "",
    video: "",
    category: "Jhumka",
    stock: 5,
    salesCount: 88, 
    likes: 35
  },
  {
    name: "Bridal Lehenga NS807 Jewelry Set",
    description: "Grand bridal lehenga jewelry set (Design no. NS807).",
    price: 2500,
    images: ["/assets/97af6bd0-aea4-4d30-b0d1-1cc28913210d.jpg"], 
    hoverImage: "",
    video: "",
    category: "Bridal",
    stock: 5,
    salesCount: 45, 
    likes: 15
  },
  {
    name: "Ruby Stone NS808 Drop Earrings",
    description: "Elegant ruby stone drop earrings (Design no. NS808).",
    price: 650,
    images: ["/assets/4787cf0a-7cc7-4014-9150-db61ab8510d2.jpg"], 
    hoverImage: "",
    video: "",
    category: "Earrings",
    stock: 5,
    salesCount: 52, 
    likes: 20
  },
  {
    name: "Diamond Drop NS809 Earrings",
    description: "Premium diamond drop earrings (Design no. NS809).",
    price: 1100,
    images: ["/assets/dc14e07b-9e26-4208-a708-859014faea3d.jpg"], 
    hoverImage: "",
    video: "",
    category: "Earrings",
    stock: 5,
    salesCount: 70, 
    likes: 25
  },
  {
    name: "Gold Chain NS810 Necklace",
    description: "22K gold plated chain (Design no. NS810).",
    price: 750,
    images: ["/assets/20e666ff-964f-456d-9ff7-4ad27e446bff.jpg"], 
    hoverImage: "",
    video: "",
    category: "Chain",
    stock: 5,
    salesCount: 130, 
    likes: 48
  },
  {
    name: "Antique NS811 Pendant Set",
    description: "Antique design pendant (Design no. NS811).",
    price: 680,
    images: ["/assets/384309dd-c065-4f62-91a3-a1f3eff5f90f.jpg"], 
    hoverImage: "",
    video: "",
    category: "Pendant",
    stock: 5,
    salesCount: 55, 
    likes: 17
  },
  {
    name: "Meenakari NS812 Chooda Set",
    description: "Traditional Meenakari chooda set (Design no. NS812).",
    price: 3200,
    images: ["/assets/056a1ea2-61e0-43e3-a188-f6d51dba0e2a.jpg"], 
    hoverImage: "",
    video: "",
    category: "Chooda",
    stock: 5,
    salesCount: 25, 
    likes: 8
  }
];

const seedDB = async () => {
  await Product.deleteMany({});
  await Product.insertMany(dummyJewelry);
  console.log("✅ All 14 Products Added Successfully!");
  process.exit();
};

seedDB();