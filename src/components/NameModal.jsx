import React, { useState } from 'react';

const NameModal = ({ onSave, initialValue = "" }) => {
  const [name, setName] = useState(initialValue);

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-md p-8 shadow-2xl scale-in-center">
        <h2 className="text-2xl font-black text-primary mb-2">ยินดีต้อนรับ / Welcome</h2>
        <p className="text-gray-500 mb-6 text-sm">กรุณาระบุชื่อของคุณเพื่อเริ่มต้นใช้งาน<br/>Please enter your name to get started.</p>
        
        <input 
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your Name / ชื่อของคุณ"
          className="w-full border-2 border-gray-100 rounded-xl px-4 py-3 focus:border-primary outline-none transition-all mb-6 text-lg font-bold"
          autoFocus
        />
        
        <button 
          onClick={() => name.trim() && onSave(name.trim())}
          className="w-full bg-secondary text-white py-4 rounded-xl font-black text-lg shadow-lg hover:shadow-secondary/20 hover:scale-[1.02] transition-all"
        >
          บันทึก / Get Started
        </button>
      </div>
    </div>
  );
};

export default NameModal;
