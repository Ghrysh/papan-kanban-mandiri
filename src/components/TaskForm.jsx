import { useState } from 'react';

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('Sedang');

  const trimmedTitle = title.trim();
  const isInvalid = trimmedTitle.length === 0 || title.length > 60;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isInvalid) return;

    onAddTask({
      id: Date.now(),
      title: trimmedTitle,
      priority,
      completed: false,
    });

    setTitle('');
    setPriority('Sedang');
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <input
          type="text"
          className="input-title"
          placeholder="Tulis judul tugas baru (maks. 60 karakter)..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <select
          className="select-priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="Rendah">Rendah</option>
          <option value="Sedang">Sedang</option>
          <option value="Tinggi">Tinggi</option>
        </select>
        <button type="submit" className="btn-submit" disabled={isInvalid}>
          Tambah Tugas
        </button>
      </div>
      <span className={`char-counter ${title.length > 60 ? 'limit-warning' : ''}`}>
        {title.length}/60 karakter
      </span>
    </form>
  );
}

export default TaskForm;
