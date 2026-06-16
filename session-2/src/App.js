import './App.css';
import UserGreeting from './UserGreeting';
import UserGreetingClass from './UserGreetingClass';
import MiniProfile from './MiniProfile';

function App() {
  return (
    <div>
      <h1>Welcome to React JSX!</h1>

      <UserGreeting username="Paras" />

      <UserGreetingClass username="Paras" />

      <MiniProfile />
    </div>
  );
}

export default App;