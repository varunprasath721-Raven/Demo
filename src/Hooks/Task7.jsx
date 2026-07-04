function Exam() {
  const [like, setLike] = useState(false);

  return (
    <div>
      <button onClick={() => setLike(!like)}>
        {like ? "Unlike 🤍" : "Like ❤️"}
      </button>
    </div>
  );
}

export default Exam ;