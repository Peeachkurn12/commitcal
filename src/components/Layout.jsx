import React from 'react';
import { User, Settings, AlertCircle, Bookmark } from 'lucide-react';

const Sidebar = ({ toraeList, myEvents, userName, onChangeName }) => {
  return (
    <div className="w-80 flex flex-col gap-6 h-full overflow-y-auto pr-4">
      {/* Panel A: Torae List */}
      <div className="panel-card bg-red-50/30 border-red-100">
        <div className="flex items-center gap-2 mb-4">
          <AlertCircle className="text-red-500" size={20} />
          <h3 className="heading-orange !text-red-500 text-lg">Top List - Torae Users</h3>
        </div>
        <div className="space-y-3">
          {toraeList?.length > 0 ? toraeList.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between p-2 bg-white rounded-lg shadow-sm border border-red-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center text-red-600 font-bold">
                  {item.user_name[0]}
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-800">{item.user_name}</p>
                  <p className="text-xs text-gray-500 truncate w-32">{item.event_topic}</p>
                </div>
              </div>
              <span className="bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                ❌ ผิดนัด
              </span>
            </div>
          )) : (
            <p className="text-xs text-gray-400 italic text-center py-4">No recent Toraes</p>
          )}
        </div>
      </div>

      {/* Panel B: List Mark */}
      <div className="panel-card flex-1">
        <div className="flex items-center gap-2 mb-4">
          <Bookmark className="text-primary" size={20} />
          <h3 className="heading-orange text-lg">List Mark</h3>
        </div>
        <div className="space-y-3">
          {myEvents?.length > 0 ? myEvents.map((event, idx) => (
            <div key={idx} className="p-3 bg-gray-50 rounded-lg border border-gray-100 hover:border-primary/30 transition-colors cursor-pointer">
              <p className="text-sm font-bold text-gray-800">{event.topic_name}</p>
              <div className="flex justify-between items-center mt-1">
                <p className="text-[10px] text-gray-500">{event.time} | {new Date(event.date.seconds * 1000).toLocaleDateString()}</p>
                <p className="text-[10px] bg-blue-100 text-primary px-1.5 py-0.5 rounded font-medium">By {event.created_by}</p>
              </div>
            </div>
          )) : (
            <p className="text-xs text-gray-400 italic text-center py-4">No events found</p>
          )}
        </div>
      </div>
    </div>
  );
};

const Header = ({ userName, onChangeName }) => (
  <header className="flex justify-between items-center py-6">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg">
        C
      </div>
      <h1 className="text-2xl font-black text-primary tracking-tight">CommitCal</h1>
    </div>
    
    <div className="flex items-center gap-4 bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100">
      <div className="text-right">
        <p className="text-xs text-gray-400 font-bold uppercase">Welcome back</p>
        <p className="text-sm font-black text-gray-800 leading-tight">Hello, {userName}</p>
      </div>
      <button 
        onClick={onChangeName}
        className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-400 hover:text-primary"
      >
        <Settings size={20} />
      </button>
    </div>
  </header>
);

const Layout = ({ children, toraeList, myEvents, userName, onChangeName }) => {
  return (
    <div className="max-w-7xl mx-auto px-6 min-h-screen flex flex-col font-sarabun">
      <Header userName={userName} onChangeName={onChangeName} />
      <div className="flex flex-1 gap-8 pb-8">
        <Sidebar toraeList={toraeList} myEvents={myEvents} userName={userName} onChangeName={onChangeName} />
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
