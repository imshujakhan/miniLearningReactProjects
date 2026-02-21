import { useState } from "react";
import { sculptureList } from "../Data/sculptureListData";
function Page() {
  const [index, setIndex] = useState(0);
  const [showMore, setShowMore] = useState(false);

  let hasPre = index > 0;
  let hasNext = index < sculptureList.length - 1;
  function handlePrevious() {
    if (hasPre) {
      setIndex(index - 1);
    }
  }

  function handleClick() {
    if (hasNext) {
      setIndex(index + 1);
    }
  }
  function handleMoreClick() {
    setShowMore(!showMore);
  }

  let sculpture = sculptureList[index];
  return (
    <div>
      <button disabled={!hasNext} onClick={handleClick}>
        Next
      </button>
      <h2>
        {sculpture.name} by {sculpture.artist}
      </h2>
      <p>
        {index + 1} of {sculptureList.length}
      </p>
      <button disabled={!hasPre} onClick={handlePrevious}>
        previous
      </button>
      <button onClick={handleMoreClick}>
        {" "}
        {showMore ? "Hide" : "Show"} details
      </button>
      {showMore && <p>{sculpture.description}</p>}
      <img src={sculpture.url} alt={sculpture.alt} />
    </div>
  );
}

export default Page;
