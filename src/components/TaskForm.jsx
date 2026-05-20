import { useState } from 'react';

// Компонент формы добавления новой задачи
function TaskForm({ onAdd }) {
  
  // Состояние для хранения текста в поле ввода
  const [text, setText] = useState('');

  // Обработчик отправки формы
  const handleSubmit = (e) => {
    e.preventDefault();      // отменяем перезагрузку страницы
    
    if (text.trim()) {       // проверяем: текст не пустой 
      onAdd(text.trim());    // вызываем функцию добавления задачи
      setText('');           // очищаем поле ввода
    }
  };

  return (

    <form className="to-do__form" onSubmit={handleSubmit}>
      
      <input
        type="text"
        className="to-do__input"
        value={text}                              // значение из состояния
        onChange={(e) => setText(e.target.value)} // обновляем состояние при вводе
        placeholder="Следующее дело..."           // подсказка в поле
      />
      
      <button type="submit" className="to-do__submit">
        Добавить
      </button>
    </form>
  );
}

export default TaskForm; 