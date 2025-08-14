import React from 'react';
import { useFilter } from '../context/FilterContext';

const FilterButtons: React.FC = () => {
  const { filter, setFilter } = useFilter();
  const cls = (active: boolean) => active ? 'bg-blue-500 text-white px-3 py-1 rounded' : 'border px-3 py-1 rounded';

  return (
    <div className="flex gap-2 mt-3">
      <button className={cls(filter === 'all')} onClick={() => setFilter('all')}>All</button>
      <button className={cls(filter === 'active')} onClick={() => setFilter('active')}>Active</button>
      <button className={cls(filter === 'completed')} onClick={() => setFilter('completed')}>Completed</button>
    </div>
  );
};

export default FilterButtons;
