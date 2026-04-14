import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Calendar from './components/Calendar';
import NameModal from './components/NameModal';
import CreateEventModal from './components/CreateEventModal';
import SuccessModal from './components/SuccessModal';
import EventPage from './pages/EventPage';
import { useUser } from './hooks/useUser';

import { createEvent, getToraeList, getUserEvents, runToraeCheck } from './lib/db';

const Home = ({ toraeList, myEvents, userName, onAddEvent, showNameModal, onSaveName }) => {
  const [listName, setListName] = useState('');

  return (
    <div className="space-y-6 pb-20 relative">
      <Calendar 
        currentEvents={myEvents} 
        onDateClick={(date) => onAddEvent(date.toISOString().split('T')[0])} 
        onAddEvent={() => onAddEvent()}
      />
      
      {/* Bottom Bar: Save View */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t-2 border-primary/10 p-4 flex justify-center z-40">
        <div className="max-w-2xl w-full flex gap-3">
          <input 
            type="text" 
            placeholder="Enter list name to save current view / ชื่อรายการที่ต้องการบันทึก" 
            className="flex-1 border-2 border-gray-100 rounded-xl px-4 py-2 focus:border-primary outline-none"
            value={listName}
            onChange={(e) => setListName(e.target.value)}
          />
          <button 
            className="bg-primary text-white px-6 py-2 rounded-xl font-bold hover:bg-blue-600 transition-colors"
            onClick={() => {
              if (listName) {
                alert(`View saved as: ${listName}`);
                setListName('');
              }
            }}
          >
            Save List
          </button>
        </div>
      </div>

      {showNameModal && <NameModal onSave={onSaveName} />}
    </div>
  );
};

function App() {
  const { userName, saveName } = useUser();
  const [showNameModal, setShowNameModal] = useState(!userName);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [prefilledDate, setPrefilledDate] = useState(null);
  const [createdEvent, setCreatedEvent] = useState(null);
  
  const [toraeList, setToraeList] = useState([]);
  const [myEvents, setMyEvents] = useState([]);

  // Fetch data
  const fetchData = async () => {
    try {
      // Run the lazy Torae check
      await runToraeCheck();

      // Torae List
      const tList = await getToraeList();
      setToraeList(tList);

      // User's Events
      if (userName) {
        const uEvents = await getUserEvents(userName);
        setMyEvents(uEvents);
      }
    } catch (err) {
      console.error("Fetch data error:", err);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 30000); // refresh every 30s
    return () => clearInterval(interval);
  }, [userName]);

  const handleSaveEvent = async (eventData) => {
    try {
      const data = await createEvent(eventData);
      setCreatedEvent(data);
      setShowCreateModal(false);
      fetchData();
    } catch (err) {
      alert("Error creating event: " + err.message);
    }
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={
          <Layout 
            toraeList={toraeList} 
            myEvents={myEvents} 
            userName={userName} 
            onChangeName={() => setShowNameModal(true)}
          >
            <Home 
              toraeList={toraeList}
              myEvents={myEvents}
              userName={userName}
              onAddEvent={(date) => {
                setPrefilledDate(date);
                setShowCreateModal(true);
              }}
              showNameModal={showNameModal}
              onSaveName={(name) => {
                saveName(name);
                setShowNameModal(false);
              }}
            />

            {showCreateModal && (
              <CreateEventModal 
                isOpen={showCreateModal}
                onClose={() => setShowCreateModal(false)}
                onSave={handleSaveEvent}
                prefilledDate={prefilledDate}
                userName={userName}
              />
            )}

            {createdEvent && (
              <SuccessModal 
                event={createdEvent} 
                onClose={() => setCreatedEvent(null)} 
              />
            )}
          </Layout>
        } />
        
        <Route path="/event/:id" element={<EventPage />} />
      </Routes>
    </Router>
  );
}

export default App;
