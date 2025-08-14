import React, { createContext, useContext, useEffect, useReducer } from 'react';
import type { Todo } from '../types';

type State = {
  todos: Todo[];
};

type Action =
  | { type: 'ADD'; text: string }
  | { type: 'TOGGLE'; id: number }
  | { type: 'DELETE'; id: number }
  | { type: 'EDIT'; id: number; text: string }
  | { type: 'CLEAR_COMPLETED' }
  | { type: 'SET'; todos: Todo[] };

const initialState: State = { todos: [] };

const todoReducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'ADD': {
      const nextId = state.todos.length ? Math.max(...state.todos.map(t => t.id)) + 1 : 1;
      const newTodo: Todo = { id: nextId, text: action.text, completed: false };
      return { todos: [newTodo, ...state.todos] };
    }
    case 'TOGGLE':
      return { todos: state.todos.map(t => (t.id === action.id ? { ...t, completed: !t.completed } : t)) };
    case 'DELETE':
      return { todos: state.todos.filter(t => t.id !== action.id) };
    case 'EDIT':
      return { todos: state.todos.map(t => (t.id === action.id ? { ...t, text: action.text } : t)) };
    case 'CLEAR_COMPLETED':
      return { todos: state.todos.filter(t => !t.completed) };
    case 'SET':
      return { todos: action.todos };
    default:
      return state;
  }
};

type TodoContextType = {
  todos: Todo[];
  addTodo: (text: string) => void;
  toggleTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
  editTodo: (id: number, text: string) => void;
  clearCompleted: () => void;
};

const TodoContext = createContext<TodoContextType | undefined>(undefined);

export const TodoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(todoReducer, initialState, () => {
    try {
      const raw = localStorage.getItem('todos');
      return raw ? { todos: JSON.parse(raw) as Todo[] } : initialState;
    } catch {
      return initialState;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('todos', JSON.stringify(state.todos));
    } catch {}
  }, [state.todos]);

  const value: TodoContextType = {
    todos: state.todos,
    addTodo: (text) => dispatch({ type: 'ADD', text }),
    toggleTodo: (id) => dispatch({ type: 'TOGGLE', id }),
    deleteTodo: (id) => dispatch({ type: 'DELETE', id }),
    editTodo: (id, text) => dispatch({ type: 'EDIT', id, text }),
    clearCompleted: () => dispatch({ type: 'CLEAR_COMPLETED' })
  };

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
};

export const useTodo = () => {
  const ctx = useContext(TodoContext);
  if (!ctx) throw new Error('useTodo must be used within TodoProvider');
  return ctx;
};
