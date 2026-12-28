import { Review, User } from "../Models/index.js";
import { normalize } from "../utils/response.js";

export const createReview = async (req, res) => {
  try {
    const { sellerId, rating, comment } = req.body;

    // Prevent self-review (optional but good practice)
    if (String(req.user._id) === String(sellerId)) {
      return res.status(400).json({ message: "You cannot review yourself." });
    }

    const review = await Review.create({
      reviewerId: req.user._id,
      sellerId,
      rating,
      comment,
    });

    await review.reload({ include: [{ model: User, as: "reviewer", attributes: ["id", "name", "email"] }] });
    res.status(201).json(normalize(review));
  } catch (err) {
    console.error("❌ Error creating review:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const getReviewsForSeller = async (req, res) => {
  try {
    const { sellerId } = req.params;

    // ✅ Fix: Proper find + filter + populate + sort
    const reviews = await Review.findAll({
      where: { sellerId },
      include: [{ model: User, as: "reviewer", attributes: ["id", "name", "email"] }],
      order: [["createdAt", "DESC"]],
    });

    res.json(normalize(reviews));
  } catch (err) {
    console.error("❌ Error fetching reviews:", err);
    res.status(500).json({ message: "Server error" });
  }
};
