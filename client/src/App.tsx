import { useState } from 'react';
import styles from './App.module.css';

function App() {
  const [data, setData] = useState('A->B, A->C, B->D, G->H, G->H');
  const [response, setResponse] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';
      const res = await fetch(`${API_URL}/bfhl`, {
        method: 'POST',
        headers: {  'Content-Type': 'application/json' },
        body: JSON.stringify({ data: data.split(',').map(s => s.trim()) }),
      });
      const json = await res.json();
      setResponse(json);
    } catch (e) {
      alert("API Connection Failed. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <h1 className={styles.title}>Hierarchy Engine</h1>
        <p className={styles.subtitle}>Process nodes and visualize hierarchical relationships</p>
      </header>

      <main className={styles.mainCard}>
        <textarea 
          className={styles.textarea}
          value={data}
          onChange={(e) => setData(e.target.value)}
        />
        <button className={styles.button} onClick={handleSubmit} disabled={loading}>
          {loading ? 'Processing...' : 'Run Analysis'}
        </button>

        {response && (
          <div className={styles.responseHeader}>
            <h3>Results</h3>
            <pre className={styles.jsonBox}>{JSON.stringify(response, null, 2)}</pre>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;