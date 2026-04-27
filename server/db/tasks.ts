import db from './connection.ts'

export interface Task {
  id: number;
  title: string;
  priority: number;
  completed: boolean;
}

export async function getAllTasks(): Promise<Task[]> {
    return db('tasks').select('id', 'title', 'priority', 'completed'    )
}

export async function addTask(task: Omit<Task, 'id'>): Promise<Task>{

    const [newTask]= await db('tasks')
    .insert(task)
    .returning(['id', 'title', 'priority', 'completed'])
    return newTask



} 

export async function updateTask(
    id: number, 
    updatedTask: Partial<Omit<Task, 'id'>>): Promise<Task> {
    const [task] = await db('tasks')
    .where({ id })
    .update(updatedTask)
    .returning(['id', 'title', 'priority', 'completed'])
    return task
}

export async function deleteTask(id: number): Promise<void> {
    await db('tasks')
    .where({ id })
    .del()
}
