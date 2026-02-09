import { useEffect, useState } from "react"
import TodoContext from "./TodoContext"

const TODOS = "todos"

export function TodoProvider({ children }) {

  const savedTodo = localStorage.getItem(TODOS)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [todos, setTodos] = useState(savedTodo ? JSON.parse(savedTodo) : [])
  const [selectedTodo, setSelectedTodo] = useState()

   const openTodoDialog = () => setIsDialogOpen(true)
   const closeTodoDialog = () => setIsDialogOpen(false)

  useEffect(() => {
    localStorage.setItem(TODOS, JSON.stringify(todos))
  }, [todos])

  const AddTodo = (formData) => {
    const description = formData.get("description")
    setTodos(prevState => {
      const todo = {
        id: prevState.length + 1,
        description,
        completed: false,
        createdAt: new Date().toISOString().slice(0, 10)
      }
      return [...prevState, todo]
    })

  }

  const toggleTodoCompleted = (todo) => {
    setTodos(prevState => {
      return prevState.map(t => {
        if(t.id === todo.id){
          return {...t, completed: !t.completed}
        }
        return t
      })
    })
  }

  const editTodo = (formData) => {
    setTodos(prevState => {
      return prevState.map(t => {
        if(t.id === selectedTodo.id){
          return {...t, description: formData.get("description")}
        }
        return t
      })
    })
  }

  const removeTodo = (todo) => {
    setTodos(prevState => {
      return prevState.filter(t => t.id !== todo.id)
    })
  }

  const openFormTodoDialog = (todo) => {
    if(todo){
      setSelectedTodo(todo)
    }
    setIsDialogOpen(true)
  }

  const closeFormTodoDialog = () => {
    setSelectedTodo(null)
    setIsDialogOpen(false)
  }
  
  return (
    <TodoContext value={{todos, AddTodo, toggleTodoCompleted, removeTodo, isDialogOpen, openTodoDialog, closeTodoDialog, openFormTodoDialog, closeFormTodoDialog, selectedTodo, editTodo}}>
      {children}
    </TodoContext>
  );
}