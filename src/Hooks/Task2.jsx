function Data() {
  const [bgColor, setBgColor] = useState("white");

  return (
    <div
      style={{
        backgroundColor: bgColor,
        height: "100vh",
        padding: "20px",
      }}
    >
      <h2>Change Background Color</h2>

      <button onClick={() => setBgColor("red")}>
        Red
      </button>

      <button onClick={() => setBgColor("green")}>
        Green
      </button>

      <button onClick={() => setBgColor("blue")}>
        Blue
      </button>
    </div>
  );
}

export default Data;