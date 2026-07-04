
function Data() {
  useEffect(() => {
    console.log("Component Loaded");
  }, []);

  return <h1>Hello React</h1>;
}

export default Data;