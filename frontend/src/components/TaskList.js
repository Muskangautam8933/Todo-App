import axios from "axios";

function TaskList({ tasks, onTaskUpdated, onTaskDeleted }) {
  const handleComplete = async (id) => {
    try {
      const res = await axios.put(`http://localhost:5000/tasks/${id}`, {
        completed: true,
      });
      onTaskUpdated(res.data.task); // update state
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/tasks/${id}`);
      onTaskDeleted(id); // update state
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  return (
    <ul>
      {tasks.map((task) => (
        <li key={task._id}>
          <span
            style={{
              textDecoration: task.completed ? "line-through" : "none",
            }}
          >
            {task.title}
          </span>
          {!task.completed && (
            <button onClick={() => handleComplete(task._id)}>Complete</button>
          )}
          <button onClick={() => handleDelete(task._id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;
