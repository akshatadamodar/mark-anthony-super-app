import { useEffect, useState } from "react";
import "./TimerWidget.css";

function TimerWidget() {
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);

  const [timeLeft, setTimeLeft] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let timer;

    if (running && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    }

    if (timeLeft === 0 && running) {
      setRunning(false);
      alert("Time's Up!");
    }

    return () => clearInterval(timer);
  }, [running, timeLeft]);

  const startTimer = () => {
    if (timeLeft === 0) {
      const totalSeconds =
        Number(hours) * 3600 +
        Number(minutes) * 60 +
        Number(seconds);

      setTimeLeft(totalSeconds);
    }

    setRunning(true);
  };

  const pauseTimer = () => {
    setRunning(false);
  };

  const resetTimer = () => {
    setRunning(false);
    setTimeLeft(0);
    setHours(0);
    setMinutes(0);
    setSeconds(0);
  };

  const displayHours = String(Math.floor(timeLeft / 3600)).padStart(2, "0");

  const displayMinutes = String(
    Math.floor((timeLeft % 3600) / 60)
  ).padStart(2, "0");

  const displaySeconds = String(
    timeLeft % 60
  ).padStart(2, "0");

  return (
    <div className="timer-card">

      <h2>Countdown Timer</h2>

      <div className="timer-display">
        {displayHours}:{displayMinutes}:{displaySeconds}
      </div>

      <div className="inputs">

        <input
          type="number"
          min="0"
          placeholder="HH"
          value={hours}
          onChange={(e) => setHours(e.target.value)}
        />

        <input
          type="number"
          min="0"
          placeholder="MM"
          value={minutes}
          onChange={(e) => setMinutes(e.target.value)}
        />

        <input
          type="number"
          min="0"
          placeholder="SS"
          value={seconds}
          onChange={(e) => setSeconds(e.target.value)}
        />

      </div>

      <div className="buttons">

        <button onClick={startTimer}>
          Start
        </button>

        <button onClick={pauseTimer}>
          Pause
        </button>

        <button onClick={resetTimer}>
          Reset
        </button>

      </div>

    </div>
  );
}

export default TimerWidget;