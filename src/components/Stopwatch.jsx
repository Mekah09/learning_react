import { useState, useEffect } from 'react';

function Stopwatch() {
  const [seconds, setSeconds] = useState(0);
  const [minute, setMinutes] = useState(0);
  const [isrunning, SetIsrunning] = useState(false)

  useEffect(() => {
    if (!isrunning) return;

    const id1 = setInterval(() => {
      setSeconds((prev) => {
        if (prev === 59) {
          setMinutes((min) => {
            if (min === 59) {
              return 0;
            }
            return min + 1
          });
          return 0;
        }
        return prev + 1;
      });
    }, 1000);

    return () => clearInterval(id1);
  }, [isrunning])


  // useEffect(() => {
  //   const id2 = setInterval(() => {
  //     setMinutes(prev => prev + 1)
  //   }, 60000);

  //   return () => clearInterval(id2);
  // }, [])

  return (
    <div style={{ textAlign: "center" }}>
      <h1>{minute}:{seconds}</h1>
      <div>
        <button style={{ color: "white", backgroundColor: "green", height: "70px", width: "70px", borderRadius: "50%", border: "none" }} onClick={() => SetIsrunning(true)}>
          Start
        </button>
        <button style={{ color: "white", backgroundColor: "red", height: "70px", width: "70px", borderRadius: "50%", border: "none" }} onClick={() => SetIsrunning(false)}>
          Stop
        </button>
      </div>
    </div>
  )

}

export default Stopwatch;