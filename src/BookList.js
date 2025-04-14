import Book from "./Book";
import { useState } from "react";

import { books } from "./data";

const BookList = () => {
  const [cartNumber, setCartNumber] = useState(0);
  const [count, setCount] = useState(0);

  return (
    <>
      <p>Counter: {count}</p>
      <button className="btn" onClick={() => setCount(count + 1)}>
        Count
      </button>
      <h1>amazone best sellers</h1>
      <h2>Total items in cart: {cartNumber}</h2>
      <main>
        {books.map((book, index) => {
          return <Book {...book} key={book.id} index={index} />;
        })}
      </main>
    </>
  );
};

export default BookList;
