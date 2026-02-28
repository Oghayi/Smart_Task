const { Task } = require("../models/tasks.model");

const createTask = async (req, res) => {
    try {
        const {title, description, createdBy, assignedTo} = req.body;
    if (!title || !description || !createdBy  || !assignedTo) {
        return res.status(400).json({ message: "Please provide all required fields" });  
    } 
    const task = await Task.create({title, description, createdBy: req.user._id, assignedTo})
    return res.status(201).json({ message: "Task created successfully", task });
    } catch (error) {
        return res.status(500).json({ message: "Error creating task", error: error.message });
    }
}; 

const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find().populate("createdBy", "name email").populate("assignedTo", "name email").lean();
    return res.status(200).json({ message: "Tasks retrieved successfully", tasks });
    } catch (error) {
        return res.status(500).json({ message: "Error retrieving tasks", error: error.message });
    }
};

const updateTask = async (req, res) => {
    try {
        if (Object.keys(req.body).length ===0) {
            return res.status(400).json({message: "Please provide data to update"})
        }
        const updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body, {new: true});
        if (!updatedTask) {
            return res.status(404).json({message: "Task not found"});
        }
        if (!updatedTask.createdBy.equals(req.user._id))

      return res.status(403).json({ message: "Not allowed" });

    Object.assign(updatedTask, req.body);
        return res.status(200).json({message: "Task updated successfully", task: updatedTask});
    } catch (error) {
        return res.status(500).json({ message: "Error updating task", error: error.message });
    }
};

const deleteTask = async (req, res) => {
    try {
        const deleted = await Task.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({message: "Task not found"});
    if (!deleted.createdBy.equals(req.user._id))
        return res.status(403).json({ message: "Not allowed" });
    return res.status(200).json({message: "Task deleted successfully"});
} catch (error) {
        return res.status(500).json({ message: "Error deleting task", error: error.message });
    }

}

export {createTask, getTasks, updateTask, deleteTask}