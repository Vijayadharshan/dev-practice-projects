import { TaskMessage } from "./TaskMessage";


export function TaskMessages({ TaskList, toggleTask, deleteTask }) {
  return (
    <>
      {TaskList.map((taskMessage) => {
        return (
          <TaskMessage
            message={taskMessage.message}
            checkbox={taskMessage.checkbox}
            id={taskMessage.id}
            toggleTask={toggleTask}
            key={taskMessage.id}
            deleteTask={deleteTask}
          />
        );
      })}
    </>
  );
}

