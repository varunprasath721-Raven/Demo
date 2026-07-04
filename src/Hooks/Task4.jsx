function Exam() {
  const [show, setShow] = useState(true);

  return (
    <div>
      <button onClick={() => setShow(!show)}>
        {show ? "Hide" : "Show"}
      </button>

      <h2>{show ? "Hello" : ""}</h2>
    </div>
  );
}

export default Exam;