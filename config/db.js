const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const DATA_DIR = path.join(__dirname, '..', 'data');
const DB_PATH = path.join(DATA_DIR, 'db.json');

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function createInitialData() {
  const adminPasswordHash = bcrypt.hashSync('admin123', 10);
  const userPasswordHash = bcrypt.hashSync('user123', 10);

  return {
    users: [
      {
        id: 'usr_admin_1',
        name: 'Store Admin',
        email: 'admin@urbanfit.com',
        password: adminPasswordHash,
        phone: '+91 98765 00001',
        address: 'UrbanFit Studio HQ, Mumbai',
        role: 'admin',
        wishlist: [],
        createdAt: new Date().toISOString()
      },
      {
        id: 'usr_cust_1',
        name: 'Aarav Sharma',
        email: 'aarav@example.com',
        password: userPasswordHash,
        phone: '+91 98765 43210',
        address: '42 Linking Road, Bandra West, Mumbai 400050',
        role: 'customer',
        wishlist: [],
        createdAt: new Date().toISOString()
      }
    ],
    banner: {
      badge: 'New Collection 2026',
      title: 'New Hoodie Collection',
      subtitle: 'Comfort, Style and Everyday Wear — crafted from heavyweight organic cotton.',
      ctaText: 'Shop Now',
      ctaLink: '/shop.html?category=Hoodies',
      image: '/assets/banners/hero-hoodie-banner.jpg',
      announcementText: 'Free shipping on orders above ₹1,499 • 7-Day Easy Return & Exchange',
      spotlightLeftTitle: 'Oversize Hoodie',
      spotlightLeftSubtitle: 'New Collection',
      spotlightLeftImage: '/assets/images/oversize-hoodie-beige.jpg',
      spotlightLeftLink: '/shop.html?category=Hoodies',
      spotlightRightTitle: 'Solene Blazer',
      spotlightRightSubtitle: 'Tailored Essentials',
      spotlightRightImage: '/assets/images/solene-blazer.jpg',
      spotlightRightLink: '/product.html?id=prod_solene_blazer',
      updatedAt: new Date().toISOString()
    },
    products: [
      {
        id: 'prod_solene_blazer',
        name: 'Solene Blazer',
        category: 'Blazers',
        subcategory: 'Tailored',
        price: 1999,
        comparePrice: 2999,
        rating: 4.9,
        reviewsCount: 142,
        description:
          'Tailored with subtle precision, the Solene Blazer is a modern wardrobe essential. Cut from a breathable linen-cotton blend, its relaxed structure and neutral tone make it endlessly versatile — layer it over anything, wear it everywhere.',
        fit: 'Relaxed, structured silhouette. Model is 5\'8" and wears a size S.',
        fabric: '55% Linen, 45% Organic Cotton',
        care: 'Dry clean recommended or gentle machine wash cold, line dry to preserve shape.',
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        outOfStockSizes: ['XXL'],
        colors: [
          { name: 'Brown', hex: '#D49A6A' },
          { name: 'Beige', hex: '#C2B7A3' },
          { name: 'Grey', hex: '#9E9E9E' },
          { name: 'White', hex: '#F5F5F3' }
        ],
        image: '/assets/images/solene-blazer.jpg',
        images: [
          '/assets/images/solene-blazer.jpg',
          '/assets/images/oversize-hoodie-beige.jpg',
          '/assets/images/street-hoodie-navy.jpg'
        ],
        offers: [
          'Extra 10% off on prepaid orders — use code URBAN10',
          'Free next-day delivery in metro cities',
          'Cash on Delivery available on all orders'
        ],
        stock: 34,
        featured: true,
        badge: 'Bestseller',
        createdAt: new Date().toISOString()
      },
      {
        id: 'prod_oversize_hoodie',
        name: 'Oversize Hoodie',
        category: 'Hoodies',
        subcategory: 'Oversize',
        price: 1799,
        comparePrice: 2499,
        rating: 4.8,
        reviewsCount: 256,
        description:
          'Our signature heavyweight 420 GSM brushed French terry hoodie with dropped shoulders, double-lined hood, and clean minimalist drape.',
        fit: 'Relaxed oversized streetwear fit. Take your true size for an effortless drape.',
        fabric: '100% Combed Organic Cotton (420 GSM)',
        care: 'Machine wash cold inside out, tumble dry low.',
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        outOfStockSizes: [],
        colors: [
          { name: 'Beige', hex: '#E4D8C8' },
          { name: 'Slate', hex: '#4B637E' },
          { name: 'Charcoal', hex: '#2F3337' },
          { name: 'Olive', hex: '#6E7B5B' }
        ],
        image: '/assets/images/oversize-hoodie-beige.jpg',
        images: [
          '/assets/images/oversize-hoodie-beige.jpg',
          '/assets/images/street-hoodie-navy.jpg',
          '/assets/images/logo-hoodie-olive.jpg'
        ],
        offers: [
          'Buy 2 Hoodies and save ₹400 automatically at checkout',
          'Cash on Delivery available'
        ],
        stock: 50,
        featured: true,
        badge: 'New',
        createdAt: new Date().toISOString()
      },
      {
        id: 'prod_street_hoodie',
        name: 'Street Hoodie',
        category: 'Hoodies',
        subcategory: 'Pullover',
        price: 1699,
        comparePrice: 2199,
        rating: 4.8,
        reviewsCount: 192,
        description:
          'Clean everyday pullover hoodie in washed slate navy. Designed with ribbed cuffs, kangaroo pocket, and breathable brushed fleece interior.',
        fit: 'Regular relaxed fit.',
        fabric: '85% Organic Cotton, 15% Recycled Polyester',
        care: 'Machine wash cold with similar colors.',
        sizes: ['S', 'M', 'L', 'XL'],
        outOfStockSizes: [],
        colors: [
          { name: 'Navy', hex: '#435870' },
          { name: 'Charcoal', hex: '#2A2E33' },
          { name: 'Beige', hex: '#E3D7C5' }
        ],
        image: '/assets/images/street-hoodie-navy.jpg',
        images: [
          '/assets/images/street-hoodie-navy.jpg',
          '/assets/images/oversize-hoodie-beige.jpg'
        ],
        offers: ['Free shipping above ₹1,499', '7-Day Return and Exchange'],
        stock: 42,
        featured: true,
        badge: 'Trending',
        createdAt: new Date().toISOString()
      },
      {
        id: 'prod_tech_zip_hoodie',
        name: 'Tech Zip Hoodie',
        category: 'Jackets',
        subcategory: 'Zip Up',
        price: 2299,
        comparePrice: 2999,
        rating: 4.7,
        reviewsCount: 118,
        description:
          'Structured full-zip hoodie engineered with matte metal zipper, zippered side pockets, and water-repellent soft-touch interlock knit.',
        fit: 'Modern tailored athletic fit.',
        fabric: '78% Cotton, 18% Technical Poly, 4% Elastane',
        care: 'Gentle machine wash cold, do not iron zipper.',
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        outOfStockSizes: [],
        colors: [
          { name: 'Charcoal', hex: '#24272B' },
          { name: 'Navy', hex: '#374B63' }
        ],
        image: '/assets/images/tech-zip-hoodie-charcoal.jpg',
        images: [
          '/assets/images/tech-zip-hoodie-charcoal.jpg',
          '/assets/images/street-hoodie-navy.jpg'
        ],
        offers: ['10% off on first order', 'Cash on Delivery available'],
        stock: 28,
        featured: true,
        badge: '23% Off',
        createdAt: new Date().toISOString()
      },
      {
        id: 'prod_logo_hoodie',
        name: 'Logo Hoodie',
        category: 'Hoodies',
        subcategory: 'Oversize',
        price: 1899,
        comparePrice: 2399,
        rating: 4.8,
        reviewsCount: 205,
        description:
          'Sage olive pullover finished with a tonal woven UrbanFit crest badge. Soft peached cotton exterior with cozy loopback interior.',
        fit: 'Relaxed everyday fit.',
        fabric: '100% Organic Cotton',
        care: 'Machine wash cold, line dry.',
        sizes: ['S', 'M', 'L', 'XL'],
        outOfStockSizes: [],
        colors: [
          { name: 'Olive', hex: '#6F7B5C' },
          { name: 'Beige', hex: '#E4D8C8' },
          { name: 'Charcoal', hex: '#2B2E31' }
        ],
        image: '/assets/images/logo-hoodie-olive.jpg',
        images: [
          '/assets/images/logo-hoodie-olive.jpg',
          '/assets/images/oversize-hoodie-beige.jpg'
        ],
        offers: ['7-Day Easy Exchange', 'Free Shipping'],
        stock: 36,
        featured: true,
        badge: 'Popular',
        createdAt: new Date().toISOString()
      },
      {
        id: 'prod_linen_trousers',
        name: 'Pleated Linen Trousers',
        category: 'Pants',
        subcategory: 'Tailored',
        price: 1599,
        comparePrice: 2199,
        rating: 4.9,
        reviewsCount: 84,
        description:
          'High-waisted double-pleated tailored trousers in breathable cream linen-cotton, designed to pair effortlessly with the Solene Blazer.',
        fit: 'High-rise relaxed straight leg.',
        fabric: '55% Linen, 45% Organic Cotton',
        care: 'Gentle machine wash cold, steam lightly.',
        sizes: ['S', 'M', 'L', 'XL'],
        outOfStockSizes: [],
        colors: [
          { name: 'Beige', hex: '#DDD5C7' },
          { name: 'Brown', hex: '#A58B71' },
          { name: 'Charcoal', hex: '#2E3136' }
        ],
        image: '/assets/images/solene-blazer.jpg',
        images: ['/assets/images/solene-blazer.jpg'],
        offers: ['Pair with Solene Blazer for a complete set'],
        stock: 22,
        featured: false,
        badge: 'Essential',
        createdAt: new Date().toISOString()
      }
    ],
    orders: [
      {
        id: 'ORD-1001',
        userId: 'usr_cust_1',
        customerName: 'Aarav Sharma',
        customerEmail: 'aarav@example.com',
        customerPhone: '+91 98765 43210',
        shippingAddress: {
          street: '42 Linking Road, Bandra West',
          city: 'Mumbai',
          state: 'Maharashtra',
          zip: '400050',
          country: 'India'
        },
        paymentMethod: 'Cash on Delivery',
        items: [
          {
            productId: 'prod_solene_blazer',
            name: 'Solene Blazer',
            image: '/assets/images/solene-blazer.jpg',
            price: 1999,
            size: 'S',
            color: 'Beige',
            quantity: 1
          }
        ],
        subtotal: 1999,
        shippingFee: 0,
        total: 1999,
        status: 'Processing',
        createdAt: new Date(Date.now() - 3600 * 1000 * 2).toISOString()
      }
    ],
    notifications: [
      {
        id: 'notif_1001',
        type: 'NEW_ORDER',
        orderId: 'ORD-1001',
        customerName: 'Aarav Sharma',
        customerEmail: 'aarav@example.com',
        customerPhone: '+91 98765 43210',
        shippingAddress: '42 Linking Road, Bandra West, Mumbai, Maharashtra 400050',
        paymentMethod: 'Cash on Delivery',
        itemsSummary: '1x Solene Blazer (S, Beige)',
        items: [
          {
            productId: 'prod_solene_blazer',
            name: 'Solene Blazer',
            price: 1999,
            size: 'S',
            color: 'Beige',
            quantity: 1
          }
        ],
        total: 1999,
        status: 'Processing',
        read: false,
        createdAt: new Date(Date.now() - 3600 * 1000 * 2).toISOString()
      }
    ]
  };
}

function readDb() {
  ensureDataDir();
  if (!fs.existsSync(DB_PATH)) {
    const initial = createInitialData();
    writeDb(initial);
    return initial;
  }
  const raw = fs.readFileSync(DB_PATH, 'utf-8');
  return JSON.parse(raw);
}

function writeDb(data) {
  ensureDataDir();
  const tempPath = `${DB_PATH}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(data, null, 2), 'utf-8');
  fs.renameSync(tempPath, DB_PATH);
}

module.exports = {
  readDb,
  writeDb,
  DB_PATH
};
