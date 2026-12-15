import { useState } from 'react';

const FILTER_OPTIONS = ['Semua', 'Aktif', 'Selesai'];

function TaskList({ tasks, onToggleTask, onDeleteTask }) {
  const [filter, setFilter] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');

  // Penyaringan status dan pencarian kata kunci
  const filteredTasks = tasks.filter((task) => {
    const matchFilter =
      filter === 'Semua' ||
      (filter === 'Aktif' && !task.completed) ||
      (filter === 'Selesai' && task.completed);

    const matchSearch = task.title
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase());

    return matchFilter && matchSearch;
  });

  return (
    <section>
      <div className="controls-bar">
        <div className="filter-tabs">
          {FILTER_OPTIONS.map((item) => (
            <button
              key={item}
              type="button"
              className={`filter-btn ${filter === item ? 'active' : ''}`}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <input
          type="text"
          className="search-input"
          placeholder="Cari judul tugas..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {filteredTasks.length === 0 ? (
        <p className="kosong">Tidak ada tugas pada kategori ini.</p>
      ) : (
        <ul className="task-list">
          {filteredTasks.map((task) => (
            <li
              key={task.id}
              className={`task-item ${task.completed ? 'completed' : ''}`}
            >
              <div className="task-left">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => onToggleTask(task.id)}
                />
                <span className="task-title">{task.title}</span>
              </div>

              <div className="task-actions">
                <span className={`badge badge-${task.priority}`}>
                  {task.priority}
                </span>
                <button
                  type="button"
                  className="btn-delete"
                  onClick={() => onDeleteTask(task.id)}
                >
                  Hapus
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default TaskList;
