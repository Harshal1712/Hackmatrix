const Equipment = require("../models/Equipment");

exports.addEquipment = async (req, res) => {
  try {
    const equipment = await Equipment.create(req.body);
    res.status(201).json(equipment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllEquipment = async (req, res) => {
  try {
    const equipment = await Equipment.find().populate("owner");
    res.json(equipment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
