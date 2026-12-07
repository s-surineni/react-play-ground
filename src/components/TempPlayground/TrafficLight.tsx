import Lamp from './Lamp'

function TrafficLight({initialLight='red', durations={ red: 4000, yellow: 500, green: 3000 }, onChange}) {
  return <div aria-hidden="true">
           <Lamp />
         </div>
}

export default TrafficLight;
