import { useCallback, useMemo, useState } from 'react'
import './App.css'
import Child from './child';

function App() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");
  console.log("🔵 Parent Rendered");
  const handleClick = useCallback(() => {
    setCount((c) => c + 1);
  },[]);

  const expensiveFunction = (num) => {
    // some expensive calculations
    for (let i = 0; i < 100000; i++) {
      num += 1;
    }
    console.log("Expensive Function Called");
    return num;
  }

  const result = useMemo(() => expensiveFunction(count), [count]);

  console.log(result);

  return (
    <>
      <h2>Parent Component</h2>
      <button className="btn btn-primary" onClick={() => setCount(count + 1)}>Increase Count</button>
      <br /><br />

      <input
        placeholder="Type something..."
        onChange={(e) => setText(e.target.value)}
      />

      <Child handleClick={handleClick} count={count} />
    </>
  )
}

export default App
