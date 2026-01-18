import React, { useEffect, useState } from 'react';
import { Book } from './types/Book';
import BookForm from './components/BookForm';
import BookList from './components/BookList';
import { getBooks, addBook, deleteBook, updateBook } from './services/api';

const App: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const data = await getBooks();
        setBooks(data);
      } catch (error) {
        console.error('Erro ao buscar livros', error);
      }
    };

    fetchBooks();
  }, []);

  const handleAdd = async (book: Book) => {
    try {
      const newBook = await addBook(book);
      setBooks((prev) => [...prev, newBook]);
    } catch (error) {
      console.error('Erro ao adicionar livro', error);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteBook(id);
      setBooks((prev) => prev.filter((b) => b._id !== id));
    } catch (error) {
      console.error('Erro ao deletar livro', error);
    }
  };

  const handleToggleStatus = async (id: string, status: 'Lido' | 'Não lido') => {
    try {
      const bookToUpdate = books.find((b) => b._id === id);
      if (!bookToUpdate) return;

      await updateBook(id, { ...bookToUpdate, status });
      setBooks((prev) =>
        prev.map((b) => (b._id === id ? { ...b, status } : b))
      );
    } catch (error) {
      console.error('Erro ao atualizar status', error);
    }
  };

  return (
    <div style={{ padding: '16px' }}>
      <h1>Minha Biblioteca</h1>
      <BookForm onAdd={handleAdd} />
      <BookList books={books} onDelete={handleDelete} onToggleStatus={handleToggleStatus} />
    </div>
  );
};

export default App;
