import React, { useState } from 'react';
import { X } from 'lucide-react';

const CreateEventModal = ({ isOpen, onClose, onSave, prefilledDate, userName }) => {
  const [formData, setFormData] = useState({
    topic_name: '',
    date: prefilledDate || new Date().toISOString().split('T')[0],
    time: '09:00',
    description: '',
    deadline_hours: 1
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...formData, created_by: userName });
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg p-6 shadow-2xl overflow-y-auto max-h-[90vh]">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-primary">สร้างนัดหมายใหม่ / New Mark</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg"><X size={20}/></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Topic Name / หัวข้อ</label>
            <input 
              required
              className="w-full border-2 border-gray-100 rounded-xl px-4 py-3 focus:border-primary outline-none"
              value={formData.topic_name}
              onChange={(e) => setFormData({...formData, topic_name: e.target.value})}
              placeholder="Ex. Meeting, Dinner, Football"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Date / วันที่</label>
              <input 
                type="date"
                required
                className="w-full border-2 border-gray-100 rounded-xl px-4 py-3 focus:border-primary outline-none"
                value={formData.date}
                onChange={(e) => setFormData({...formData, date: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Time / เวลา</label>
              <input 
                type="time"
                required
                className="w-full border-2 border-gray-100 rounded-xl px-4 py-3 focus:border-primary outline-none"
                value={formData.time}
                onChange={(e) => setFormData({...formData, time: e.target.value})}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Description / รายละเอียด (Optional)</label>
            <textarea 
              className="w-full border-2 border-gray-100 rounded-xl px-4 py-3 focus:border-primary outline-none h-24"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Deadline Hours before event / เตือนล่วงหน้า (ชม.)</label>
            <input 
              type="number"
              min="1"
              className="w-full border-2 border-gray-100 rounded-xl px-4 py-3 focus:border-primary outline-none"
              value={formData.deadline_hours}
              onChange={(e) => setFormData({...formData, deadline_hours: parseInt(e.target.value)})}
            />
          </div>

          <div className="pt-4">
            <button 
              type="submit"
              className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg shadow-lg"
            >
              สร้างนัดและแชร์ / Save & Generate Link
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateEventModal;
