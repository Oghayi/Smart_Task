const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const taskSchema = new Schema({
    title: {
        type: String,
        required: true,
    },

    description: {
        type: String,
        required: true,
        enum: ["pending", "in progress", "completed"],
        default: "pending",
    },

    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        index: true,
        required: true,
    },

    assignedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        index: true,
         required: true,
    },

}, {
    timestamps: true,
})

export const Task = mongoose.model("Task", taskSchema);

