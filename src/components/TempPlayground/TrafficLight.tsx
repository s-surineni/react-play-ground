import Light from './Light'
import {useState, useEffect} from 'react';
function TrafficLight() {
  const [index, setIndex] = useState(0)
  const sequence = [
   [ 'red', 4000],
    ['yellow', 500],
    ['green', 3000]
  ]
    /*
  after every render, React runs the previous cleanup (clearTimeout) and then runs the effect again to schedule a new timeout.

Why it works anyway: the only thing that re-renders TrafficLight is setIndex. So "after every render" and "after index changes" are the same thing here. The behavior is correct by coincidence.

Why it's still worth fixing:
- It breaks if the component gains other state or a re-rendering parent. Any extra render would clear the pending timeout and start a fresh one, so the light would never advance. For example, a parent re-rendering every second would reset the 4000 ms timer each time, and red would last forever.
- It states the wrong intent. [index] says "this effect depends on which light is showing". That's what the code actually does, and it makes the reader's job easier.
- The lint rule react-hooks/exhaustive-deps expects it. The effect reads index and sequence. With the array present, the linter requires everything the effect uses to be listed. sequence currently lives inside the component, so it would be flagged as a dependency too. Moving it to module scope removes it, which is why I suggested both changes together.
With [index] (and sequence at module scope), the effect re-runs only when the light actually changes, which is when a new timeout is needed.
*/
  useEffect(() => {
    const id = setTimeout(() => {
      setIndex((index + 1) % sequence.length)
    }, sequence[index][1])
    return ()=> clearTimeout(id)
  }, [index])
  
  return  <Light color={sequence[index][0]} />;
}

export default TrafficLight;
