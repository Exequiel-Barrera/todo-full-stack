import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { addTask } from '../apis/tasks.ts'

function AddTodo() {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState(1)

  const queryClient = useQueryClient()

  const addTaskMutation = useMutation({
    mutationFn: addTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] })
      setTitle('')
      setPriority(1)
    },
  })

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (title.trim() === '') return

    addTaskMutation.mutate({
      title,
      priority,
      completed: false,
    })
  }

  return (
    <form className="add-todo-form" onSubmit={handleSubmit}>
      <label htmlFor="task-title" className="visually-hidden">
        Task title
      </label>

      <input
        id="task-title"
        className="new-todo"
        type="text"
        placeholder="What needs to be done?"
        autoFocus
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        disabled={addTaskMutation.isPending}
      />

      <label htmlFor="task-priority" className="visually-hidden">
        Task priority
      </label>

      <select
        id="task-priority"
        className="priority-select"
        value={priority}
        onChange={(event) => setPriority(Number(event.target.value))}
        disabled={addTaskMutation.isPending}
      >
        <option value={1}>Low priority</option>
        <option value={2}>Medium priority</option>
        <option value={3}>High priority</option>
      </select>

      <button type="submit" className="add-button" disabled={addTaskMutation.isPending}>
        Add Task
      </button>
    </form>
  )
}

export default AddTodo