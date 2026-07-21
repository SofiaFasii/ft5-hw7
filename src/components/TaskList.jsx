import { Component } from "react";
import TaskItem from "./TaskItem";
import { TaskWrapper, TaskH1, TaskBox, TaskInputBox, TaskButton} from "./task.styled";

class TaskList extends Component {
  static tasks = [
    { id: 1, text: "Купити хліб", done: false },
    { id: 2, text: "По прибирати в будинку", done: true },
    { id: 3, text: "Пройти 15000 кроків ", done: false },
  ];
  newTask = "";
  handleChage = (e) => {
    this.newTask = e.target.value;
  };
  addTask = () => {
    if (this.newTask.trim() === "") return;
    const task = {
      id: Date.now(),
      text: this.newTask,
      done: false,
    };
    TaskList.tasks.unshift(task);
    this.newTask = "";
    const input = document.querySelector(".taskInput");
    input.value = "";
    this.forceUpdate();
  };
  toggleTask = (id) => {
    const task = TaskList.tasks.find((item) => item.id === id);
    task.done = !task.done;
    this.forceUpdate();
  };
  sortTasks = () => {
    TaskList.tasks.sort((a, b) => {
      if (a.done === b.done) return 0;
      if (a.done === true && b.done === false) return 1;
      if (a.done === false && b.done === true) return -1;
    });
  };
  deleteTask = (id) => {
    TaskList.tasks = TaskList.tasks.filter((task) => task.id !== id);
    this.forceUpdate();
  };
  render() {
    this.sortTasks();
    return (
      <TaskWrapper>
        <TaskH1>Список задач</TaskH1>
        <TaskBox>
          <TaskInputBox>
            <input
              type="text"
              onChange={this.handleChage}
              placeholder="Введіть нову задачу ←"
              className="taskInput"
            />
            <TaskButton onClick={this.addTask}>Додати</TaskButton>
          </TaskInputBox>
          <ul>
            {TaskList.tasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={this.toggleTask}
                onDelete={this.deleteTask}
              />
            ))}
          </ul>
        </TaskBox>
      </TaskWrapper>
    );
  }
}
export default TaskList;
