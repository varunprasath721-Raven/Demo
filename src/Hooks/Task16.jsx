
function App() {
  const [clock, setClock] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setClock(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return <h2>{clock.toLocaleTimeString()}</h2>;
}

export default App;