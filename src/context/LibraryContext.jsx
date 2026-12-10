
import { createContext, useContext, useState } from 'react';

const LibraryContext = createContext(null);

const initialBooks = [
  { id: 1, title: 'Clean Code', author: 'Robert C. Martin', price: 450 },
  { id: 2, title: 'Effective Java', author: 'Joshua Bloch', price: 550 },
  { id: 3, title: 'The Pragmatic Programmer', author: 'David Thomas', price: 600 },
  { id: 4, title: 'Head First Java', author: 'Kathy Sierra', price: 400 }
];

const initialMembers = [
  { memberId: 1, memberName: 'Rahul Sharma', email: 'rahul@gmail.com' },
  { memberId: 2, memberName: 'Priya Das', email: 'priya@gmail.com' },
  { memberId: 3, memberName: 'Amit Kumar', email: 'amit@gmail.com' },
  { memberId: 4, memberName: 'Sneha Patel', email: 'sneha@gmail.com' }
];

const initialRecords = [
  {
    borrowId: 101,
    bookId: 1,
    memberId: 1,
    borrowDate: '2026-12-01',
    returnDate: null
  },
  {
    borrowId: 102,
    bookId: 2,
    memberId: 2,
    borrowDate: '2026-12-02',
    returnDate: '2026-12-05'
  },
  {
    borrowId: 103,
    bookId: 3,
    memberId: 3,
    borrowDate: '2026-12-04',
    returnDate: null
  }
];

function getToday() {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

export function LibraryProvider({ children }) {
  const [books, setBooks] = useState(initialBooks);
  const [members, setMembers] = useState(initialMembers);
  const [records, setRecords] = useState(initialRecords);

  // Book operations
  const addBook = (bookData) => {
    const newBook = {
      id: Date.now(),
      ...bookData
    };

    setBooks((prevBooks) => [...prevBooks, newBook]);
  };

  const updateBook = (id, updatedData) => {
    setBooks((prevBooks) =>
      prevBooks.map((book) =>
        book.id === id ? { ...book, ...updatedData } : book
      )
    );
  };

  const deleteBook = (id) => {
    const hasHistory = records.some((record) => record.bookId === id);

    if (hasHistory) {
      return false;
    }

    setBooks((prevBooks) => prevBooks.filter((book) => book.id !== id));
    return true;
  };

  // Member operations
  const addMember = (memberData) => {
    const newMember = {
      memberId: Date.now(),
      ...memberData
    };

    setMembers((prevMembers) => [...prevMembers, newMember]);
  };

  const updateMember = (id, updatedData) => {
    setMembers((prevMembers) =>
      prevMembers.map((member) =>
        member.memberId === id
          ? { ...member, ...updatedData }
          : member
      )
    );
  };

  const deleteMember = (id) => {
    const hasHistory = records.some((record) => record.memberId === id);

    if (hasHistory) {
      return false;
    }

    setMembers((prevMembers) =>
      prevMembers.filter((member) => member.memberId !== id)
    );

    return true;
  };

  // Borrowing operations
  const borrowBook = (bookId, memberId) => {
    const bookExists = books.some((book) => book.id === bookId);
    const memberExists = members.some(
      (member) => member.memberId === memberId
    );

    if (!bookExists || !memberExists) {
      return {
        success: false,
        message: 'Selected book or member does not exist.'
      };
    }

    const alreadyBorrowed = records.some(
      (record) =>
        record.bookId === bookId &&
        record.returnDate === null
    );

    if (alreadyBorrowed) {
      return {
        success: false,
        message: 'This book is currently borrowed and unavailable.'
      };
    }

    const newRecord = {
      borrowId: Date.now(),
      bookId,
      memberId,
      borrowDate: getToday(),
      returnDate: null
    };

    setRecords((prevRecords) => [...prevRecords, newRecord]);

    return { success: true };
  };

  const returnBook = (borrowId) => {
    const recordExists = records.some(
      (record) =>
        record.borrowId === borrowId &&
        record.returnDate === null
    );

    if (!recordExists) {
      return false;
    }

    setRecords((prevRecords) =>
      prevRecords.map((record) =>
        record.borrowId === borrowId
          ? { ...record, returnDate: getToday() }
          : record
      )
    );

    return true;
  };

  const value = {
    books,
    members,
    records,
    addBook,
    updateBook,
    deleteBook,
    addMember,
    updateMember,
    deleteMember,
    borrowBook,
    returnBook
  };

  return (
    <LibraryContext.Provider value={value}>
      {children}
    </LibraryContext.Provider>
  );
}

export function useLibrary() {
  const context = useContext(LibraryContext);

  if (!context) {
    throw new Error('useLibrary must be used inside LibraryProvider');
  }

  return context;
}
