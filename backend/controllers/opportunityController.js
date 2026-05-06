const Opportunity = require('../models/Opportunity');
const User = require('../models/User');

const getAll = async (req, res) => {
  try {
    const { category } = req.query;
    const filter = { isActive: true };
    if (category) filter.category = category;
    const opportunities = await Opportunity.find(filter).sort({ deadline: 1 });
    res.json(opportunities);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getById = async (req, res) => {
  try {
    const opp = await Opportunity.findById(req.params.id).populate('createdBy', 'name email');
    if (!opp) return res.status(404).json({ message: 'Not found' });
    res.json(opp);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const create = async (req, res) => {
  try {
    const opp = await Opportunity.create({ ...req.body, createdBy: req.user.id });
    res.status(201).json(opp);
  } catch (err) {
    console.error('create error:', err.message);
    res.status(500).json({ message: err.message });
  }
};

const update = async (req, res) => {
  try {
    const opp = await Opportunity.findById(req.params.id);
    if (!opp) return res.status(404).json({ message: 'Not found' });
    Object.assign(opp, req.body);
    opp.markModified('details');
    await opp.save();
    res.json(opp);
  } catch (err) {
    console.error('update error:', err.message);
    res.status(500).json({ message: err.message });
  }
};

const remove = async (req, res) => {
  try {
    await Opportunity.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const register = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (user.registeredOpportunities.includes(req.params.id))
      return res.status(400).json({ message: 'Already registered' });
    user.registeredOpportunities.push(req.params.id);
    await user.save();
    // increment count on the opportunity
    await Opportunity.findByIdAndUpdate(req.params.id, { $inc: { registeredCount: 1 } });
    res.json({ message: 'Registered successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getBookmarked = async (req, res) => {
  try {
    console.log('getBookmarked called for user:', req.user.id);
    const user = await User.findById(req.user.id).populate('registeredOpportunities');
    console.log('user found:', user?.email, 'bookmarks:', user?.registeredOpportunities?.length);
    res.json(user.registeredOpportunities);
  } catch (err) {
    console.error('getBookmarked error:', err.message);
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAll, getById, create, update, remove, register, getBookmarked };
