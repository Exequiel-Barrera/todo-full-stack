import express from 'express';
import * as db from '../db/tasks.ts'

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const tasks = await db.getAllTasks()
    res.json(tasks)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Failed to fetch tasks' })
  }
})

router.post('/', async (req, res) => {  
    try {
        const newTask = await db.addTask(req.body);
        res.status(201).json(newTask);
    } catch (error) {
        res.status(500).json({ error: 'Failed to add task' });
    }
});

router.patch('/:id', async (req, res) => {
    try {
        const updatedTask = await db.updateTask(Number(req.params.id), req.body);
        res.json(updatedTask);
    } catch (error) {
        res.status(500).json({ error: 'Failed to update task' });
    }
}); 

router.delete('/:id', async (req, res) => {
    try {
        await db.deleteTask(Number(req.params.id));
        res.status(204).end();
    }   catch (error) {
        res.status(500).json({ error: 'Failed to delete task' });
    }
});

export default router;