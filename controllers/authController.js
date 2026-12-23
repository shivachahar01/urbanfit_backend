const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const UserModel = require('../models/User');
const { JWT_SECRET } = require('../middleware/authMiddleware');

function generateToken(user) {
  return jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
}

function sanitizeUser(user) {
  const { password, ...rest } = user;
  return rest;
}

exports.register = (req, res) => {
  const { name, email, password, phone, address } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Name, email, and password are required.' });
  }
  const existing = UserModel.findByEmail(email);
  if (existing) {
    return res.status(409).json({ message: 'An account with this email already exists.' });
  }
  const newUser = {
    id: `usr_${Date.now()}`,
    name: String(name).trim(),
    email: String(email).trim().toLowerCase(),
    password: bcrypt.hashSync(password, 10),
    phone: phone ? String(phone).trim() : '',
    address: address ? String(address).trim() : '',
    role: 'customer',
    createdAt: new Date().toISOString()
  };
  UserModel.create(newUser);
  const token = generateToken(newUser);
  res.status(201).json({ user: sanitizeUser(newUser), token });
};

exports.login = (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }
  const user = UserModel.findByEmail(email);
  if (!user || !bcrypt.compareSync(password, user.password)) {
    return res.status(401).json({ message: 'Invalid email or password.' });
  }
  const token = generateToken(user);
  res.json({ user: sanitizeUser(user), token });
};

exports.getMe = (req, res) => {
  res.json({ user: req.user });
};

exports.updateProfile = (req, res) => {
  const { name, phone, address, shippingAddress } = req.body;
  const normalizedShippingAddress =
    shippingAddress && typeof shippingAddress === 'object'
      ? {
          street: String(shippingAddress.street || '').trim(),
          city: String(shippingAddress.city || '').trim(),
          state: String(shippingAddress.state || '').trim(),
          zip: String(shippingAddress.zip || '').trim(),
          country: String(shippingAddress.country || 'India').trim()
        }
      : null;
  const formattedAddress = normalizedShippingAddress
    ? [
        normalizedShippingAddress.street,
        normalizedShippingAddress.city,
        normalizedShippingAddress.state,
        normalizedShippingAddress.zip,
        normalizedShippingAddress.country
      ]
        .filter(Boolean)
        .join(', ')
    : undefined;

  const updated = UserModel.update(req.user.id, {
    ...(name !== undefined ? { name: String(name).trim() } : {}),
    ...(phone !== undefined ? { phone: String(phone).trim() } : {}),
    ...(address !== undefined ? { address: String(address).trim() } : {}),
    ...(normalizedShippingAddress
      ? {
          address: formattedAddress,
          shippingAddress: normalizedShippingAddress
        }
      : {})
  });
  if (!updated) {
    return res.status(404).json({ message: 'User not found.' });
  }
  res.json({ user: sanitizeUser(updated) });
};

exports.getWishlist = (req, res) => {
  res.json({ wishlist: req.user.wishlist || [] });
};

exports.updateWishlist = (req, res) => {
  if (!Array.isArray(req.body.wishlist)) {
    return res.status(400).json({ message: 'Wishlist must be an array.' });
  }

  const wishlist = [...new Set(req.body.wishlist.map(String))];
  const updated = UserModel.update(req.user.id, { wishlist });
  if (!updated) {
    return res.status(404).json({ message: 'User not found.' });
  }
  res.json({ wishlist: updated.wishlist || [] });
};
