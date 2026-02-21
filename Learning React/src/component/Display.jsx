function Display({ users }) {
  const User = users.map((user, i) => {
    return (
      <div key={i}>
        <h1>{user.name}</h1>
        <img
          src={user.imageUrl}
          alt={user.name}
          style={{
            width: user.imageSize,
            height: user.imageSize,
          }}
        />
      </div>
    );
  });

  return <>{User}</>;
}

export default Display;
