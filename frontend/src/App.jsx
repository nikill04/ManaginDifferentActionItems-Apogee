import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ActionItemCard from './components/ActionItemCard';

function App() {
  const [items, setItems] = useState([]);
  
  const [newItem, setNewItem] = useState({
    title: '',
    type: 'REMINDER',
    priority: 'MEDIUM',
    payload: {} 
  });

  // Load data on startup
  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/items');
      setItems(res.data);
    } catch (err) {
      console.log("Error fetching data:", err); 
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Quick hack to set payload based on type
    // In future this should be a modal
    let payload = {};
    if (newItem.type === 'EMAIL') payload = { recipient: 'boss@company.com', subject: 'Update' };
    if (newItem.type === 'CALENDAR') payload = { scheduledTime: new Date(), location: 'GMeet' };
    if (newItem.type === 'REMINDER') payload = { scheduledTime: new Date() };

    try {
      await axios.post('http://localhost:5000/api/items', { ...newItem, payload });
      setNewItem({ ...newItem, title: '' }); 
      fetchItems(); 
    } catch (err) {
      alert("Something went wrong");
    }
  };

  const handleToggle = async (id) => {
    await axios.put(`http://localhost:5000/api/items/${id}/toggle`);
    fetchItems();
  };

  const handleDelete = async (id) => {
    if(confirm("Delete this?")) {
        await axios.delete(`http://localhost:5000/api/items/${id}`);
        fetchItems();
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10 font-sans">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-2 text-gray-800">My Action Items</h1>
        <p className="text-gray-500 mb-6">Apogee Assignment - MERN Stack</p>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="bg-white p-5 rounded shadow mb-6 flex gap-3">
          <input 
            type="text" 
            placeholder="Add a new task..." 
            className="border p-2 flex-grow rounded"
            value={newItem.title}
            onChange={(e) => setNewItem({...newItem, title: e.target.value})}
            required
          />
          <select 
            className="border p-2 rounded"
            value={newItem.type}
            onChange={(e) => setNewItem({...newItem, type: e.target.value})}
          >
            <option value="REMINDER">Reminder</option>
            <option value="EMAIL">Email</option>
            <option value="CALENDAR">Calendar</option>
          </select>
          <select 
            className="border p-2 rounded"
            value={newItem.priority}
            onChange={(e) => setNewItem({...newItem, priority: e.target.value})}
          >
            <option value="LOW">Low</option>
            <option value="MEDIUM">Med</option>
            <option value="HIGH">High</option>
          </select>
          <button type="submit" className="bg-blue-600 text-white px-5 py-2 rounded font-semibold">
            Add
          </button>
        </form>

        {/* List */}
        <div>
          {items.map((item) => (
            <ActionItemCard 
              key={item._id} 
              item={item} 
              onToggle={handleToggle} 
              onDelete={handleDelete}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;