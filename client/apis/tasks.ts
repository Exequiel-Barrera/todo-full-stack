import request  from 'superagent';



export interface Task {
  id: number
  title: string
  description: string
  completed: boolean
}

const rootUrl = '/api/v1/tasks'

export async function getTasks(): Promise<Task[]> {
    const res= await request.get(rootUrl)

    return res.body
}

export async function addTask(newTask: Omit<Task, 'id'>): Promise<Task> {
    const res = await request.post(rootUrl).send(newTask)
    
    return res.body
}   

export async function updateTask(id: number,updatedTask: Partial<Omit<Task, 'id'>>,): Promise<Task> {

    const res =await request.patch  (`${rootUrl}/${id}`).send(updatedTask)

    return res.body
}

export async function deleteTask(id: number): Promise<void> {
    await request.delete(`${rootUrl}/${id}`)
}