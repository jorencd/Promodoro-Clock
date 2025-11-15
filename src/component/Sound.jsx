import React, { useRef, useEffect } from 'react';

const Sound = ({ timeLeft }) => {
  const beepRef = useRef(null);

  useEffect(() => {
    if (timeLeft === 0) {
      beepRef.current.play();
    }
  }, [timeLeft]); // Ensure it listens to changes in timeLeft

  return <audio id="beep" ref={beepRef} src="https://www.soundjay.com/button/beep-07.wav" />;
};

export default Sound;
