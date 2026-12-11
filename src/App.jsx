
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';

import Dashboard from './pages/Dashboard';
import Books from './pages/Books';
import Members from './pages/Members';
import Borrowing from './pages/Borrowing';
import Login from './pages/Login';
import Register from './pages/Register';

import Sidebar from './components/Sidebar_t';
import Navbar from './components/Navbar';

import { LibraryProvider } from './context/LibraryContext';

function App() {
  const location = useLocation();

  const isAuthPage =
    location.pathname === '/login' ||
    location.pathname === '/register';

  return (
    <LibraryProvider>

      {isAuthPage ? (

        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>

      ) : (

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
                <Route path="*" element={<Navigate to="/dashboard" />} />
              </Routes>
            </main>
          </div>

        </div>

      )}

    </LibraryProvider>
  );
}

export default App;
