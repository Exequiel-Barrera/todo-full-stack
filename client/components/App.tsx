import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { deleteTask, getTasks, updateTask } from '../apis/tasks.ts'

import AddTodo from './AddTodo.tsx'

function App() {
  const queryClient = useQueryClient()

  const {
    data: tasks,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['tasks'],
    queryFn: getTasks,
  })

  const updateTaskMutation = useMutation({
    mutationFn: ({
      id,
      completed,
    }: {
      id: number
      completed: boolean
    }) => updateTask(id, { completed }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] })
    },
  })

  const deleteTaskMutation = useMutation({
    mutationFn: deleteTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] })
    },
  })

  if (isLoading) return <p>Loading...</p>
  if (isError) return <p>Something went wrong</p>

  return (
    <>
      <header className="header">
        <h1 className="app-title">My Task Manager</h1>
        <AddTodo />
      </header>

      <section className="main" aria-label="Task list">
        <ul className="todo-list">
          {tasks?.map((task) => (
            <li key={task.id} className={task.completed ? 'completed' : ''}>
              <div className="view task-row">
                <input
                  id={`task-${task.id}`}
                  className="toggle"
                  type="checkbox"
                  checked={task.completed}
                  onChange={() =>
                    updateTaskMutation.mutate({
                      id: task.id,
                      completed: !task.completed,
                    })
                  }
                />

                <label htmlFor={`task-${task.id}`} className="task-title">
                  {task.title}
                  <span className="priority">Priority: {task.priority}</span>
                </label>

                <button
                  type="button"
                  className="destroy"
                  onClick={() => deleteTaskMutation.mutate(task.id)}
                  aria-label={`Delete ${task.title}`}
                />
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

export default App