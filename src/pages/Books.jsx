
import { useState } from 'react';
import {
  BookOpen,
  Search,
  Plus,
  Pencil,
  Trash2,
  X
} from 'lucide-react';

import { useLibrary } from '../context/LibraryContext';

function Books() {
  const { books, addBook, updateBook, deleteBook } = useLibrary();

  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [newBook, setNewBook] = useState({
    title: '',
    author: '',
    price: ''
  });

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openAddForm = () => {
    setEditingId(null);
    setNewBook({ title: '', author: '', price: '' });
    setShowForm(true);
  };

  const handleEdit = (book) => {
    setEditingId(book.id);

    setNewBook({
      title: book.title,
      author: book.author,
      price: String(book.price)
    });

    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setNewBook({ title: '', author: '', price: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const title = newBook.title.trim();
    const author = newBook.author.trim();
    const price = Number(newBook.price);

    if (
      !title ||
      !author ||
      newBook.price === '' ||
      !Number.isFinite(price) ||
      price < 0
    ) {
      return;
    }

    const bookData = { title, author, price };

    if (editingId !== null) {
      updateBook(editingId, bookData);
    } else {
      addBook(bookData);
    }

    closeForm();
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this book?'
    );

    if (!confirmed) return;

    const deleted = deleteBook(id);

    if (!deleted) {
      alert('This book has borrowing history and cannot be deleted.');
    }
  };

  return (
    <div className="space-y-6">

      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Books
          </h1>

          <p className="text-slate-500 mt-1">
            Manage your library collection.
          </p>
        </div>

        <button
          onClick={openAddForm}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Book
        </button>
      </div>

      <div className="bg-white rounded-xl p-5 border border-slate-200">

        <div className="flex items-center gap-3 border rounded-lg px-3 py-2 max-w-md mb-6">
          <Search size={19} className="text-slate-400" />

          <input
            type="text"
            placeholder="Search books by title or author..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="outline-none w-full text-sm"
          />
        </div>

        {filteredBooks.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b text-sm text-slate-500">
                  <th className="py-3 px-4">ID</th>
                  <th className="py-3 px-4">Title</th>
                  <th className="py-3 px-4">Author</th>
                  <th className="py-3 px-4">Price</th>
                  <th className="py-3 px-4 text-center">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredBooks.map((book) => (
                  <tr
                    key={book.id}
                    className="border-b last:border-0 hover:bg-slate-50"
                  >
                    <td className="py-4 px-4 text-slate-500">
                      {book.id}
                    </td>

                    <td className="py-4 px-4 font-medium text-slate-800">
                      {book.title}
                    </td>

                    <td className="py-4 px-4 text-slate-600">
                      {book.author}
                    </td>

                    <td className="py-4 px-4 text-slate-600">
                      ₹{book.price}
                    </td>

                    <td className="py-4 px-4">
                      <div className="flex justify-center gap-3">
                        <button
                          onClick={() => handleEdit(book)}
                          title="Edit Book"
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <Pencil size={18} />
                        </button>

                        <button
                          onClick={() => handleDelete(book.id)}
                          title="Delete Book"
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="py-16 text-center">
            <BookOpen size={40} className="mx-auto text-slate-300" />

            <h2 className="font-semibold text-slate-700 mt-3">
              No books found
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Try searching with another title or author.
            </p>
          </div>
        )}

      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <div className="bg-white w-full max-w-md rounded-xl p-6 shadow-xl">

            <div className="flex justify-between items-center mb-5">
              <h2 className="text-xl font-bold text-slate-800">
                {editingId !== null ? 'Edit Book' : 'Add New Book'}
              </h2>

              <button
                onClick={closeForm}
                className="text-slate-400 hover:text-slate-700"
              >
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">

              <div>
                <label className="block text-sm font-medium mb-1">
                  Book Title
                </label>

                <input
                  type="text"
                  required
                  maxLength={50}
                  value={newBook.title}
                  onChange={(e) =>
                    setNewBook({ ...newBook, title: e.target.value })
                  }
                  className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter book title"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Author
                </label>

                <input
                  type="text"
                  required
                  maxLength={50}
                  value={newBook.author}
                  onChange={(e) =>
                    setNewBook({ ...newBook, author: e.target.value })
                  }
                  className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter author name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Price (₹)
                </label>

                <input
                  type="number"
                  required
                  min="0"
                  step="0.01"
                  value={newBook.price}
                  onChange={(e) =>
                    setNewBook({ ...newBook, price: e.target.value })
                  }
                  className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter price"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={closeForm}
                  className="px-4 py-2 border rounded-lg hover:bg-slate-100"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  {editingId !== null ? 'Update Book' : 'Save Book'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default Books;
