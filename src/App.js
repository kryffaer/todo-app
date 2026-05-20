import { useState, useEffect } from 'react';
import './App.css';
import { DEFAULT_TASKS } from './constants/defaultTasks';  // задачи по умолчанию
import TaskForm from './components/TaskForm';  // форма добавления
import TaskList from './components/TaskList';  // список задач

const STORAGE_KEY = 'todo_tasks'; 

function App() {
  const [tasks, setTasks] = useState([]);  // состояние: все задачи

  // Загрузка задач при первом запуске
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && JSON.parse(saved).length > 0) {
      setTasks(JSON.parse(saved));  
    } else {
      setTasks(DEFAULT_TASKS);  
    }
  }, []);

  // Сохранение задач при каждом их изменении
  useEffect(() => {
    if (tasks.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    }
  }, [tasks]);

  // Добавление новой задачи
  const handleAddTask = (text) => {
    const newTask = { id: Date.now().toString(), text: text };
    setTasks([newTask, ...tasks]);  // новая задача — в начало списка
  };

  // Удаление задачи
  const handleDeleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // Копирование задачи
  const handleCopyTask = (task) => {
    const newTask = { id: Date.now().toString(), text: task.text };
    setTasks([newTask, ...tasks]);
  };

  // Редактирование задачи
  const handleEditTask = (id, newText) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, text: newText } : task
    ));
  };

  return (
    <div className="App">
      <main className="main">
        <h1 className="to-do__title">Список дел</h1>
        
        <TaskForm onAdd={handleAddTask} />
        
        <TaskList 
          tasks={tasks}
          onDelete={handleDeleteTask}
          onCopy={handleCopyTask}
          onEdit={handleEditTask}
        />
      </main>

      <footer className="footer">
        <p>© Yandex.Praktikum 2026</p>
      </footer>
    </div>
  );
}

export default App;