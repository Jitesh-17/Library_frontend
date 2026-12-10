
import { useState } from 'react';
import {
  Users,
  Search,
  Plus,
  Pencil,
  Trash2,
  X,
  Mail
} from 'lucide-react';

import { useLibrary } from '../context/LibraryContext';

function Members() {
  const { members, addMember, updateMember, deleteMember } = useLibrary();

  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [newMember, setNewMember] = useState({
    memberName: '',
    email: ''
  });

  const filteredMembers = members.filter((member) =>
    member.memberName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openAddForm = () => {
    setEditingId(null);
    setNewMember({ memberName: '', email: '' });
    setShowForm(true);
  };

  const handleEdit = (member) => {
    setEditingId(member.memberId);

    setNewMember({
      memberName: member.memberName,
      email: member.email
    });

    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setNewMember({ memberName: '', email: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const memberName = newMember.memberName.trim();
    const email = newMember.email.trim();

    if (!memberName || !email) return;

    const memberData = { memberName, email };

    if (editingId !== null) {
      updateMember(editingId, memberData);
    } else {
      addMember(memberData);
    }

    closeForm();
  };

  const handleDelete = (memberId) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this member?'
    );

    if (!confirmed) return;

    const deleted = deleteMember(memberId);

    if (!deleted) {
      alert('This member has borrowing history and cannot be deleted.');
    }
  };

  return (
    <div className="space-y-6">

      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Members
          </h1>

          <p className="text-slate-500 mt-1">
            Manage registered library members.
          </p>
        </div>

        <button
          onClick={openAddForm}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Member
        </button>
      </div>

      <div className="bg-white rounded-xl p-5 border border-slate-200">

        <div className="flex items-center gap-3 border rounded-lg px-3 py-2 max-w-md mb-6">
          <Search size={19} className="text-slate-400" />

          <input
            type="text"
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="outline-none w-full text-sm"
          />
        </div>

        {filteredMembers.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b text-sm text-slate-500">
                  <th className="py-3 px-4">ID</th>
                  <th className="py-3 px-4">Member Name</th>
                  <th className="py-3 px-4">Email</th>
                  <th className="py-3 px-4 text-center">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredMembers.map((member) => (
                  <tr
                    key={member.memberId}
                    className="border-b last:border-0 hover:bg-slate-50"
                  >
                    <td className="py-4 px-4 text-slate-500">
                      {member.memberId}
                    </td>

                    <td className="py-4 px-4 font-medium text-slate-800">
                      {member.memberName}
                    </td>

                    <td className="py-4 px-4 text-slate-600">
                      <div className="flex items-center gap-2">
                        <Mail size={15} className="text-slate-400" />
                        {member.email}
                      </div>
                    </td>

                    <td className="py-4 px-4">
                      <div className="flex justify-center gap-3">
                        <button
                          onClick={() => handleEdit(member)}
                          title="Edit Member"
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <Pencil size={18} />
                        </button>

                        <button
                          onClick={() => handleDelete(member.memberId)}
                          title="Delete Member"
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
            <Users size={40} className="mx-auto text-slate-300" />

            <h2 className="font-semibold text-slate-700 mt-3">
              No members found
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Try searching with another name or email.
            </p>
          </div>
        )}

      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <div className="bg-white w-full max-w-md rounded-xl p-6 shadow-xl">

            <div className="flex justify-between items-center mb-5">
              <h2 className="text-xl font-bold text-slate-800">
                {editingId !== null ? 'Edit Member' : 'Add New Member'}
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
                  Member Name
                </label>

                <input
                  type="text"
                  required
                  maxLength={50}
                  value={newMember.memberName}
                  onChange={(e) =>
                    setNewMember({
                      ...newMember,
                      memberName: e.target.value
                    })
                  }
                  className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter member name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Email Address
                </label>

                <input
                  type="email"
                  required
                  maxLength={50}
                  value={newMember.email}
                  onChange={(e) =>
                    setNewMember({
                      ...newMember,
                      email: e.target.value
                    })
                  }
                  className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter email address"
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
                  {editingId !== null ? 'Update Member' : 'Save Member'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default Members;
