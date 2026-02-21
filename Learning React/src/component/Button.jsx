export function Button({ label, onClick }) {
  return (
    <>
      <button onClick={onClick}>{label}</button>
    </>
  );
}

export function PlayButton() {
  function handleClick() {
    alert("play movies");
  }
  return (
    <>
      <Button label="Delete" onClick={handleClick} />
    </>
  );
}
