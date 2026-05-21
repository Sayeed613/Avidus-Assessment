const ActivityLog = require('../models/ActivityLog');

exports.getMyLogs = async (req, res, next) => {
  try {
    const logs = await ActivityLog.find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .limit(20);
    res.json({ logs });
  } catch (err) {
    next(err);
  }
};
