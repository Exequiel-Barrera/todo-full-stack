import { useQuery } from '@tanstack/react-query'
import { getTasks } from '../apis/tasks.ts'

import AddTodo from './AddTodo.tsx'

function App() {
  const {
    data: tasks,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['tasks'],
    queryFn: getTasks,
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
            <li key={task.id}>
              <span>
                {task.title} (priority: {task.priority})
              </span>
            </li>
          ))}
        </ul>
      </section>

      <footer className="footer"></footer>
    </>
  )
}

export default App