import React from 'react';
import { TodoProvider } from './context/TodoContext';
import { FilterProvider } from './context/FilterContext';
import { ThemeProvider } from './context/ThemeContext';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import FilterButtons from './components/FilterButtons';
import ThemeToggle from './components/ThemeToggle';

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <TodoProvider>
        <FilterProvider>
          <div className="min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-white p-6">
            <div className="max-w-2xl mx-auto bg-slate-50 dark:bg-slate-800 p-6 rounded shadow">
              <div className="flex justify-between items-center mb-4">
                <h1 className="text-2xl font-bold">Todo App (Context API)</h1>
                <ThemeToggle />
              </div>

              <TodoInput />
              <FilterButtons />
              <TodoList />
            </div>
          </div>
        </FilterProvider>
      </TodoProvider>
    </ThemeProvider>
  );
};

export default App;
