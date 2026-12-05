import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, incByValue, increment } from '../redux/features/counterSlice';

const App = () => {
  const dispatch = useDispatch()
  const count = useSelector((state) => state.counter.value);
  const [amount, setAmount] = useState("");

  return (
    <div>
      <h1>{count}</h1>
      <button
        onClick={() => {
          dispatch(increment());
        }}
      >Increment</button>
      <button
        onClick={() => {
          dispatch(decrement());
        }}
      >Decrement</button>

      <input type="number" placeholder='Enter any amout'
        value={amount}
        onChange={(e) => {
        setAmount(e.target.value);
        }}
      />
      <button
        onClick={() => {
          dispatch(incByValue(Number(amount)));
        }}
      >Increase by value</button>
    </div>
  )
}

export default App
