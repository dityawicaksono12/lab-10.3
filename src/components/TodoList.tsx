import React from 'react';
import { useTodo } from '../context/TodoContext';
import { useFilter } from '../context/FilterContext';
import TodoItem from './TodoItem';

const TodoList: React.FC = () => {
  const { todos, clearCompleted } = useTodo();
  const { filter } = useFilter();

  const visible = todos.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  return (
    <div className="mt-4">
      {visible.length === 0 ? (
        <p className="text-center text-slate-500">No todos yet! Add one above.</p>
      ) : (
        <ul className="divide-y">
          {visible.map(t => <TodoItem key={t.id} todo={t} />)}
        </ul>
      )}

      <div className="flex justify-between items-center mt-3">
        <small className="text-sm text-slate-500">{todos.length} items</small>
        <div className="flex gap-2">
          <button onClick={clearCompleted} className="text-sm text-red-600">Clear Completed</button>
        </div>
      </div>
    </div>
  );
};

export default TodoList;
