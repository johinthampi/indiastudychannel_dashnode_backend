const Review = require('../models/collegeReviews.model');
const College = require('../models/college.model');
const User = require('../models/user.model');

exports.createReview = async (req, res) => {
  try {
    const { collegeId, rating, comment } = req.body;
    const userId = req.user?.id || req.body.user_id;

    if (!collegeId || !rating || !comment) {
      return res.status(400).json({ message: 'collegeId, rating, and comment are required.' });
    }

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return res.status(400).json({ message: 'Rating must be an integer between 1 and 5.' });
    }

    const college = await College.findByPk(collegeId);
    if (!college) {
      return res.status(404).json({ message: 'College not found' });
    }

    // Create the review
    const newReview = await Review.create({
      collegeId,
      user_id: userId,
      rating,
      comment,
    });

    const populatedReview = await Review.findOne({
      where: { id: newReview.id },
      include: [
        {
          model: User,
          as: 'author',
          attributes: ['id', 'name', 'email'], // add or remove fields as needed
        },
      ],
    });
    // Fetch updated list of reviews for this college
    const reviews = await Review.findAll({
      where: { collegeId },
      include: [
        {
          model: User,
          as: 'author', // This should match your association alias
          attributes: ['id', 'name', 'email'], // adjust as needed
        }
      ],
      order: [['createdAt', 'DESC']],
    });

    return res.status(201).json({
      message: 'Review added successfully.',
      newReview: populatedReview,
      reviews, // updated list
    });
  } catch (error) {
    console.error('Error creating review:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

exports.getReviews = async (req, res) => {
  try {
    const { collegeId } = req.params; // Now properly getting from params
    
    if (!collegeId) {
      return res.status(400).json({ message: 'College ID is required' });
    }

    // Optional: Verify college exists
    const college = await College.findByPk(collegeId);
    if (!college) {
      return res.status(404).json({ message: 'College not found' });
    }

    const reviews = await Review.findAll({
      where: { collegeId },
      include: [
        { 
          model: User, 
          attributes: ['id', 'name'], 
          as: 'author' 
        }
      ],
      order: [['createdAt', 'DESC']],
    });

    return res.json({ reviews });
  } catch (error) {
    console.error('Error fetching reviews:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

exports.updateReview = async (req, res) => {
  console.log("get2");
  try {
    const { id } = req.params;
    const { rating, comment } = req.body;

    const review = await Review.findByPk(id);
    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }

    // Restrict to review owner
    if (req.user && review.userId !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden: You can only edit your own reviews' });
    }

    if (rating && (!Number.isInteger(rating) || rating < 1 || rating > 5)) {
      return res.status(400).json({ message: 'Rating must be an integer between 1 and 5.' });
    }

    review.rating = rating ?? review.rating;
    review.comment = comment ?? review.comment;

    await review.save();

    return res.json(review);
  } catch (error) {
    console.error('Error updating review:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

exports.deleteReview = async (req, res) => {
  try {
    const { id } = req.params;

    const review = await Review.findByPk(id);
    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }

    // Restrict to review owner
    if (req.user && review.userId !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden: You can only delete your own reviews' });
    }

    await review.destroy();

    return res.json({ message: 'Review deleted successfully' });
  } catch (error) {
    console.error('Error deleting review:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

exports.getReviewById = async (req, res) => {
  // console.log("get");
  
  try {
    const { id } = req.params;

    const review = await Review.findByPk(id, {
      include: [
        { model: College, as: 'college' },
        { model: User, attributes: ['id', 'name'], as: 'author' },
      ],
    });

    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }

    return res.json(review);
  } catch (error) {
    console.error('Error fetching review by ID:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};