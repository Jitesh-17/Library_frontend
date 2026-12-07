
import {
  BookOpen,
  Users,
  BookMarked,
  Clock
} from 'lucide-react';

const stats = [
  {
    title: 'Total Books',
    value: '1,250',
    icon: BookOpen,
    color: 'bg-blue-100 text-blue-600'
  },
  {
    title: 'Total Members',
    value: '320',
    icon: Users,
    color: 'bg-purple-100 text-purple-600'
  },
  {
    title: 'Books Borrowed',
    value: '86',
    icon: BookMarked,
    color: 'bg-orange-100 text-orange-600'
  },
  {
    title: 'Overdue Books',
    value: '12',
    icon: Clock,
    color: 'bg-red-100 text-red-600'
  }
];

function Dashboard() {
  return (
    <div className="space-y-8">

      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Dashboard
        </h1>

        <p className="text-slate-500 mt-1">
          Welcome back! Here's your library overview.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="bg-white p-6 rounded-xl shadow-sm border border-slate-200"
            >
              <div className="flex items-center justify-between">

                <div>
                  <p className="text-sm text-slate-500">
                    {stat.title}
                  </p>

                  <h2 className="text-3xl font-bold text-slate-800 mt-2">
                    {stat.value}
                  </h2>
                </div>

                <div className={`p-3 rounded-xl ${stat.color}`}>
                  <Icon size={26} />
                </div>

              </div>
            </div>
          );
        })}

      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">

        <h2 className="text-lg font-semibold text-slate-800 mb-5">
          Recent Activity
        </h2>

        <div className="space-y-4">

          <div className="flex justify-between items-center border-b pb-4">
            <div>
              <p className="font-medium text-slate-800">
                Clean Code
              </p>
              <p className="text-sm text-slate-500">
                Borrowed by Rahul Sharma
              </p>
            </div>

            <span className="text-sm text-blue-600">
              Borrowed
            </span>
          </div>

          <div className="flex justify-between items-center border-b pb-4">
            <div>
              <p className="font-medium text-slate-800">
                Effective Java
              </p>
              <p className="text-sm text-slate-500">
                Returned by Aman Das
              </p>
            </div>

            <span className="text-sm text-green-600">
              Returned
            </span>
          </div>

          <div className="flex justify-between items-center">
            <div>
              <p className="font-medium text-slate-800">
                Spring in Action
              </p>
              <p className="text-sm text-slate-500">
                Borrowed by Priya Singh
              </p>
            </div>

            <span className="text-sm text-blue-600">
              Borrowed
            </span>
          </div>

        </div>
      </div>

    </div>
  );
}

export default Dashboard;
