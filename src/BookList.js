import Book from "./Book";

import { books } from "./data";

const BookList = () => {
  return (
    <>
      <h1>amazone best sellers</h1>
      <main>
        {books.map((book, index) => {
          return <Book {...book} key={book.id} index={index} />;
        })}
      </main>
    </>
  );
};

export default BookList;
