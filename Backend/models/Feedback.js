const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema(
  {
    eventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true
    },
    userName: String,
    rating: {
      type: Number,
      min: 1,
      max: 5
    },
    comment: String
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  "Feedback",
  feedbackSchema
);