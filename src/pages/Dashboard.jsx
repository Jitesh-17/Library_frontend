
import {
  BookOpen,
  Users,
  BookMarked,
  RotateCcw
} from 'lucide-react';

import { useLibrary } from '../context/LibraryContext';

function Dashboard() {
  const { books, members, records } = useLibrary();

  const activeRecords = records.filter(
    (record) => record.returnDate === null
  );

  const returnedRecords = records.filter(
    (record) => record.returnDate !== null
  );

  const stats = [
    {
      title: 'Total Books',
      value: books.length,
      icon: BookOpen,
      color: 'bg-blue-100 text-blue-600'
    },
    {
      title: 'Total Members',
      value: members.length,
      icon: Users,
      color: 'bg-purple-100 text-purple-600'
    },
    {
      title: 'Currently Borrowed',
      value: activeRecords.length,
      icon: BookMarked,
      color: 'bg-orange-100 text-orange-600'
    },
    {
      title: 'Returned Books',
      value: returnedRecords.length,
      icon: RotateCcw,
      color: 'bg-green-100 text-green-600'
    }
  ];

  const formatDate = (date) => {
    if (!date) return '-';

    return new Date(date + 'T00:00:00').toLocaleDateString('en-IN');
  };

  const activities = records.flatMap((record) => {
    const book = books.find((item) => item.id === record.bookId);
    const member = members.find(
      (item) => item.memberId === record.memberId
    );

    const events = [
      {
        id: `borrow-${record.borrowId}`,
        bookTitle: book?.title || 'Unknown Book',
        memberName: member?.memberName || 'Unknown Member',
        type: 'Borrowed',
        date: record.borrowDate
      }
    ];

    if (record.returnDate) {
      events.push({
        id: `return-${record.borrowId}`,
        bookTitle: book?.title || 'Unknown Book',
        memberName: member?.memberName || 'Unknown Member',
        type: 'Returned',
        date: record.returnDate
      });
    }

    return events;
  });

  const recentActivities = activities
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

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

        {recentActivities.length > 0 ? (
          <div className="space-y-4">

            {recentActivities.map((activity, index) => (
              <div
                key={activity.id}
                className={`flex justify-between items-center ${
                  index !== recentActivities.length - 1
                    ? 'border-b pb-4'
                    : ''
                }`}
              >
                <div>
                  <p className="font-medium text-slate-800">
                    {activity.bookTitle}
                  </p>

                  <p className="text-sm text-slate-500">
                    {activity.type} by {activity.memberName}
                  </p>

                  <p className="text-xs text-slate-400 mt-1">
                    {formatDate(activity.date)}
                  </p>
                </div>

                <span
                  className={`text-sm font-medium ${
                    activity.type === 'Borrowed'
                      ? 'text-blue-600'
                      : 'text-green-600'
                  }`}
                >
                  {activity.type}
                </span>
              </div>
            ))}

          </div>
        ) : (
          <p className="text-sm text-slate-500 py-6 text-center">
            No recent activity.
          </p>
        )}

      </div>

    </div>
  );
}

export default Dashboard;
