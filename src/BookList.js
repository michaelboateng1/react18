import Book from "./Book";
import { useState, useCallback, useMemo, useTransition } from "react";

import { books } from "./data";

const BookList = () => {
  const [count, setCount] = useState(0);
  const [cartNumber, setCartNumber] = useState(0);
  const [cartItem, setCartItem] = useState({});

  const [isPending, startTransition] = useTransition();

  const addToCart = useCallback((id) => {
    const findBook = books.find((book) => book.id === id);
    setCartItem(findBook);
    setCartNumber(cartNumber + 1);
  }, []);

  const expensiveComputation = () => {
    let value = 0;
    for (let i = 0; i <= 1000000000; i++) {
      value += i;
    }
    return value;
  };

  return (
    <>
      <p>Counter: {count}</p>
      <button className="btn" onClick={() => setCount(count + 1)}>
        Count
      </button>
      <h3>Some random huge number: {useMemo(() => expensiveComputation(), [])}</h3>
      <h1>amazone best sellers</h1>
      <h2>{cartItem.title} was added to cart</h2>
      <h2>Total items in cart: {cartNumber}</h2>
      <main>
        {books.map((book, index) => {
          return <Book {...book} key={book.id} index={index} addToCart={addToCart} />;
        })}
      </main>
    </>
  );
};

export default BookList;
