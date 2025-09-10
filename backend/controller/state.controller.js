
const Country = require("../models/Country.model");
const State = require("../models/state.model");

// Get all states
exports.getAllStates = async (req, res) => {
  try {
    const states = await State.findAll({
      include: {
        model: Country,
        as: "country",
        attributes: ["id", "name"], // Include country id and name
      },
    });
    res.json(states);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get state by ID
exports.getStateById = async (req, res) => {
  try {
    const state = await State.findByPk(req.params.id);
    if (!state) return res.status(404).json({ error: "State not found" });
    res.json(state);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Add new state
exports.addState = async (req, res) => {
  try {
    const { name, country_id } = req.body;
    const state = await State.create({ name, country_id });
    res.status(201).json({ message: "State added successfully", data: state });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update state
exports.updateState = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, country_id } = req.body;
    const state = await State.findByPk(id);

    if (!state) return res.status(404).json({ error: "State not found" });

    state.name = name || state.name;
    state.country_id = country_id || state.country_id;
    await state.save();

    res.json({ message: "State updated successfully", data: state });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete state
exports.deleteState = async (req, res) => {
  try {
    const { id } = req.params;
    const state = await State.findByPk(id);

    if (!state) return res.status(404).json({ error: "State not found" });

    await state.destroy();
    res.json({ message: "State deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};