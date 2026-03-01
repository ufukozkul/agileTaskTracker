import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    members: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    }],
    // Kanban columns structure
    columns: [{
        id: { type: String, required: true },
        title: { type: String, required: true },
        taskIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Task' }]
    }]
}, { timestamps: true });

export default mongoose.model('Project', projectSchema);
