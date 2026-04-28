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
        <h1>todos</h1>
        <AddTodo />
      </header>

      <section className="main">
        <ul>
          {tasks?.map((task) => (
            <li key={task.id} className={task.completed ? 'completed' : ''}>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() =>
                  updateTaskMutation.mutate({
                    id: task.id,
                    completed: !task.completed,
                  })
                }
              />

              <span>
                {task.title} (priority: {task.priority})
              </span>

              <button onClick={() => deleteTaskMutation.mutate(task.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      </section>

      <footer className="footer"></footer>
    </>
  )
}

export default App