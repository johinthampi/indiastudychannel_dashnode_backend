const express = require('express');
const {
  getAllStates,
  getStateById,
  addState,
  updateState,
  deleteState,
} = require('../controller/state.controller');

const router = express.Router();

router.get("/", getAllStates);
router.get("/:id", getStateById);
router.post("/add", addState);
router.put("/:id", updateState);
router.delete("/:id", deleteState);

module.exports = router;