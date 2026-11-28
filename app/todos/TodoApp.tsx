'use client';

import { useState, useEffect } from 'react';
import styles from './todo.module.css';

interface Task {
  id: string;
  text: string;
  completed: boolean;
}

export default function TodoApp() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [inputVal, setInputVal] = useState<string>('');
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  // 3.4 Persist tasks in localStorage - Load saved tasks after mount
  useEffect(() => {
    const saved = localStorage.getItem('todo_tasks');
    if (saved) {
      try {
        setTasks(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse saved tasks', e);
      }
    }
    setIsLoaded(true);
  }, []);

  // 3.4 Persist tasks in localStorage - Write state changes to localStorage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('todo_tasks', JSON.stringify(tasks));
    }
  }, [tasks, isLoaded]);

  // 3.2 Manage task state - Add task with unique ID
  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputVal.trim();
    if (!trimmed) return;

    const newTask: Task = {
      id: Date.now().toString(),
      text: trimmed,
      completed: false,
    };

    setTasks((prev) => [...prev, newTask]);
    setInputVal('');
  };

  // 3.3 Complete task - Toggle completion status
  const handleToggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // 3.3 Delete task - Remove task
  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>My Tasks</h1>

      {/* 3.1 Create the task interface */}
      <form onSubmit={handleAddTask} className={styles.inputForm}>
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="Enter a task..."
          className={styles.input}
        />
        <button type="submit" className={styles.addButton}>
          Add
        </button>
      </form>

      {/* Task list or empty-state message */}
      <div className={styles.taskList}>
        {tasks.length === 0 ? (
          <p className={styles.emptyMessage}>No tasks yet. Add a task above!</p>
        ) : (
          tasks.map((task) => (
            <div
              key={task.id}
              className={`${styles.taskItem} ${
                task.completed ? styles.completed : ''
              }`}
            >
              <label className={styles.taskLabel}>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggleTask(task.id)}
                  className={styles.checkbox}
                />
                <span className={styles.taskText}>{task.text}</span>
              </label>
              <button
                type="button"
                onClick={() => handleDeleteTask(task.id)}
                className={styles.deleteButton}
                aria-label={`Delete ${task.text}`}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
