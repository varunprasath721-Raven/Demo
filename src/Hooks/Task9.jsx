function Data() {
  const [text, setText] = useState("");

  return (
    <div>
      <input
        type="text"
        placeholder="Type here"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <p>Characters: {text.length}</p>
    </div>
  );
}

export default Data;