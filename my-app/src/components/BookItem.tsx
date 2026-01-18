import React from 'react';
import { Book } from '../types/Book';

interface BookItemProps {
  book: Book;
  onDelete: (_id: string) => void;
  onToggleStatus?: (_id: string, status: 'Lido' | 'Não lido') => void;
}

const BookItem: React.FC<BookItemProps> = ({ book, onDelete, onToggleStatus }) => {
  return (
    <div style={{ border: '1px solid gray', padding: '8px', marginBottom: '8px', background: '#fff' }}>
      <h3>{book.title}</h3>
      <p>Autor: {book.author}</p>
      <p>Status: {book.status}</p>
      <button onClick={() => onDelete(book._id!)}>Remover</button>
      {onToggleStatus && (
        <button onClick={() => onToggleStatus(book._id!, book.status === 'Lido' ? 'Não lido' : 'Lido')}>
          Marcar como {book.status === 'Lido' ? 'Não lido' : 'Lido'}
        </button>
      )}
    </div>
  );
};

export default BookItem;
