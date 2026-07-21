import { TaskItemLi, TaskText, TaskButton } from "./task.styled"

export default function TaskItem({task, onToggle, onDelete}){
    return(
        <TaskItemLi>
            <input type="checkbox" checked={task.done} onChange={() => onToggle(task.id)}/>
            <TaskText $done={task.done}>{task.text}</TaskText>
            <TaskButton onClick={() => onDelete(task.id)}>Видалити</TaskButton>
        </TaskItemLi>
    )
}