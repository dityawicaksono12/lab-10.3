import React, { useState } from 'react';
import { useTodo } from '../context/TodoContext';

const TodoInput: React.FC = () => {
  const [text, setText] = useState('');
  const { addTodo } = useTodo();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    addTodo(trimmed);
    setText('');
  };

  return (
    <form onSubmit={submit} className="flex gap-2">
      <input
        className="flex-1 px-3 py-2 border rounded shadow-sm dark:bg-slate-800 dark:border-slate-700"
        placeholder="What needs to be done?"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button className="bg-blue-500 text-white px-4 py-2 rounded">Add Todo</button>
    </form>
  );
};

export default TodoInput;
