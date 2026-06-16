const Feedback = require("../models/Feedback");

exports.addFeedback = async (req, res) => {
  try {

    const feedback =
      await Feedback.create(req.body);

    res.status(201).json({
      message: "Feedback Submitted",
      feedback
    });

  } catch (err) {

    res.status(500).json({
      message: err.message
    });

  }
};

exports.getFeedbackByEvent =
async (req, res) => {

  try {

    const feedbacks =
      await Feedback.find({
        eventId: req.params.eventId
      });

    const avgRating =
      feedbacks.reduce(
        (sum, item) =>
          sum + item.rating,
        0
      ) /
      (feedbacks.length || 1);

    res.json({
      avgRating,
      feedbacks
    });

  } catch (err) {

    res.status(500).json({
      message: err.message
    });

  }

};