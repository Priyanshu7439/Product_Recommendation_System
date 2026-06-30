import { useState } from 'react';
import './App.css';
import products from './products_fixed';
import { getRecommendations } from './aiService';

function App() {
  const [input, setInput] = useState('');
  const [recommended, setRecommended] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleRecommend() {
    if (!input.trim()) {
      setError('Please enter a product preference.');
      return;
    }

    setLoading(true);
    setError('');
    setRecommended([]);

    try {
      const names = await getRecommendations(input, products);
      const filtered = products.filter((product) => names.includes(product.name));
      setRecommended(filtered);
    } catch (err) {
      setError(err.message || 'Failed to get recommendations.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <h1>Product Recommendation</h1>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="I want a phone under $500"
      />
      <button onClick={handleRecommend}>Recommend</button>

      {loading && <p className="status">Loading recommendations...</p>}
      {error && <p className="error">{error}</p>}

      <section>
        <h2>Recommended Products</h2>
        <div className="product-grid">
          {recommended.map((product) => (
            <div className="product-card" key={product.id}>
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>{product.category}</p>
              <p>${product.price}</p>
              <p>{product.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;
