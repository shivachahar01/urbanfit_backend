const ProductModel = require('../models/Product');

exports.getProducts = (req, res) => {
  let products = ProductModel.findAll();
  const { category, subcategory, search, featured, sort } = req.query;

  if (category && category.toLowerCase() !== 'all') {
    products = products.filter(
      (p) => p.category && p.category.toLowerCase() === category.toLowerCase()
    );
  }
  if (subcategory && subcategory.toLowerCase() !== 'all') {
    products = products.filter(
      (p) => p.subcategory && p.subcategory.toLowerCase() === subcategory.toLowerCase()
    );
  }
  if (featured === 'true') {
    products = products.filter((p) => p.featured);
  }
  if (search) {
    const q = search.toLowerCase();
    products = products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        (p.description && p.description.toLowerCase().includes(q)) ||
        (p.category && p.category.toLowerCase().includes(q))
    );
  }

  if (sort === 'price-asc') {
    products = [...products].sort((a, b) => Number(a.price) - Number(b.price));
  } else if (sort === 'price-desc') {
    products = [...products].sort((a, b) => Number(b.price) - Number(a.price));
  } else if (sort === 'rating') {
    products = [...products].sort((a, b) => Number(b.rating || 0) - Number(a.rating || 0));
  }

  res.json(products);
};

exports.getProductById = (req, res) => {
  const product = ProductModel.findById(req.params.id);
  if (!product) {
    return res.status(404).json({ message: 'Product not found.' });
  }
  res.json(product);
};

exports.createProduct = (req, res) => {
  const {
    name,
    category,
    subcategory,
    price,
    comparePrice,
    description,
    fit,
    fabric,
    care,
    sizes,
    outOfStockSizes,
    colors,
    image,
    images,
    offers,
    stock,
    featured,
    badge
  } = req.body;

  if (!name || price === undefined || price === '') {
    return res.status(400).json({ message: 'Product name and price are required.' });
  }

  const primaryImage = image || (Array.isArray(images) && images[0]) || '/assets/images/oversize-hoodie-beige.jpg';
  const gallery =
    Array.isArray(images) && images.length > 0 ? images : [primaryImage];

  const product = {
    id: `prod_${Date.now()}`,
    name: String(name).trim(),
    category: category ? String(category).trim() : 'Hoodies',
    subcategory: subcategory ? String(subcategory).trim() : 'Essentials',
    price: Number(price),
    comparePrice: comparePrice ? Number(comparePrice) : null,
    rating: 4.8,
    reviewsCount: 0,
    description: description ? String(description).trim() : '',
    fit: fit ? String(fit).trim() : 'Regular relaxed fit.',
    fabric: fabric ? String(fabric).trim() : '100% Organic Cotton',
    care: care ? String(care).trim() : 'Machine wash cold, line dry.',
    sizes: Array.isArray(sizes) && sizes.length > 0 ? sizes : ['S', 'M', 'L', 'XL'],
    outOfStockSizes: Array.isArray(outOfStockSizes) ? outOfStockSizes : [],
    colors:
      Array.isArray(colors) && colors.length > 0
        ? colors
        : [{ name: 'Beige', hex: '#D8CFC2' }, { name: 'Black', hex: '#222222' }],
    image: primaryImage,
    images: gallery,
    offers:
      Array.isArray(offers) && offers.length > 0
        ? offers
        : ['7-Day Easy Return & Exchange', 'Cash on Delivery available'],
    stock: stock !== undefined ? Number(stock) : 25,
    featured: Boolean(featured),
    badge: badge ? String(badge).trim() : '',
    createdAt: new Date().toISOString()
  };

  ProductModel.create(product);
  res.status(201).json(product);
};

exports.updateProduct = (req, res) => {
  const existing = ProductModel.findById(req.params.id);
  if (!existing) {
    return res.status(404).json({ message: 'Product not found.' });
  }

  const body = req.body;
  const primaryImage =
    body.image !== undefined
      ? body.image
      : Array.isArray(body.images) && body.images[0]
      ? body.images[0]
      : existing.image;

  const updates = {
    ...(body.name !== undefined ? { name: String(body.name).trim() } : {}),
    ...(body.category !== undefined ? { category: String(body.category).trim() } : {}),
    ...(body.subcategory !== undefined ? { subcategory: String(body.subcategory).trim() } : {}),
    ...(body.price !== undefined ? { price: Number(body.price) } : {}),
    ...(body.comparePrice !== undefined
      ? { comparePrice: body.comparePrice ? Number(body.comparePrice) : null }
      : {}),
    ...(body.description !== undefined ? { description: String(body.description).trim() } : {}),
    ...(body.fit !== undefined ? { fit: String(body.fit).trim() } : {}),
    ...(body.fabric !== undefined ? { fabric: String(body.fabric).trim() } : {}),
    ...(body.care !== undefined ? { care: String(body.care).trim() } : {}),
    ...(body.sizes !== undefined ? { sizes: body.sizes } : {}),
    ...(body.outOfStockSizes !== undefined ? { outOfStockSizes: body.outOfStockSizes } : {}),
    ...(body.colors !== undefined ? { colors: body.colors } : {}),
    image: primaryImage,
    ...(body.images !== undefined
      ? { images: body.images.length ? body.images : [primaryImage] }
      : {}),
    ...(body.offers !== undefined ? { offers: body.offers } : {}),
    ...(body.stock !== undefined ? { stock: Number(body.stock) } : {}),
    ...(body.featured !== undefined ? { featured: Boolean(body.featured) } : {}),
    ...(body.badge !== undefined ? { badge: String(body.badge).trim() } : {}),
    updatedAt: new Date().toISOString()
  };

  const updated = ProductModel.update(req.params.id, updates);
  res.json(updated);
};

exports.deleteProduct = (req, res) => {
  const deleted = ProductModel.remove(req.params.id);
  if (!deleted) {
    return res.status(404).json({ message: 'Product not found.' });
  }
  res.json({ message: 'Product deleted successfully.' });
};

exports.uploadImage = (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No image file provided.' });
  }
  const folder = req.query.type === 'banner' ? '/assets/banners/' : '/assets/images/uploads/';
  const url = `${folder}${req.file.filename}`;
  res.json({ url, filename: req.file.filename });
};
