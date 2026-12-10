
import { Routes, Route, Navigate } from 'react-router-dom';

import Dashboard from './pages/Dashboard';
import Books from './pages/Books';
import Members from './pages/Members';
import Borrowing from './pages/Borrowing';

import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';

import { LibraryProvider } from './context/LibraryContext';

function App() {
  return (
    <LibraryProvider>
      <div className="flex min-h-screen bg-slate-100">

        <Sidebar />

        <div className="flex-1 min-w-0">
          <Navbar />

          <main className="p-6">
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/books" element={<Books />} />
              <Route path="/members" element={<Members />} />
              <Route path="/borrowing" element={<Borrowing />} />
            </Routes>
          </main>
        </div>

      </div>
    </LibraryProvider>
  );
}

export default App;
