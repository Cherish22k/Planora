import { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <main className="card">
      <h1>Planora</h1>
      <p>Tasks finished today: {count}</p>
      <button className="primary" onClick={() => setCount(count + 1)}>
        I finished one
      </button>
    </main>
  );
}