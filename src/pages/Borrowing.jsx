
import { useState } from 'react';
import {
  Search,
  Plus,
  RotateCcw,
  X,
  BookOpen,
  CalendarDays,
  ClipboardList
} from 'lucide-react';

import { useLibrary } from '../context/LibraryContext';

function Borrowing() {
  const {
    books,
    members,
    records,
    borrowBook,
    returnBook
  } = useLibrary();

  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);

  const [borrowDetails, setBorrowDetails] = useState({
    bookId: '',
    memberId: ''
  });

  const getBook = (bookId) =>
    books.find((book) => book.id === bookId);

  const getMember = (memberId) =>
    members.find((member) => member.memberId === memberId);

  const formatDate = (date) => {
    if (!date) return '-';

    return new Date(date + 'T00:00:00').toLocaleDateString('en-IN');
  };

  const filteredRecords = records.filter((record) => {
    const book = getBook(record.bookId);
    const member = getMember(record.memberId);
    const search = searchTerm.toLowerCase();

    return (
      book?.title.toLowerCase().includes(search) ||
      member?.memberName.toLowerCase().includes(search) ||
      member?.email.toLowerCase().includes(search) ||
      String(record.borrowId).includes(search)
    );
  });

  const openForm = () => {
    setBorrowDetails({ bookId: '', memberId: '' });
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setBorrowDetails({ bookId: '', memberId: '' });
  };

  const handleBorrow = (e) => {
    e.preventDefault();

    const bookId = Number(borrowDetails.bookId);
    const memberId = Number(borrowDetails.memberId);

    if (!bookId || !memberId) return;

    const result = borrowBook(bookId, memberId);

    if (!result.success) {
      alert(result.message);
      return;
    }

    closeForm();
  };

  const handleReturn = (borrowId) => {
    const confirmed = window.confirm(
      'Are you sure you want to mark this book as returned?'
    );

    if (!confirmed) return;

    const returned = returnBook(borrowId);

    if (!returned) {
      alert('This borrowing record could not be returned.');
    }
  };

  const totalRecords = records.length;

  const activeRecords = records.filter(
    (record) => record.returnDate === null
  ).length;

  const returnedRecords = records.filter(
    (record) => record.returnDate !== null
  ).length;

  return (
    <div className="space-y-6">

      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Borrowing Records
          </h1>

          <p className="text-slate-500 mt-1">
            Track borrowed and returned books.
          </p>
        </div>

        <button
          onClick={openForm}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          <Plus size={18} />
          Borrow Book
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Total Records</p>
            <ClipboardList size={20} className="text-blue-600" />
          </div>

          <h2 className="text-2xl font-bold text-slate-800 mt-2">
            {totalRecords}
          </h2>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Currently Borrowed</p>
            <BookOpen size={20} className="text-orange-500" />
          </div>

          <h2 className="text-2xl font-bold text-slate-800 mt-2">
            {activeRecords}
          </h2>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Returned</p>
            <RotateCcw size={20} className="text-green-600" />
          </div>

          <h2 className="text-2xl font-bold text-slate-800 mt-2">
            {returnedRecords}
          </h2>
        </div>

      </div>

      <div className="bg-white rounded-xl p-5 border border-slate-200">

        <div className="flex items-center gap-3 border rounded-lg px-3 py-2 max-w-md mb-6">
          <Search size={19} className="text-slate-400" />

          <input
            type="text"
            placeholder="Search by book, member or record ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="outline-none w-full text-sm"
          />
        </div>

        {filteredRecords.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b text-sm text-slate-500">
                  <th className="py-3 px-4">Record ID</th>
                  <th className="py-3 px-4">Book</th>
                  <th className="py-3 px-4">Member</th>
                  <th className="py-3 px-4">Borrow Date</th>
                  <th className="py-3 px-4">Return Date</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-center">Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredRecords.map((record) => {
                  const book = getBook(record.bookId);
                  const member = getMember(record.memberId);
                  const isReturned = record.returnDate !== null;

                  return (
                    <tr
                      key={record.borrowId}
                      className="border-b last:border-0 hover:bg-slate-50"
                    >
                      <td className="py-4 px-4 text-slate-500">
                        {record.borrowId}
                      </td>

                      <td className="py-4 px-4 font-medium text-slate-800">
                        {book?.title || 'Unknown Book'}
                      </td>

                      <td className="py-4 px-4 text-slate-600">
                        {member?.memberName || 'Unknown Member'}
                      </td>

                      <td className="py-4 px-4 text-slate-600 whitespace-nowrap">
                        {formatDate(record.borrowDate)}
                      </td>

                      <td className="py-4 px-4 text-slate-600 whitespace-nowrap">
                        {formatDate(record.returnDate)}
                      </td>

                      <td className="py-4 px-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            isReturned
                              ? 'bg-green-100 text-green-700'
                              : 'bg-orange-100 text-orange-700'
                          }`}
                        >
                          {isReturned ? 'Returned' : 'Borrowed'}
                        </span>
                      </td>

                      <td className="py-4 px-4">
                        <div className="flex justify-center">
                          {!isReturned ? (
                            <button
                              onClick={() => handleReturn(record.borrowId)}
                              title="Return Book"
                              className="flex items-center gap-1 text-green-600 hover:text-green-800 text-sm font-medium"
                            >
                              <RotateCcw size={16} />
                              Return
                            </button>
                          ) : (
                            <span className="text-slate-400 text-sm">
                              Completed
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="py-16 text-center">
            <ClipboardList size={40} className="mx-auto text-slate-300" />

            <h2 className="font-semibold text-slate-700 mt-3">
              No borrowing records found
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Try another search or create a borrowing record.
            </p>
          </div>
        )}

      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <div className="bg-white w-full max-w-md rounded-xl p-6 shadow-xl">

            <div className="flex justify-between items-center mb-5">
              <h2 className="text-xl font-bold text-slate-800">
                Borrow a Book
              </h2>

              <button
                onClick={closeForm}
                className="text-slate-400 hover:text-slate-700"
              >
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleBorrow} className="space-y-4">

              <div>
                <label className="block text-sm font-medium mb-1">
                  Select Member
                </label>

                <select
                  required
                  value={borrowDetails.memberId}
                  onChange={(e) =>
                    setBorrowDetails({
                      ...borrowDetails,
                      memberId: e.target.value
                    })
                  }
                  className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  <option value="">Choose a member</option>

                  {members.map((member) => (
                    <option
                      key={member.memberId}
                      value={member.memberId}
                    >
                      {member.memberName} ({member.email})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Select Book
                </label>

                <select
                  required
                  value={borrowDetails.bookId}
                  onChange={(e) =>
                    setBorrowDetails({
                      ...borrowDetails,
                      bookId: e.target.value
                    })
                  }
                  className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  <option value="">Choose a book</option>

                  {books.map((book) => {
                    const unavailable = records.some(
                      (record) =>
                        record.bookId === book.id &&
                        record.returnDate === null
                    );

                    return (
                      <option
                        key={book.id}
                        value={book.id}
                        disabled={unavailable}
                      >
                        {book.title} - {book.author}
                        {unavailable ? ' (Currently borrowed)' : ''}
                      </option>
                    );
                  })}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Borrow Date
                </label>

                <div className="flex items-center gap-2 border rounded-lg px-3 py-2 text-slate-600">
                  <CalendarDays size={17} className="text-slate-400" />
                  {new Date().toLocaleDateString('en-IN')}
                </div>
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
                  Confirm Borrow
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default Borrowing;
