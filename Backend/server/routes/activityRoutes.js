const express = require("express");

const {
  createActivity,
  getActivities,
  updateActivity,
  deleteActivity,
  exportActivitiesCSV,
} = require("../controllers/activityController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();


// =====================================
// EXPORT ACTIVITY LOGS AS CSV
// =====================================

router.get("/export/csv", protect, exportActivitiesCSV);



// =====================================
// CREATE
// =====================================

router.post("/", protect, createActivity);


// =====================================
// GET ALL
// =====================================

router.get("/", protect, getActivities);


// =====================================
// UPDATE
// =====================================

router.put("/:id", protect, updateActivity);


// =====================================
// DELETE
// =====================================

router.delete("/:id", protect, deleteActivity);


module.exports = router;