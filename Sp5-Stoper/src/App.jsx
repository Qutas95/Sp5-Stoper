import { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const getInitialStopwatchData = () => {
  const savedData = localStorage.getItem('stopwatch');
  if (savedData) {
    try {
      const parsedData = JSON.parse(savedData);
      const seconds = Number(parsedData.seconds) || 0;
      const laps = Array.isArray(parsedData.laps) ? parsedData.laps : [];
      console.log(`Przywrócono: ${seconds} s, okrążeń: ${laps.length}`);
      return { seconds, laps };
    } catch (error) {
      console.error('Błąd odczytu danych z localStorage:', error);
    }
  }
  return { seconds: 0, laps: [] };
};

function App() {
  const [initialState] = useState(getInitialStopwatchData);
  const [seconds, setSeconds] = useState(initialState.seconds);
  const [laps, setLaps] = useState(initialState.laps);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let intervalId = null;

    if (isRunning) {
      intervalId = setInterval(() => {
        setSeconds((prevSeconds) => prevSeconds + 1);
      }, 1000);
    }


    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [isRunning]);


  const saveToLocalStorage = (currentSeconds, currentLaps) => {
    const dataToSave = {
      seconds: currentSeconds,
      laps: currentLaps,
    };
    localStorage.setItem('stopwatch', JSON.stringify(dataToSave));
  };

  const handleStart = () => {
    setIsRunning(true);
  };

  const handleStop = () => {
    setIsRunning(false);
    saveToLocalStorage(seconds, laps);
  };

  const handleReset = () => {
    setIsRunning(false);
    setSeconds(0);
    setLaps([]);
    console.log([]);
    saveToLocalStorage(0, []);
  };

  const handleLap = () => {
    const updatedLaps = [...laps, seconds];
    setLaps(updatedLaps);
    console.log(updatedLaps);
    saveToLocalStorage(seconds, updatedLaps);
  };

  const handleClearMemory = () => {
    localStorage.removeItem('stopwatch');
    setIsRunning(false);
    setSeconds(0);
    setLaps([]);
    console.log('Pamięć wyczyszczona');
  };

  return (
    <div className="container mt-4">
      <h2>Stoper</h2>
      <h1>{seconds} s</h1>

      <div className="btn-group mb-3" role="group">
        <button type="button" className="btn btn-success" onClick={handleStart} disabled={isRunning}>Start</button>
        <button type="button" className="btn btn-danger" onClick={handleStop} disabled={!isRunning}>Stop</button>
        <button type="button"className="btn btn-secondary"onClick={handleReset}disabled={seconds === 0 && laps.length === 0 && !isRunning}>Reset</button>
        <button type="button" className="btn btn-info" onClick={handleLap}disabled={!isRunning}>Okrążenie</button>
      </div>

      <div className="mb-3">
        <button
          type="button"
          className="btn btn-outline-danger"
          onClick={handleClearMemory}
        >
          Wyczyść pamięć
        </button>
      </div>

      {laps.length > 0 && (
        <ol className="list-group list-group-numbered mt-3" style={{ maxWidth: '300px' }}>
          {laps.map((lapTime, index) => (
            <li key={index} className="list-group-item">
              {lapTime} s
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

export default App;