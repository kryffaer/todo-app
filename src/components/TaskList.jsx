// TaskList будет использовать его для отрисовки каждой задачи в списке
import TaskItem from './TaskItem';

// Компонент списка задач
function TaskList({ tasks, onDelete, onCopy, onEdit }) {
  
  // Если задач нет
  if (tasks.length === 0) {
    return <div className="to-do__empty">Нет задач. Добавьте первую!</div>;
  }

  // Если задачи есть
  return (
    <ul className="to-do__list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}        // уникальный ключ 
          task={task}          // данные задачи
          onDelete={onDelete}  // функция удаления
          onCopy={onCopy}      // функция копирования
          onEdit={onEdit}      // функция редактирования
        />
      ))}
    </ul>
  );
}

export default TaskList;  