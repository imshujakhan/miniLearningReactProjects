function Item({ name, isPacked }) {
  return (
    <>
      <li>{isPacked ? `${name} ✅` : name}</li>
    </>
  );
}

export default Item;
