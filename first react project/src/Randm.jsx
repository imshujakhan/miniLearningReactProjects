function Random() {
  let num = Math.floor(Math.random() * 20);

  return (
    <>
      <h1>Random Number Is : {num}.</h1>
    </>
  );
}
export default Random;
