
import { Bell, UserCircle } from 'lucide-react';

function Navbar() {
  return (
    <header className="h-20 bg-white border-b border-slate-200 px-6 flex items-center justify-between">

      <div>
        <h2 className="text-xl font-semibold text-slate-800">
          Library Management
        </h2>

        <p className="text-sm text-slate-500">
          Manage your library efficiently
        </p>
      </div>

      <div className="flex items-center gap-5">
        <button className="text-slate-500 hover:text-blue-600">
          <Bell size={22} />
        </button>

        <div className="flex items-center gap-2">
          <UserCircle size={30} className="text-slate-600" />

          <div>
            <p className="text-sm font-semibold text-slate-800">
              Admin
            </p>

            <p className="text-xs text-slate-500">
              Administrator
            </p>
          </div>
        </div>
      </div>

    </header>
  );
}

export default Navbar;
