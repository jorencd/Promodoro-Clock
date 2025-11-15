import React, { useState, useEffect } from 'react';
import Controls from './Control';

const Clock = () => {
  const [sessionLength, setSessionLength] = useState(25);
  const [breakLength, setBreakLength] = useState(5);
  const [timerLabel, setTimerLabel] = useState('Session');
  const [timeLeft, setTimeLeft] = useState(sessionLength * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [isSession, setIsSession] = useState(true);

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setSessionLength(25);
    setBreakLength(5);
    setTimerLabel('Session');
    setTimeLeft(25 * 60);
    setIsRunning(false);
    setIsSession(true);
  };

  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev === 0) {
            if (isSession) {
              setTimerLabel('Break');
              setIsSession(false);
              return breakLength * 60;
            } else {
              setTimerLabel('Session');
              setIsSession(true);
              return sessionLength * 60;
            }
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isRunning, isSession, sessionLength, breakLength]);

  return (
    <div id="clock">
      <div id="timer-label">{timerLabel}</div>
      <div id="time-left">{formatTime(timeLeft)}</div>
      <Controls 
        sessionLength={sessionLength} 
        breakLength={breakLength} 
        setSessionLength={setSessionLength} 
        setBreakLength={setBreakLength} 
        toggleTimer={toggleTimer} 
        resetTimer={resetTimer}
        isRunning={isRunning} // Pass isRunning to Controls
      />
    </div>
  );
};

export default Clock;
