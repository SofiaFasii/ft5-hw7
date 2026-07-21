import './App.css';
import TaskList from './components/TaskList';
import {Wrapper} from './components/task.styled'

function App() {
  return (
    <Wrapper>
      <TaskList/>
    </Wrapper>
  );
}

export default App;
