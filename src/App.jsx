import Player from './components/Player.jsx';
import TimerChallenge from './components/TimerChallenge.jsx';

function App() {
  return (
    <>
      <Player />
      <div id="challenges">
        <TimerChallenge tital='EASY' targetTime={1}/>
        <TimerChallenge tital='NOT EASY' targetTime={5}/>
        <TimerChallenge tital='GETTING TOUGH' targetTime={10}/>
        <TimerChallenge tital='PROS ONLY' targetTime={15}/>
      </div>
    </>
  );
}

export default App;
