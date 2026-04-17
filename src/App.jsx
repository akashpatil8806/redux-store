import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { decrement, increment, IncrementAmount } from "./features/counterslice";
// import { decrement, increment } from "./counterSlice";

const App = () => {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  const [num, setNum] = useState(0);
  return (
    <div>
      <h1>This the Redux</h1>
      <h1>{count}</h1>
      <button
        onClick={() => {
          dispatch(increment());
        }}
      >
        Increment
      </button>
      <button
        onClick={() => {
          dispatch(decrement());
        }}
      >
        decrement
      </button>

      {/* Enter How much amount increase */}
      <input
        type="number"
        value={num}
        onChange={(e) => {
          setNum(e.target.value);
        }}
      />
      {/* Increment by given number */}
      <button
        onClick={() => {
          dispatch(IncrementAmount(Number(num)));
        }}
      >
        Increment ByAmount
      </button>
    </div>
  );
};

export default App;
