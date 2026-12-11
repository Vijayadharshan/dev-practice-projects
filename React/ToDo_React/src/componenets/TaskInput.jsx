import { useState } from "react";

export function TaskInput({ TaskList, setTaskList }) {
  const [inputText, setInputText] = useState("");

  function saveTaskText(event) {
    setInputText(event.target.value);
  }

  function sendTask() {
    if (inputText !== "") {
      setTaskList([
        {
          message: inputText,
          checkbox: false,
          id: crypto.randomUUID(),
        },
        ...TaskList,
      ]);

      setInputText('')
    }

    
  }

  return (
    <>
      <input
        type="text"
        placeholder="What needs to be done?"
        className="taskInput"
        onChange={saveTaskText}
        value={inputText}
      />
      <button className="submitBox" onClick={sendTask}>
        +
      </button>
    </>
  );
}