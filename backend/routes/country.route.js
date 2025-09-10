// country.routes.js
const express = require("express");
const {
  addCountry,
  deleteCountry,
  updateCountry,
  getAllCountries,
  getCountryById,
} = require("../controller/country.controller");
const router = express.Router();

router.get("/", getAllCountries);
router.get("/:id", getCountryById);
router.post("/add", addCountry); // For adding
router.delete("/:id", deleteCountry);
router.put("/:id", updateCountry);

module.exports = router;
