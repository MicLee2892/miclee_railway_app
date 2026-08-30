import './App.css';
import railwayGif from './assets/Railway.gif';

function App() {
  return (
    <div className="App">
      <img
        src={railwayGif}
        alt="Steam train on a snowy railway track"
        className="railway-gif"
      />
      <h1 className="caption">MICLEE Railway App</h1>
    </div>
  );
}

export default App;