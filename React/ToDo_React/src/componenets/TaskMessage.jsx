
export function TaskMessage({ message, checkbox, id, toggleTask, deleteTask}) {

  return (
    <div className="task">
      <input type="checkbox" checked={checkbox} onChange={() => toggleTask(id)} />
      <label>{message}</label>
      <button onClick={() => deleteTask(id)}> X </button>
    </div>
  );
}