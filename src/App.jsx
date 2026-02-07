import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  deccrement,
  increment,
  incrementByValue,
} from "./redux/features/counterSlice";

const App = () => {
  const [inputVal, setInputVal] = useState(0);
  const dispatch = useDispatch();
  const count = useSelector((state) => state.counter.value);
  return (
    <div>
      <h1>Counter App using RTK</h1>
      <h2>Count:{count}</h2>
      <div className="three">
        <button onClick={() => dispatch(increment())}>Increment</button>
        <button onClick={() => dispatch(deccrement())}>Decrement</button>
        <input
          value={inputVal}
          type="number"
          placeholder="Enter a number"
          onChange={(e) => setInputVal(e.target.value)}
        />
      </div>
      <button onClick={() => dispatch(incrementByValue(Number(inputVal)))}>
        Increment by Value
      </button>
    </div>
  );
};

export default App;
