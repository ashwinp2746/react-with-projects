import ClockHeading from "./components/ClockHeading";
import Moto from "./components/Moto";
import Time from "./components/TIme";


function App(){
  console.log("App running");
  
  return(
    <div className="text-center">
      <ClockHeading />
      <Moto />
      <Time />
    </div>
  )
}

export default App;