import { useState } from 'react';

// Компонент одной задачи
function TaskItem({ task, onDelete, onCopy, onEdit }) {

  // Режим редактирования (true/false)
  const [isEditing, setIsEditing] = useState(false);
  // Временный текст при редактировании
  const [editText, setEditText] = useState(task.text);
  // Сохранение отредактированного текста
  const handleSave = () => {
    if (editText.trim()) {               // проверка: текст не пустой
      onEdit(task.id, editText.trim());  // вызываем функцию редактирования
    }
    setIsEditing(false);                 // выходим из режима редактирования
  };
  // Сохранение по нажатию Enter
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    }
  };
  return (
    <li className="to-do__item">
      {isEditing ? ( // РЕЖИМ РЕДАКТИРОВАНИЯ 
        <>
          <input
            type="text"
            className="to-do__edit-input-inline"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyDown}
            autoFocus
            style={{ width: `${editText.length + 1}ch` }}
          />
          <div className="to-do__item-buttons">
            <button // Кнопка редактирования неактивна (полупрозрачная) 
              className="to-do__item-button to-do__item-button_type_edit"
              title="Редактировать"
              style={{ opacity: 0.5 }}
            />
            <button
              className="to-do__item-button to-do__item-button_type_duplicate"
              onClick={() => onCopy(task)}
              title="Копировать"
            />
            <button
              className="to-do__item-button to-do__item-button_type_delete"
              onClick={() => onDelete(task.id)}
              title="Удалить"
            />
          </div>
        </>
      ) : ( // ОБЫЧНЫЙ РЕЖИМ
        <> 
          <span className="to-do__item-text">{task.text}</span> 
          <div className="to-do__item-buttons">
            <button
              className="to-do__item-button to-do__item-button_type_edit"
              onClick={() => {
                setEditText(task.text); // загружаем текущий текст в поле
                setIsEditing(true);     // включаем режим редактирования
              }}
              title="Редактировать"
            />
            <button
              className="to-do__item-button to-do__item-button_type_duplicate"
              onClick={() => onCopy(task)}
              title="Копировать"
            />
            <button
              className="to-do__item-button to-do__item-button_type_delete"
              onClick={() => onDelete(task.id)}
              title="Удалить"
            />
          </div>
        </>
      )}
    </li>
  );
}

export default TaskItem;