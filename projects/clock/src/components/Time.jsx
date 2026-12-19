let Time = () => {
  let time = new Date();

  return <p>This is the time of India : {time.toLocaleDateString()} - {time.toLocaleTimeString()} </p>;
};

export default Time;
