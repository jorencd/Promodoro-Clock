import './App.scss';
import Clock from '../src/component/Clock';
import Controls from '../src/component/Control';
import Sound from '../src/component/Sound';

const App = () => {
  return (
    <div id="app">
      <h1>Pomodoro Clock By Jorence Mendoza</h1>
      <Clock />
      <Controls />
      <Sound />
    </div>
  );
};

export default App;
