function App() {
  const [input, setInput] = useState("");
  const [items, setItems] = useState([]);

  const addItem = () => {
    setItems([...items, input]);
    setInput("");
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Enter item"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={addItem}>
        Add
      </button>

      {
        items.map((item, index) => (
          <li key={index}>{item}</li>
        ))
      }
    </div>
  );
}

export default App;