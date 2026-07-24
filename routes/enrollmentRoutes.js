const express = require("express");
const router = express.Router();

const {
  createEnrollment,
  getEnrollments,
  getEnrollmentById,
  deleteEnrollment,
} = require("../controllers/enrollmentController");

router.post("/", createEnrollment);
router.get("/", getEnrollments);
router.get("/:id", getEnrollmentById);
router.delete("/:id", deleteEnrollment);

module.exports = router;