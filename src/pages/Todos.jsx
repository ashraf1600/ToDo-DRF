import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'
import { useAuth } from '../context/AuthContext'
import TodoItem from '../components/TodoItem'

function Todos() {
  const { logout, user } = useAuth()
  const navigate = useNavigate()
  const [todos, setTodos] = useState([])
  const [newTodo, setNewTodo] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [submitLoading, setSubmitLoading] = useState(false)

  useEffect(() => {
    const fetchTodos = async () => {
      setLoading(true)
      setError(null)
      try {
        const response = await api.get('todos/')
        setTodos(response.data)
      } catch (err) {
        setError('Unable to load todos. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchTodos()
  }, [])

  const handleAddTodo = async (event) => {
    event.preventDefault()
    if (!newTodo.trim()) return

    setSubmitLoading(true)
    setError(null)

    try {
      const response = await api.post('todos/', {
        title: newTodo.trim(),
        completed: false,
      })
      setTodos((prev) => [response.data, ...prev])
      setNewTodo('')
    } catch (err) {
      setError('Unable to create todo. Please try again.')
    } finally {
      setSubmitLoading(false)
    }
  }

  const handleToggle = async (todo) => {
    try {
      const response = await api.put(`todos/${todo.id}/`, {
        title: todo.title,
        completed: !todo.completed,
      })
      setTodos((prev) => prev.map((item) => (item.id === todo.id ? response.data : item)))
    } catch (err) {
      setError('Unable to update todo. Please refresh and try again.')
    }
  }

  const handleDelete = async (id) => {
    try {
      await api.delete(`todos/${id}/`)
      setTodos((prev) => prev.filter((todo) => todo.id !== id))
    } catch (err) {
      setError('Unable to delete todo. Please refresh and try again.')
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="page-shell">
      <div className="card todos-card">
        <div className="header-row">
          <div>
            <h1>My Todos</h1>
            <p>Welcome back{user ? `, ${user}` : ''}! Manage your tasks below.</p>
          </div>
          <button className="secondary-button" onClick={handleLogout}>
            Logout
          </button>
        </div>

        <form className="todo-form" onSubmit={handleAddTodo}>
          <input
            type="text"
            value={newTodo}
            onChange={(event) => setNewTodo(event.target.value)}
            placeholder="Add a new todo"
            disabled={submitLoading}
          />
          <button type="submit" disabled={submitLoading}>
            {submitLoading ? 'Adding...' : 'Add Todo'}
          </button>
        </form>

        {loading ? (
          <div className="status-message">Loading todos...</div>
        ) : error ? (
          <div className="status-message error-message">{error}</div>
        ) : todos.length === 0 ? (
          <div className="status-message">No todos yet. Add one to get started.</div>
        ) : (
          <div className="todo-list">
            {todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={() => handleToggle(todo)}
                onDelete={() => handleDelete(todo.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Todos
