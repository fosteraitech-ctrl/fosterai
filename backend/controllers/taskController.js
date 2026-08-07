import Task from "../model/taskSchema.js";
import TraineeIntern from "../model/TraineeIntern.js";
import Trainer from "../model/trainerSchema.js";

export const createTask = async (req, res) => {
  try {
    const { title, description, assignedTo, assignedBy, dueDate } = req.body;

    const trainee = await TraineeIntern.findByPk(assignedTo);
    if (!trainee) {
      return res.status(404).json({ message: "Trainee not found" });
    }

    const trainer = await Trainer.findByPk(assignedBy);
    if (!trainer) {
      return res.status(404).json({ message: "Trainer not found" });
    }

    const task = await Task.create({
      title,
      description,
      assignedTo: trainee._id,
      assignedToName: trainee.fullName,
      assignedBy: trainer._id,
      assignedByName: trainer.trainer_name,
      dueDate,
    });

    res.status(201).json({ message: "Task created successfully", task });
  } catch (error) {
    console.error("Error creating task:", error);
    res.status(500).json({ message: "Failed to create task", error });
  }
};

export const getTasksByTrainee = async (req, res) => {
  try {
    const tasks = await Task.findAll({ order: [["createdAt", "DESC"]] });
    res.status(200).json({ tasks });
  } catch (error) {
    console.error("Error fetching task:", error);
    res.status(500).json({ message: "Failed to fetch task", error });
  }
};

export const updateTaskStatus = async (req, res) => {
  try {
    const task = await Task.findByPk(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    await task.update(req.body);
    res.status(200).json({ message: "Task updated successfully", task });
  } catch (error) {
    console.error("Error updating task status:", error);
    res.status(500).json({ message: "Failed to update task status", error });
  }
};

export const deleteTask = async (req, res) => {
  try {
    if (!req.params.id) {
      return res.status(400).json({ message: "Task ID is required" });
    }

    const deletedCount = await Task.destroy({ where: { _id: req.params.id } });
    if (!deletedCount) {
      return res.status(404).json({ message: "Task not found or already deleted" });
    }

    return res.status(200).json({ message: "Task deleted successfully" });
  } catch (error) {
    console.error("Error deleting task:", error);
    res.status(500).json({ message: "Failed to delete task", error });
  }
};
