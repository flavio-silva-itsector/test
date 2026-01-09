import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [health, setHealth] = useState(null);
  const [hello, setHello] = useState(null);

  useEffect(() => {
    // GET /health
    fetch(`${API_URL}/health`)
      .then(res => res.json())
      .then(setHealth)
      .catch(console.error);

    // GET /hello/:name
    fetch(`${API_URL}/hello/Frontend`)
      .then(res => res.json())
      .then(setHello)
      .catch(console.error);
  }, []);

  const sendPost = async () => {
    const res = await fetch(`${API_URL}/echo`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ from: "frontend", time: Date.now() })
    });

    const data = await res.json();
    alert(JSON.stringify(data, null, 2));
  };

  return (
    <div style={{ padding: 24, fontFamily: "sans-serif" }}>
      <h1>FE → BE Teste 🚀</h1>

      <section>
        <h2>Health</h2>
        <pre>{JSON.stringify(health, null, 2)}</pre>
      </section>

      <section>
        <h2>Hello</h2>
        <pre>{JSON.stringify(hello, null, 2)}</pre>
      </section>

      <button onClick={sendPost}>
        Testar POST /echo
      </button>
    </div>
  );
}

export default App;
