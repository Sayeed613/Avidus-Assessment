const Task = require('../models/Task');
const ActivityLog = require('../models/ActivityLog');

exports.getTasks = async (req, res, next) => {
  try {
    const { status, priority } = req.query;
    const filter = { createdBy: req.user.id };

    if (status) filter.status = status;
    if (priority) filter.priority = priority;

    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.json({ tasks });
  } catch (err) {
    next(err);
  }
};

exports.createTask = async (req, res, next) => {
  try {
    const { title, description, status, priority } = req.body;
    const task = await Task.create({
      title,
      description,
      status,
      priority,
      createdBy: req.user.id,
    });

    await ActivityLog.create({
      userId: req.user.id,
      action: 'task_created',
      details: `Created task: ${task.title}`,
    });

    res.status(201).json({ task });
  } catch (err) {
    next(err);
  }
};

exports.updateTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, createdBy: req.user.id });
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    const { title, description, status, priority } = req.body;
    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (status !== undefined) task.status = status;
    if (priority !== undefined) task.priority = priority;

    await task.save();

    await ActivityLog.create({
      userId: req.user.id,
      action: 'task_updated',
      details: `Updated task: ${task.title}`,
    });

    res.json({ task });
  } catch (err) {
    next(err);
  }
};

exports.deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, createdBy: req.user.id });
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    await ActivityLog.create({
      userId: req.user.id,
      action: 'task_deleted',
      details: `Deleted task: ${task.title}`,
    });

    res.json({ message: 'Task deleted' });
  } catch (err) {
    next(err);
  }
};
