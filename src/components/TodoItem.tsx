import React, { useState } from 'react';
import type { Todo } from '../types';
import { useTodo } from '../context/TodoContext';

const TodoItem: React.FC<{ todo: Todo }> = ({ todo }) => {
  const { toggleTodo, deleteTodo, editTodo } = useTodo();
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(todo.text);

  const save = () => {
    const t = text.trim();
    if (t) editTodo(todo.id, t);
    setEditing(false);
  };

  return (
    <li className="flex items-center justify-between py-2 border-b dark:border-slate-700">
      <div className="flex items-center gap-3">
        <input type="checkbox" checked={todo.completed} onChange={() => toggleTodo(todo.id)} />
        {editing ? (
          <input
            className="px-2 py-1 border rounded dark:bg-slate-800"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onBlur={save}
            onKeyDown={(e) => e.key === 'Enter' && save()}
            autoFocus
          />
        ) : (
          <span className={`select-none ${todo.completed ? 'line-through text-slate-400' : ''}`}>{todo.text}</span>
        )}
      </div>

      <div className="flex gap-2">
        <button onClick={() => setEditing(prev => !prev)} className="text-sm text-indigo-600">Edit</button>
        <button onClick={() => deleteTodo(todo.id)} className="text-sm text-red-600">Delete</button>
      </div>
    </li>
  );
};

export default TodoItem;
