
import { BookOpen, Search, Plus } from 'lucide-react';

function Books() {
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

        <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
          <Plus size={18} />
          Add Book
        </button>
      </div>

      <div className="bg-white rounded-xl p-5 border border-slate-200">
        <div className="flex items-center gap-3 border rounded-lg px-3 py-2 max-w-md">
          <Search size={19} className="text-slate-400" />
          <input
            type="text"
            placeholder="Search books by title or author..."
            className="outline-none w-full text-sm"
          />
        </div>

        <div className="py-16 text-center">
          <BookOpen size={40} className="mx-auto text-slate-300" />
          <h2 className="font-semibold text-slate-700 mt-3">
            Your book collection
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Book records will appear here.
          </p>
        </div>
      </div>

    </div>
  );
}

export default Books;
