function Demo() {
  const [size, setSize] = useState(20);

  return (
    <div>
      <button onClick={() => setSize(size + 2)}>
        Increase Size
      </button>

      <button onClick={() => setSize(size - 2)}>
        Decrease Size
      </button>

      <p style={{ fontSize: `${size}px` }}>
        React Font Size Example
      </p>
    </div>
  );
}

export default Demo;