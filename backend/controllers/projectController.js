import Project from '../models/Project.js';
import Task from '../models/Task.js';

// @desc    Get all projects for logged in user
// @route   GET /api/projects
// @access  Private
export const getProjects = async (req, res) => {
    try {
        const projects = await Project.find({
            $or: [{ owner: req.user._id }, { members: req.user._id }]
        });
        res.json(projects);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a new project
// @route   POST /api/projects
// @access  Private
export const createProject = async (req, res) => {
    const { name, description } = req.body;

    try {
        const project = await Project.create({
            name,
            description,
            owner: req.user._id,
            columns: [
                { id: 'todo', title: 'To Do', taskIds: [] },
                { id: 'inProgress', title: 'In Progress', taskIds: [] },
                { id: 'done', title: 'Done', taskIds: [] }
            ]
        });

        res.status(201).json(project);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single project by ID
// @route   GET /api/projects/:id
// @access  Private
export const getProjectById = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id)
            .populate('owner', 'name email')
            .populate('members', 'name email')
            .populate({
                path: 'columns.taskIds',
                model: 'Task'
            });

        if (project) {
            res.json(project);
        } else {
            res.status(404).json({ message: 'Project not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
