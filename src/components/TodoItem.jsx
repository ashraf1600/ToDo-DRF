function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <label className="todo-row">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={onToggle}
        />
        <span>{todo.title}</span>
      </label>
      <button className="icon-button" onClick={onDelete}>
        Delete
      </button>
    </div>
  )
}

export default TodoItem
