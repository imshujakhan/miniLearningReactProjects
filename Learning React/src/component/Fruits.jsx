
function Fruits({ products }) {
  const Fruits = products.map((fruit) => {
    return (
      <li
        key={fruit.id}
        style={{
          color: fruit.isFruit ? "magenta" : "darkgreen",
        }}
      >
        {fruit.title}
      </li>
    );
  });
  return <ul>{Fruits}</ul>;
}

export default Fruits;
