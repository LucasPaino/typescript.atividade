import axios from 'axios';
import { Book } from '../types/Book';

// Substitua SEU_ENDPOINT pelo seu endpoint do crudcrud.com
const API_URL = 'https://crudcrud.com/api/SEU_ENDPOINT/livros';

export const getBooks = async (): Promise<Book[]> => {
  const response = await axios.get<Book[]>(API_URL);
  return response.data;
};

export const addBook = async (book: Book): Promise<Book> => {
  const response = await axios.post<Book>(API_URL, book);
  return response.data;
};

export const deleteBook = async (id: string): Promise<void> => {
  await axios.delete(`${API_URL}/${id}`);
};

export const updateBook = async (id: string, book: Partial<Book>): Promise<Book> => {
  await axios.put(`${API_URL}/${id}`, book);
  return book as Book;
};
