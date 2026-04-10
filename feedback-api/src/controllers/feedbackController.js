const Feedback = require('../models/Feedback');

// GET /api/v1/feedback
const getAllFeedback = async (req, res) => {
  try {
    const { page = 1, limit = 20, category, rating } = req.query;
    const filter = {};
    if (category && category !== 'all') filter.category = category;
    if (rating) filter.rating = Number(rating);

    const skip = (Number(page) - 1) * Number(limit);
    const [feedbacks, total] = await Promise.all([
      Feedback.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)).lean(),
      Feedback.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: feedbacks,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
};

// POST /api/v1/feedback
const createFeedback = async (req, res) => {
  try {
    const { name, email, message, rating, category } = req.body;
    const feedback = await Feedback.create({ name, email, message, rating, category });
    res.status(201).json({ success: true, data: feedback });
  } catch (err) {
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(', ') });
    }
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
};

// GET /api/v1/feedback/stats
const getStats = async (req, res) => {
  try {
    const [total, avgRating, byCategory] = await Promise.all([
      Feedback.countDocuments(),
      Feedback.aggregate([{ $group: { _id: null, avg: { $avg: '$rating' } } }]),
      Feedback.aggregate([{ $group: { _id: '$category', count: { $sum: 1 } } }]),
    ]);
    res.json({
      success: true,
      data: {
        total,
        averageRating: avgRating[0]?.avg?.toFixed(1) || 0,
        byCategory: byCategory.reduce((acc, cur) => {
          acc[cur._id] = cur.count;
          return acc;
        }, {}),
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = { getAllFeedback, createFeedback, getStats };
