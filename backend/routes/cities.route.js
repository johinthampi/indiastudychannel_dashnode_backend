
const express = require("express");
const {
  addCity,
  deleteCity,
  updateCity,
  getAllCities,
  getCityById,
  // getCitiesByUniversity,
  // getCitiesByCollege
} = require("../controller/cities.controller");
const router = express.Router();

// Basic CRUD routes
router.get("/", getAllCities);
router.get("/:id", getCityById);
router.post("/add", addCity);
router.delete("/:id", deleteCity);
router.put("/:id", updateCity);

// Additional custom routes
// router.get("/university/:university_id", getCitiesByUniversity);
// router.get("/college/:college_id", getCitiesByCollege);

module.exports = router;