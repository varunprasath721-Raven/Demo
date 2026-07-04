
function App() {
  const [text, setText] = useState("");

  useEffect(() => {
    console.log("Length:", text.length);
  }, [text]);

  return (
    <>
      <input
        type="text"
        onChange={(e) => setText(e.target.value)}
      />
      <h3>Length: {text.length}</h3>
    </>
  );
}

export default App;