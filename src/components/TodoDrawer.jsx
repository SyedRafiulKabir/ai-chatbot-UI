import { useState } from "react";
import { X, Plus, Trash2, CheckCircle2, Circle } from "lucide-react";

export default function TodoDrawer({
  isOpen,
  onClose,
  todos,
  onAdd,
  onToggle,
  onDelete,
}) {
  const [task, setTask] = useState("");

  if (!isOpen) return null;

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!task.trim()) return;
    await onAdd(task.trim());
    setTask("");
  };

  return (
    <aside className="todo-drawer">
      <div className="todo-header">
        <h3>My To-Dos</h3>
        <button type="button" className="icon-btn" onClick={onClose}>
          <X size={18} />
        </button>
      </div>

      <form onSubmit={handleAdd} className="todo-form">
        <input
          type="text"
          placeholder="Add a task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button type="submit" className="todo-add-btn" title="Add task">
          <Plus size={16} />
        </button>
      </form>

      <div className="todo-list">
        {todos.length === 0 ? (
          <p className="empty-hint">
            No tasks yet. Add one above or ask the AI to add a task for you!
          </p>
        ) : (
          todos.map((item) => (
            <div
              key={item._id}
              className={`todo-item ${item.completed ? "completed" : ""}`}
            >
              <button
                type="button"
                className="todo-check"
                onClick={() => onToggle(item)}
              >
                {item.completed ? (
                  <CheckCircle2 size={18} />
                ) : (
                  <Circle size={18} />
                )}
              </button>
              <span className="todo-text">{item.task}</span>
              <button
                type="button"
                className="icon-btn danger"
                onClick={() => onDelete(item._id)}
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))
        )}
      </div>
    </aside>
  );
}
