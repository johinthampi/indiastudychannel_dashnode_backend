// Sample product data with detailed information
const slugify = (text) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')     // Replace spaces with -
    .replace(/[^\w\-]+/g, '') // Remove all non-word chars
    .replace(/\-\-+/g, '-')   // Replace multiple - with single -
    .replace(/^-+/, '')       // Trim - from start of text
    .replace(/-+$/, '');      // Trim - from end of text
};

const products = [
  // Electronics
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    slug: "wireless-bluetooth-headphones",
    price: 79.99,
    description: "High-quality wireless headphones with noise cancellation",
    detailedDescription: "Experience premium sound quality with these comfortable wireless headphones featuring active noise cancellation and 30-hour battery life.",
    image: "https://placehold.co/400x300",
    gallery: ["https://placehold.co/400x300", "https://placehold.co/400x300", "https://placehold.co/400x300"],
    specifications: {
      material: "Premium Plastic and Memory Foam",
      battery: "30 hours",
      connectivity: "Bluetooth 5.0",
      features: "Active Noise Cancellation"
    },
    variants: [
      { color: "Black", sizes: ["One Size"] },
      { color: "White", sizes: ["One Size"] },
      { color: "Navy", sizes: ["One Size"] }
    ],
    stock: 50,
    category: "Electronics",
    tags: ["wireless", "headphones", "audio"],
    ratings: { average: 4.6, count: 230 }
  },
  {
    id: 2,
    name: "Smart Fitness Watch",
    slug: "smart-fitness-watch",
    price: 149.99,
    description: "Advanced fitness tracking with heart rate monitoring",
    detailedDescription: "Track your fitness goals with this advanced smartwatch featuring heart rate monitoring, GPS, and water resistance.",
    image: "https://placehold.co/400x300",
    gallery: ["https://placehold.co/400x300", "https://placehold.co/400x300", "https://placehold.co/400x300"],
    specifications: {
      display: "1.4 inch AMOLED",
      battery: "7 days",
      waterResistant: "5ATM",
      sensors: "Heart Rate, GPS"
    },
    variants: [
      { color: "Black", sizes: ["One Size"] },
      { color: "Rose Gold", sizes: ["One Size"] }
    ],
    stock: 75,
    category: "Electronics",
    tags: ["smartwatch", "fitness", "wearable"],
    ratings: { average: 4.4, count: 180 }
  },
  // Clothing
  {
    id: 3,
    name: "Classic Cotton T-Shirt",
    slug: "classic-cotton-t-shirt",
    price: 29.99,
    description: "Comfortable cotton t-shirt in various colors",
    detailedDescription: "Made from 100% organic cotton, this classic t-shirt features a regular fit, crew neck, and short sleeves.",
    image: "https://placehold.co/400x300",
    gallery: ["https://placehold.co/400x300", "https://placehold.co/400x300", "https://placehold.co/400x300"],
    specifications: {
      material: "100% Cotton",
      care: "Machine wash cold",
      fit: "Regular fit",
      origin: "Made in USA"
    },
    variants: [
      { color: "Black", sizes: ["S", "M", "L", "XL"] },
      { color: "White", sizes: ["S", "M", "L", "XL"] },
      { color: "Navy", sizes: ["S", "M", "L", "XL"] }
    ],
    stock: 100,
    category: "Clothing",
    tags: ["casual", "cotton", "t-shirt"],
    ratings: { average: 4.5, count: 128 }
  },
  {
    id: 4,
    name: "Premium Denim Jeans",
    slug: "premium-denim-jeans",
    price: 89.99,
    description: "High-quality denim jeans with perfect fit",
    detailedDescription: "Classic 5-pocket design jeans made from premium denim with slight stretch for comfort.",
    image: "https://placehold.co/400x300",
    gallery: ["https://placehold.co/400x300", "https://placehold.co/400x300", "https://placehold.co/400x300"],
    specifications: {
      material: "98% Cotton, 2% Elastane",
      care: "Machine wash cold",
      fit: "Regular fit",
      origin: "Imported"
    },
    variants: [
      { color: "Blue", sizes: ["30", "32", "34", "36"] },
      { color: "Black", sizes: ["30", "32", "34", "36"] }
    ],
    stock: 80,
    category: "Clothing",
    tags: ["denim", "jeans", "casual"],
    ratings: { average: 4.3, count: 95 }
  },
  // Footwear
  {
    id: 5,
    name: "Running Shoes",
    slug: "running-shoes",
    price: 119.99,
    description: "Professional running shoes with advanced cushioning",
    detailedDescription: "Engineered for performance with responsive cushioning and breathable mesh upper.",
    image: "https://placehold.co/400x300",
    gallery: ["https://placehold.co/400x300", "https://placehold.co/400x300", "https://placehold.co/400x300"],
    specifications: {
      material: "Synthetic mesh",
      care: "Spot clean",
      fit: "Athletic fit",
      origin: "Imported"
    },
    variants: [
      { color: "Black/Red", sizes: ["7", "8", "9", "10", "11"] },
      { color: "Grey/Blue", sizes: ["7", "8", "9", "10", "11"] }
    ],
    stock: 75,
    category: "Footwear",
    tags: ["sports", "running", "athletic"],
    ratings: { average: 4.7, count: 95 }
  },
  // Home & Living
  {
    id: 6,
    name: "Smart LED TV",
    slug: "smart-led-tv",
    price: 699.99,
    description: "55-inch 4K Smart LED TV with HDR",
    detailedDescription: "Experience stunning 4K resolution and smart features with this 55-inch LED TV.",
    image: "https://placehold.co/400x300",
    gallery: ["https://placehold.co/400x300", "https://placehold.co/400x300", "https://placehold.co/400x300"],
    specifications: {
      display: "55-inch 4K LED",
      resolution: "3840 x 2160",
      features: "Smart TV, HDR",
      connectivity: "Wi-Fi, HDMI x 3"
    },
    variants: [
      { color: "Black", sizes: ["55 inch"] }
    ],
    stock: 30,
    category: "Electronics",
    tags: ["tv", "entertainment", "smart-home"],
    ratings: { average: 4.8, count: 65 }
  },
  // Accessories
  {
    id: 7,
    name: "Leather Wallet",
    slug: "leather-wallet",
    price: 49.99,
    description: "Genuine leather wallet with multiple card slots",
    detailedDescription: "Crafted from premium leather with RFID protection and multiple compartments.",
    image: "https://placehold.co/400x300",
    gallery: ["https://placehold.co/400x300", "https://placehold.co/400x300", "https://placehold.co/400x300"],
    specifications: {
      material: "Genuine Leather",
      dimensions: "4.5 x 3.5 inches",
      features: "RFID Protection",
      slots: "8 Card Slots"
    },
    variants: [
      { color: "Brown", sizes: ["One Size"] },
      { color: "Black", sizes: ["One Size"] }
    ],
    stock: 60,
    category: "Accessories",
    tags: ["wallet", "leather", "accessories"],
    ratings: { average: 4.5, count: 85 }
  },
  {
    id: 8,
    name: "Sunglasses",
    slug: "sunglasses",
    price: 129.99,
    description: "Polarized sunglasses with UV protection",
    detailedDescription: "Stylish sunglasses with 100% UV protection and polarized lenses.",
    image: "https://placehold.co/400x300",
    gallery: ["https://placehold.co/400x300", "https://placehold.co/400x300", "https://placehold.co/400x300"],
    specifications: {
      material: "Acetate Frame",
      lens: "Polarized",
      protection: "UV400",
      style: "Aviator"
    },
    variants: [
      { color: "Black/Gold", sizes: ["One Size"] },
      { color: "Silver/Blue", sizes: ["One Size"] }
    ],
    stock: 45,
    category: "Accessories",
    tags: ["sunglasses", "eyewear", "fashion"],
    ratings: { average: 4.6, count: 72 }
  },
  // Home Decor
  {
    id: 9,
    name: "Modern Table Lamp",
    slug: "modern-table-lamp",
    price: 79.99,
    description: "Contemporary LED table lamp with adjustable brightness",
    detailedDescription: "Modern design table lamp with touch control and multiple brightness levels.",
    image: "https://placehold.co/400x300",
    gallery: ["https://placehold.co/400x300", "https://placehold.co/400x300", "https://placehold.co/400x300"],
    specifications: {
      material: "Metal and Glass",
      height: "16 inches",
      bulbType: "LED",
      power: "12W"
    },
    variants: [
      { color: "Black", sizes: ["One Size"] },
      { color: "White", sizes: ["One Size"] }
    ],
    stock: 40,
    category: "Home Decor",
    tags: ["lighting", "home", "decor"],
    ratings: { average: 4.4, count: 58 }
  },
  {
    id: 10,
    name: "Throw Pillows Set",
    slug: "throw-pillows-set",
    price: 39.99,
    description: "Decorative throw pillows set of 2",
    detailedDescription: "Soft and stylish throw pillows with removable covers for easy cleaning.",
    image: "https://placehold.co/400x300",
    gallery: ["https://placehold.co/400x300", "https://placehold.co/400x300", "https://placehold.co/400x300"],
    specifications: {
      material: "100% Cotton Cover",
      filling: "Polyester",
      size: "18 x 18 inches",
      care: "Machine washable cover"
    },
    variants: [
      { color: "Grey", sizes: ["18x18"] },
      { color: "Navy", sizes: ["18x18"] }
    ],
    stock: 55,
    category: "Home Decor",
    tags: ["pillows", "home", "decor"],
    ratings: { average: 4.3, count: 92 }
  },
  // More Electronics
  {
    id: 11,
    name: "Wireless Mouse",
    slug: "wireless-mouse",
    price: 29.99,
    description: "Ergonomic wireless mouse with precision tracking",
    detailedDescription: "Comfortable wireless mouse with adjustable DPI and long battery life.",
    image: "https://placehold.co/400x300",
    gallery: ["https://placehold.co/400x300", "https://placehold.co/400x300", "https://placehold.co/400x300"],
    specifications: {
      connectivity: "2.4GHz Wireless",
      battery: "AA x 1",
      dpi: "800-2400",
      buttons: "6 Programmable"
    },
    variants: [
      { color: "Black", sizes: ["One Size"] },
      { color: "White", sizes: ["One Size"] }
    ],
    stock: 70,
    category: "Electronics",
    tags: ["mouse", "computer", "accessories"],
    ratings: { average: 4.5, count: 120 }
  },
  {
    id: 12,
    name: "Portable Power Bank",
    slug: "portable-power-bank",
    price: 49.99,
    description: "20000mAh high-capacity power bank with fast charging",
    detailedDescription: "Fast-charging power bank with multiple ports and LED display.",
    image: "https://placehold.co/400x300",
    gallery: ["https://placehold.co/400x300", "https://placehold.co/400x300", "https://placehold.co/400x300"],
    specifications: {
      capacity: "20000mAh",
      ports: "USB-C, 2x USB-A",
      charging: "18W Fast Charge",
      display: "LED Power Indicator"
    },
    variants: [
      { color: "Black", sizes: ["One Size"] },
      { color: "White", sizes: ["One Size"] }
    ],
    stock: 85,
    category: "Electronics",
    tags: ["power bank", "charger", "accessories"],
    ratings: { average: 4.7, count: 150 }
  },
  // More Clothing
  {
    id: 13,
    name: "Hooded Sweatshirt",
    slug: "hooded-sweatshirt",
    price: 54.99,
    description: "Comfortable hoodie with kangaroo pocket",
    detailedDescription: "Warm and cozy hooded sweatshirt perfect for casual wear.",
    image: "https://placehold.co/400x300",
    gallery: ["https://placehold.co/400x300", "https://placehold.co/400x300", "https://placehold.co/400x300"],
    specifications: {
      material: "80% Cotton, 20% Polyester",
      care: "Machine wash cold",
      fit: "Regular fit",
      features: "Drawstring hood"
    },
    variants: [
      { color: "Grey", sizes: ["S", "M", "L", "XL"] },
      { color: "Black", sizes: ["S", "M", "L", "XL"] }
    ],
    stock: 65,
    category: "Clothing",
    tags: ["hoodie", "sweatshirt", "casual"],
    ratings: { average: 4.6, count: 88 }
  },
  {
    id: 14,
    name: "Winter Jacket",
    slug: "winter-jacket",
    price: 149.99,
    description: "Warm winter jacket with water-resistant finish",
    detailedDescription: "Insulated winter jacket with multiple pockets and hood.",
    image: "https://placehold.co/400x300",
    gallery: ["https://placehold.co/400x300", "https://placehold.co/400x300", "https://placehold.co/400x300"],
    specifications: {
      material: "Polyester with DWR coating",
      insulation: "Synthetic fill",
      waterproof: "Water-resistant",
      pockets: "6 pockets"
    },
    variants: [
      { color: "Black", sizes: ["S", "M", "L", "XL"] },
      { color: "Navy", sizes: ["S", "M", "L", "XL"] }
    ],
    stock: 40,
    category: "Clothing",
    tags: ["jacket", "winter", "outerwear"],
    ratings: { average: 4.8, count: 75 }
  },
  // More Footwear
  {
    id: 15,
    name: "Casual Sneakers",
    slug: "casual-sneakers",
    price: 69.99,
    description: "Comfortable everyday sneakers",
    detailedDescription: "Versatile sneakers perfect for casual wear and light activities.",
    image: "https://placehold.co/400x300",
    gallery: ["https://placehold.co/400x300", "https://placehold.co/400x300", "https://placehold.co/400x300"],
    specifications: {
      material: "Canvas and Rubber",
      sole: "Rubber outsole",
      closure: "Lace-up",
      cushioning: "EVA midsole"
    },
    variants: [
      { color: "White", sizes: ["7", "8", "9", "10", "11"] },
      { color: "Black", sizes: ["7", "8", "9", "10", "11"] }
    ],
    stock: 90,
    category: "Footwear",
    tags: ["sneakers", "casual", "shoes"],
    ratings: { average: 4.5, count: 110 }
  },
  {
    id: 16,
    name: "Dress Shoes",
    slug: "dress-shoes",
    price: 129.99,
    description: "Classic leather dress shoes",
    detailedDescription: "Elegant leather dress shoes suitable for formal occasions.",
    image: "https://placehold.co/400x300",
    gallery: ["https://placehold.co/400x300", "https://placehold.co/400x300", "https://placehold.co/400x300"],
    specifications: {
      material: "Genuine Leather",
      sole: "Leather sole",
      closure: "Lace-up",
      lining: "Leather lined"
    },
    variants: [
      { color: "Black", sizes: ["7", "8", "9", "10", "11"] },
      { color: "Brown", sizes: ["7", "8", "9", "10", "11"] }
    ],
    stock: 35,
    category: "Footwear",
    tags: ["formal", "dress shoes", "leather"],
    ratings: { average: 4.7, count: 65 }
  },
  // Smart Home
  {
    id: 17,
    name: "Smart Speaker",
    slug: "smart-speaker",
    price: 89.99,
    description: "Voice-controlled smart speaker with premium sound",
    detailedDescription: "Smart speaker with voice control, music streaming, and home automation features.",
    image: "https://placehold.co/400x300",
    gallery: ["https://placehold.co/400x300", "https://placehold.co/400x300", "https://placehold.co/400x300"],
    specifications: {
      power: "15W",
      connectivity: "Wi-Fi, Bluetooth",
      assistant: "Voice Assistant",
      audio: "360° Sound"
    },
    variants: [
      { color: "Black", sizes: ["One Size"] },
      { color: "White", sizes: ["One Size"] }
    ],
    stock: 55,
    category: "Electronics",
    tags: ["smart home", "speaker", "audio"],
    ratings: { average: 4.6, count: 95 }
  },
  {
    id: 18,
    name: "Smart Light Bulbs Set",
    slug: "smart-light-bulbs-set",
    price: 59.99,
    description: "Set of 4 smart LED bulbs with app control",
    detailedDescription: "Color-changing smart bulbs with scheduling and voice control support.",
    image: "https://placehold.co/400x300",
    gallery: ["https://placehold.co/400x300", "https://placehold.co/400x300", "https://placehold.co/400x300"],
    specifications: {
      type: "LED",
      wattage: "9W",
      connectivity: "Wi-Fi",
      compatibility: "Voice Assistants"
    },
    variants: [
      { color: "White", sizes: ["E26"] }
    ],
    stock: 70,
    category: "Electronics",
    tags: ["smart home", "lighting", "LED"],
    ratings: { average: 4.4, count: 82 }
  },
  // Kitchen
  {
    id: 19,
    name: "Coffee Maker",
    slug: "coffee-maker",
    price: 149.99,
    description: "Programmable coffee maker with thermal carafe",
    detailedDescription: "12-cup programmable coffee maker with auto-shutoff and brew strength control.",
    image: "https://placehold.co/400x300",
    gallery: ["https://placehold.co/400x300", "https://placehold.co/400x300", "https://placehold.co/400x300"],
    specifications: {
      capacity: "12 Cups",
      carafe: "Thermal Stainless Steel",
      programs: "24-hour programmable",
      features: "Auto shutoff"
    },
    variants: [
      { color: "Stainless Steel", sizes: ["One Size"] }
    ],
    stock: 45,
    category: "Kitchen",
    tags: ["coffee", "appliances", "kitchen"],
    ratings: { average: 4.7, count: 135 }
  },
  {
    id: 20,
    name: "Knife Set",
    slug: "knife-set",
    price: 199.99,
    description: "Professional 15-piece knife set with block",
    detailedDescription: "Complete knife set with high-carbon stainless steel blades and wooden block.",
    image: "https://placehold.co/400x300",
    gallery: ["https://placehold.co/400x300", "https://placehold.co/400x300", "https://placehold.co/400x300"],
    specifications: {
      material: "High-Carbon Stainless Steel",
      pieces: "15 Pieces",
      block: "Wooden Block",
      includes: "Sharpener"
    },
    variants: [
      { color: "Silver/Black", sizes: ["One Size"] }
    ],
    stock: 30,
    category: "Kitchen",
    tags: ["knives", "kitchen", "cooking"],
    ratings: { average: 4.8, count: 92 }
  }
];


// Get all products with pagination
const getProducts = async (req, res) => {
  try {
    const { category, tag, sort, page = 1, limit = 10 } = req.query;
    let filteredProducts = [...products];

    // Apply category filter
    if (category) {
      filteredProducts = filteredProducts.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }

    // Apply tag filter
    if (tag) {
      filteredProducts = filteredProducts.filter(p => p.tags.includes(tag.toLowerCase()));
    }

    // Apply sorting
    if (sort) {
      switch (sort) {
        case 'price_asc':
          filteredProducts.sort((a, b) => a.price - b.price);
          break;
        case 'price_desc':
          filteredProducts.sort((a, b) => b.price - a.price);
          break;
        case 'rating':
          filteredProducts.sort((a, b) => b.ratings.average - a.ratings.average);
          break;
      }
    }

    // Apply pagination
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const total = filteredProducts.length;
    const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

    res.status(200).json({
      products: paginatedProducts,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limit),
        totalItems: total,
        itemsPerPage: parseInt(limit)
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single product by ID
const getProductById = async (req, res) => {
  try {
    const product = products.find(p => p.slug === req.params.slug);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add to cart
const addToCart = async (req, res) => {
  try {
    const { productSlug, quantity, variant, size } = req.body;
    const product = products.find(p => p.slug === productSlug);
    
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    
    // Validate variant and size
    const variantExists = product.variants.find(v => v.color === variant && v.sizes.includes(size));
    if (!variantExists) {
      return res.status(400).json({ message: "Invalid variant or size" });
    }

    if (product.stock < quantity) {
      return res.status(400).json({ message: "Insufficient stock" });
    }

    // Simulating cart addition
    res.status(200).json({
      message: "Product added to cart",
      cartItem: {
        productSlug: product.slug,
        name: product.name,
        quantity,
        variant,
        size,
        price: product.price * quantity,
        image: product.image
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Place order
const placeOrder = async (req, res) => {
  try {
    const { cartItems, shippingAddress, billingAddress, paymentMethod, totalAmount } = req.body;
    
    // Simulating order creation
    const order = {
      orderId: Math.random().toString(36).substr(2, 9),
      cartItems,
      shippingAddress,
      billingAddress,
      paymentMethod,
      totalAmount,
      status: "PENDING",
      createdAt: new Date(),
      estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
      tracking: {
        number: Math.random().toString(36).substr(2, 9),
        status: "Processing"
      }
    };

    res.status(201).json({
      message: "Order placed successfully",
      order
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update payment status
const updatePayment = async (req, res) => {
  try {
    const { orderId, paymentStatus, transactionId, paymentMethod, paymentDetails } = req.body;
    
    // Simulating payment update
    const paymentUpdate = {
      orderId,
      paymentStatus,
      transactionId,
      paymentMethod,
      paymentDetails,
      updatedAt: new Date(),
      receipt: {
        number: Math.random().toString(36).substr(2, 9),
        url: `https://example.com/receipts/${orderId}`
      }
    };

    res.status(200).json({
      message: "Payment status updated successfully",
      payment: paymentUpdate
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getProducts,
  getProductById,
  addToCart,
  placeOrder,
  updatePayment
};
