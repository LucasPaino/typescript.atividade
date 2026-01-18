import React from 'react';
import { Book } from '../types/Book';
import BookItem from './BookItem';

interface BookListProps {
  books: Book[];
  onDelete: (_id: string) => void;
  onToggleStatus?: (_id: string, status: 'Lido' | 'Não lido') => void;
}

const BookList: React.FC<BookListProps> = ({ books, onDelete, onToggleStatus }) => {
  return (
    <div>
      {books.map((book) => (
        <BookItem key={book._id} book={book} onDelete={onDelete} onToggleStatus={onToggleStatus} />
      ))}
    </div>
  );
};

export default BookList;
