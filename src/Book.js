import { useEffect } from "react";
import { memo } from "react";

const Book = (props) => {
  const { bookCover, title, author, index, addToCart, id } = props;
  useEffect(() => console.log("render"));
  return (
    <article className="container">
      <div>
        <img src={bookCover} alt="Book Cover" />
      </div>
      <h2>{title}</h2>
      <h3>{author}</h3>
      <span className="numberTag">#{index + 1}</span>
      <button className="btn" onClick={() => addToCart(id)}>
        Add To Cart
      </button>
    </article>
  );
};

export default memo(Book);
