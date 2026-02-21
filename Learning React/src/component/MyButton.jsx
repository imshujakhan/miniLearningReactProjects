function MyButton({ count, setCount }) {
  function handleClicked() {
    setCount((prev) => prev + 1);
  }
  return (
    <>
      <button onClick={handleClicked} style={{ padding: " 20px" }}>
        Click Me To Count :{count}
      </button>
      ;
    </>
  );
}

export default MyButton;
