import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { format, isSameDay } from 'date-fns';
import { Calendar, Clock, User, Info, CheckCircle2, AlertTriangle } from 'lucide-react';
import { useUser } from '../hooks/useUser';
import { getEventById, acknowledgeEvent, confirmAttendance } from '../lib/db';

const EventPage = () => {
  const { id } = useParams();
  const { userName, saveName } = useUser();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [status, setStatus] = useState('idle'); // idle, success
  
  const [tempName, setTempName] = useState(userName || '');
  const [message, setMessage] = useState('');
  const [note, setNote] = useState('');

  useEffect(() => {
    getEventById(id)
      .then(data => setEvent(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="flex justify-center items-center h-screen font-sarabun">Loading...</div>;
  if (error) return <div className="flex justify-center items-center h-screen font-sarabun text-red-500">{error}</div>;

  const eventDate = new Date(event.date.seconds * 1000);
  const isToday = isSameDay(new Date(), eventDate);
  const deadline = new Date(event.deadline.seconds * 1000);
  const isExpired = new Date() > deadline;

  const userAttendee = event.attendees.find(a => a.name === userName);

  const handleAcknowledge = async (e) => {
    e.preventDefault();
    if (!tempName) return;
    saveName(tempName);

    try {
      await acknowledgeEvent(id, tempName, message);
      setStatus('acknowledged');
      window.location.reload();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleConfirm = async (e) => {
    e.preventDefault();
    try {
      await confirmAttendance(id, userName, note);
      setStatus('confirmed');
      window.location.reload();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12 font-sarabun">
      <div className="bg-white rounded-3xl shadow-xl border-2 border-primary/5 overflow-hidden">
        <div className="bg-primary p-8 text-white relative">
          <h1 className="text-3xl font-black mb-2">{event.topic_name}</h1>
          <div className="flex flex-wrap gap-4 opacity-90 text-sm">
            <span className="flex items-center gap-1"><Calendar size={16}/> {format(eventDate, 'PPP')}</span>
            <span className="flex items-center gap-1"><Clock size={16}/> {event.time}</span>
            <span className="flex items-center gap-1"><User size={16}/> Created by {event.created_by}</span>
          </div>
        </div>

        <div className="p-8">
          {event.description && (
            <div className="mb-8 p-4 bg-gray-50 rounded-xl flex gap-3">
              <Info className="text-primary shrink-0" size={20}/>
              <p className="text-gray-600 text-sm">{event.description}</p>
            </div>
          )}

          {/* Logic based on status and time */}
          {!userAttendee ? (
            // Form 1: Acknowledgment
            <form onSubmit={handleAcknowledge} className="space-y-6">
              <h3 className="text-xl font-bold text-gray-800">ฉันจะไป! / I'm joining</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Your Name / ชื่อของคุณ</label>
                  <input 
                    required
                    className="w-full border-2 border-gray-100 rounded-xl px-4 py-3 focus:border-primary outline-none"
                    value={tempName}
                    onChange={(e) => setTempName(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Message to organizer / ข้อความ</label>
                  <textarea 
                    className="w-full border-2 border-gray-100 rounded-xl px-4 py-3 focus:border-primary outline-none h-24"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="See you there!"
                  />
                </div>
                <div className="flex items-start gap-2 py-2">
                  <input type="checkbox" required id="ack" className="mt-1 accent-primary" />
                  <label htmlFor="ack" className="text-sm text-gray-500">ฉันเห็นและรับทราบ / I acknowledge this</label>
                </div>
                <button type="submit" className="w-full bg-primary text-white py-4 rounded-xl font-black text-lg shadow-lg">บันทึก / Save</button>
              </div>
            </form>
          ) : userAttendee.status === 'confirmed' ? (
            // Status: Confirmed
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 size={48} />
              </div>
              <h2 className="text-2xl font-black text-gray-800">ยืนยันแล้ว! / Confirmed</h2>
              <p className="text-gray-500">คุณยืนยันการเข้าร่วมเมื่อ {format(new Date(userAttendee.confirmed_at.seconds * 1000), 'p')}</p>
            </div>
          ) : isToday ? (
            // Status: Today is the day - Show Confirmation
            <form onSubmit={handleConfirm} className="space-y-6 text-center">
              <div className="w-20 h-20 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertTriangle size={48} />
              </div>
              <h2 className="text-2xl font-black text-gray-800">วันนี้คือวันนัด! / Today is the day!</h2>
              <p className="text-gray-500 mb-6">กรุณายืนยันว่าคุณมาถึงแล้ว หรือเข้าร่วมกิจกรรมแล้ว</p>
              
              <div className="text-left">
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Notes / หมายเหตุเพิ่มเติม</label>
                <textarea 
                  className="w-full border-2 border-gray-100 rounded-xl px-4 py-3 focus:border-primary outline-none h-20"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="I'm here!"
                />
              </div>

              {isExpired ? (
                <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm font-bold flex items-center gap-2 justify-center">
                  <Clock size={18}/> Link หมดอายุแล้ว / Link has expired (Late)
                </div>
              ) : null}

              <button type="submit" className="w-full bg-secondary text-white py-4 rounded-xl font-black text-lg shadow-lg">
                ✅ ยืนยันว่าฉันไปแล้ว / Confirm I attended
              </button>
            </form>
          ) : (
             // Status: Acknowledged but not yet the date
             <div className="text-center py-8">
              <div className="w-20 h-20 bg-blue-100 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 size={48} />
              </div>
              <h2 className="text-2xl font-black text-gray-800">บันทึกแล้ว! / Saved!</h2>
              <p className="text-gray-500 mt-2">กรุณากลับมายืนยันในวันที่ {format(eventDate, 'PPP')}</p>
              <p className="text-xs text-gray-400 mt-1 italic">Please return to confirm on the event date.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventPage;
