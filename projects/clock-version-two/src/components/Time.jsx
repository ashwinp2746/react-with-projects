import { useEffect, useState } from "react";

let Time = () => {
  const [time, setTime] = useState(new Date());
  // console.log("current time painted")

  useEffect(() => {
    console.log("Interval start");

    const intervalId = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      clearInterval(intervalId);
      console.log("Cancelled the interval");
    };
  }, []);

  return (
    <p>
      This is the time of India : {time.toLocaleDateString()} -{" "}
      {time.toLocaleTimeString()}{" "}
    </p>
  );
};

export default Time;
