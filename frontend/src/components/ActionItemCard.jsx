import React from 'react';

// Sub-components for specific looks
const EmailView = ({ payload }) => (
  <div className="text-sm text-gray-600">
    <span className="font-bold">Email to:</span> {payload.recipient}
  </div>
);

const CalendarView = ({ payload }) => (
  <div className="text-sm text-blue-600">
    📅 {new Date(payload.scheduledTime).toLocaleString()}
  </div>
);

const priorityColors = {
  HIGH: 'bg-red-100 text-red-800',
  MEDIUM: 'bg-yellow-100 text-yellow-800',
  LOW: 'bg-green-100 text-green-800'
};

const ActionItemCard = ({ item, onToggle, onDelete }) => {
  return (
    <div className="border p-4 mb-2 rounded shadow-sm bg-white flex justify-between items-center">
      <div>
        <div className="flex items-center gap-2 mb-1">
          {/* Priority Badge */}
          <span className={`text-xs px-2 py-0.5 rounded font-bold ${priorityColors[item.priority] || 'bg-gray-100'}`}>
            {item.priority}
          </span>
          <h3 className={`font-bold ${item.isCompleted ? 'line-through text-gray-400' : 'text-gray-800'}`}>
            {item.title}
          </h3>
        </div>
        
        <div className="mt-1">
          {item.type === 'EMAIL' && <EmailView payload={item.payload} />}
          {item.type === 'CALENDAR' && <CalendarView payload={item.payload} />}
          {item.type === 'REMINDER' && <span className="text-orange-500 text-sm">⏰ {new Date(item.payload.scheduledTime).toLocaleTimeString()}</span>}
        </div>
      </div>

      <div className="flex gap-2">
        <button 
          onClick={() => onToggle(item._id)}
          className={`px-3 py-1 rounded text-sm ${item.isCompleted ? 'bg-gray-200 text-gray-600' : 'bg-blue-500 text-white'}`}
        >
          {item.isCompleted ? 'Undo' : 'Done'}
        </button>
        
        <button 
          onClick={() => onDelete(item._id)}
          className="bg-red-100 text-red-600 px-3 py-1 rounded text-sm hover:bg-red-200"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default ActionItemCard;