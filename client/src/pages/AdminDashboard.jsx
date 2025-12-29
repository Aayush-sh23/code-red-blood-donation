import { useEffect, useState } from 'react';
import axios from 'axios';

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/admin/users', {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    }).then(res => setUsers(res.data));
  }, []);

  const approveUser = async (id) => {
    await axios.post(`/api/admin/approve/${id}`);
    alert('Approved');
  };

  return (
    <div className="p-12 bg-gray-100 min-h-screen">
      <h2 className="text-4xl font-bold mb-8 text-red-600">Admin Dashboard</h2>
      <div className="grid grid-cols-1 gap-6">
        {users.map(u => (
          <div key={u._id} className="bg-white p-6 rounded-lg shadow">
            <p>{u.mobile} - {u.role}</p>
            {!u.approved && <button onClick={() => approveUser(u._id)} className="bg-green-600 text-white py-2 px-4 rounded">Approve</button>}
          </div>
        ))}
      </div>
    </div>
  );
}