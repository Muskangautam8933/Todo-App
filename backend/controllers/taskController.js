const Task = require("../models/task");

//POST /tasks -> create tasks
const createTask = async (req, res) => {
  try {
    const { title } = req.body;
    const newTask = new Task({ title });
    await newTask.save();
    res.status(200).json(newTask);
  } catch (error) {
    res.status(500).json({ error: "Failed to create task" });
  }
};


//GET /tasks -> get all tasks
const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find();
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ error: "Error while fetching tasks" });
  }
};


//Updated Task
const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, completed } = req.body;

    const updateTask = await Task.findByIdAndUpdate(
      id,
      { title, completed },
      { new: true }
    );

    if (!updateTask) {
      return res.status(404).json({ error: "Task not found" });
    }
    res.status(200).json({message: "Task Updated Succesfully",task: updateTask,});
  } catch (error) {
    res.status(500).json({ error: "Error while updating task" });
  }
};



//Deleted task
const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedTask = await Task.findByIdAndDelete(id);

    if (!deletedTask) {
      return res.status(404).json({ error: "Task not found" });
    }
    res.status(200).json({ message: "Task Deleted succesfully" });
  } catch (error) {
    res.status(500).json({ error: "Error while deleting tasks" });
  }
};

module.exports = { createTask, getTasks, updateTask, deleteTask };
