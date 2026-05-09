import { useState } from "react";
import "./css/Todoitems.css";
import tick from "./Assets/tick.png";
import not_tick from "./Assets/not_tick.png";
import cross from "./Assets/cross.png";

const Todoitems = ({ no, display, text, setTodos }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(text);

  const deleteTodo = (no) => {
    let data = JSON.parse(localStorage.getItem("todos"));
    data = data.filter((todo) => todo.no !== no);
    setTodos(data);
  };

  const toggle = (no) => {
    let data = JSON.parse(localStorage.getItem("todos"));
    for (let i = 0; i < data.length; i++) {
      if (data[i].no === no) {
        if (data[i].display === "") {
          data[i].display = "line-through";
        } else {
          data[i].display = "";
        }
        break;
      }
    }
    setTodos(data);
  };

  const editTodo = () => {
    if (editText.trim() === "") return;
    let data = JSON.parse(localStorage.getItem("todos"));
    for (let i = 0; i < data.length; i++) {
      if (data[i].no === no) {
        data[i].text = editText;
        break;
      }
    }
    setTodos(data);
    setIsEditing(false);
  };

  return (
    <div className="todoitems">
      {isEditing ? (
        <div className="todoitems-edit-container">
          <input
            className="todoitems-edit-input"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
          />
          <button className="todoitems-save-btn" onClick={editTodo}>
            Save
          </button>
          <button
            className="todoitems-cancel-btn"
            onClick={() => setIsEditing(false)}
          >
            Cancel
          </button>
        </div>
      ) : (
        <div
          className={`todoitems-container ${display}`}
          onClick={() => {
            toggle(no);
          }}
        >
          {display === "" ? (
            <img src={not_tick} alt="" />
          ) : (
            <img src={tick} alt="" />
          )}
          <div className="todoitems-text">{text}</div>
        </div>
      )}

      {!isEditing && (
        <div className="todoitems-icons">
          <span
            className="todoitems-edit-icon"
            onClick={() => setIsEditing(true)}
          >
            ✏️
          </span>
          <img
            className="todoitems-cross-icon"
            onClick={() => {
              deleteTodo(no);
            }}
            src={cross}
            alt=""
          />
        </div>
      )}
    </div>
  );
};

export default Todoitems;
