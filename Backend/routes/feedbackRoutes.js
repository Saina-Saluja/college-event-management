const express = require("express");

const router = express.Router();

const {
  addFeedback,
  getFeedbackByEvent
} = require(
  "../controllers/feedbackController"
);

router.post("/", addFeedback);

router.get(
  "/:eventId",
  getFeedbackByEvent
);

module.exports = router;