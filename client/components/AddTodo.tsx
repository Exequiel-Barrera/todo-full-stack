import {useState} from 'react'
import{useMutation, useQueryClient} from '@tanstack/react-query'
import {addTask} from '../apis/tasks.ts'


function AddTodo() {

  const [title, setTitle] = useState('')
  const queryClient = useQueryClient()

  const addTaskMutation = useMutation({
    mutationFn: addTask,
    onSuccess: () => {
      queryClient.invalidateQueries({queryKey: ['tasks']})
    }
  })

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (title.trim() === '') return

    addTaskMutation.mutate({
      title,
      priority: 1,
      completed: false,
     
    })
  }
  return (
    <form onSubmit={handleSubmit}>
      <input 
      className="new-todo"
      placeholder="What needs to be done?"
      autoFocus={true}
      value={title}
      onChange={(e) => setTitle(e.target.value)}
      />
    </form>
  )
}
export default AddTodo
