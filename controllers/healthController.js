const HealthData = require('../models/HealthData');

// @desc    Get all health data for user
// @route   GET /api/health
// @access  Private
const getHealthData = async (req, res) => {
  const healthData = await HealthData.find({ user: req.user.id }).sort({ date: -1 });
  res.status(200).json(healthData);
};

// @desc    Add health data
// @route   POST /api/health
// @access  Private
const addHealthData = async (req, res) => {
  const { date, caloriesConsumed, stepsWalked, waterIntake, sleepHours, meals, exercise } = req.body;

  const healthData = await HealthData.create({
    user: req.user.id,
    date: date || Date.now(),
    caloriesConsumed,
    stepsWalked,
    waterIntake,
    sleepHours,
    meals,
    exercise,
  });

  res.status(201).json(healthData);
};

// @desc    Update health data
// @route   PUT /api/health/:id
// @access  Private
const updateHealthData = async (req, res) => {
  const healthData = await HealthData.findById(req.params.id);

  if (!healthData) {
    return res.status(404).json({ message: 'Health record not found' });
  }

  // Check for user
  if (!req.user) {
    return res.status(401).json({ message: 'User not found' });
  }

  // Make sure the logged in user matches the health data user
  if (healthData.user.toString() !== req.user.id) {
    return res.status(401).json({ message: 'User not authorized' });
  }

  const updatedHealthData = await HealthData.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.status(200).json(updatedHealthData);
};

// @desc    Delete health data
// @route   DELETE /api/health/:id
// @access  Private
const deleteHealthData = async (req, res) => {
  const healthData = await HealthData.findById(req.params.id);

  if (!healthData) {
    return res.status(404).json({ message: 'Health record not found' });
  }

  // Check for user
  if (!req.user) {
    return res.status(401).json({ message: 'User not found' });
  }

  // Make sure the logged in user matches the health data user
  if (healthData.user.toString() !== req.user.id) {
    return res.status(401).json({ message: 'User not authorized' });
  }

  await healthData.deleteOne();

  res.status(200).json({ id: req.params.id });
};

module.exports = {
  getHealthData,
  addHealthData,
  updateHealthData,
  deleteHealthData,
};
