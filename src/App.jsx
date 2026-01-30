import { useEffect } from "react"
import { useSelector, useDispatch } from "react-redux"
import { increment, decrement, reset } from "./features/counts/counterSlice"
import { fetchUser } from "./features/users/userSlice"
import "./App.css"

function App() {
  const count = useSelector((state) => state.counter.value)
  const { data, loading, error } = useSelector((state) => state.users)
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(fetchUser())
  }, [dispatch])

  return (
    <>
      <h2>{count}</h2>

      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button>
      <button onClick={() => dispatch(reset())}>Reset</button>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && (
        <ul>
          {data.map((user) => (
            <li key={user.id}>{user.name}</li>
          ))}
        </ul>
      )}
    </>
  )
}

export default App
