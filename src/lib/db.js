import { 
  collection, 
  addDoc, 
  getDoc, 
  getDocs, 
  doc, 
  updateDoc, 
  query, 
  where, 
  orderBy, 
  Timestamp,
  setDoc,
  arrayUnion
} from "firebase/firestore";
import { db } from "./firebase";
import { nanoid } from "nanoid";

// --- Helper: Torae Check Logic ---
export const runToraeCheck = async () => {
  const now = new Date();
  const eventsRef = collection(db, "events");
  const q = query(eventsRef, where("status", "==", "active"));
  const snapshot = await getDocs(q);

  for (const eventDoc of snapshot.docs) {
    const event = eventDoc.data();
    const deadlineDate = event.deadline.toDate();
    const twoHoursPast = new Date(deadlineDate.getTime() + 2 * 60 * 60 * 1000);

    if (now > twoHoursPast) {
      let updated = false;
      const attendees = event.attendees.map(a => {
        if (a.status === 'acknowledged') {
          a.status = 'torae';
          updated = true;
          // Add to torae_list
          addDoc(collection(db, "torae_list"), {
            user_name: a.name,
            event_id: eventDoc.id,
            event_topic: event.topic_name,
            offense_date: event.date,
            recorded_at: Timestamp.now()
          });
        }
        return a;
      });

      if (updated) {
        await updateDoc(doc(db, "events", eventDoc.id), { attendees });
      }
    }
  }
};

// --- API Functions ---

export const createEvent = async (eventData) => {
  const eventId = nanoid(10);
  const eventDate = new Date(`${eventData.date}T${eventData.time}`);
  const deadline = new Date(eventDate.getTime() - (eventData.deadline_hours || 1) * 60 * 60 * 1000);

  const data = {
    topic_name: eventData.topic_name,
    date: Timestamp.fromDate(eventDate),
    time: eventData.time,
    created_by: eventData.created_by,
    description: eventData.description,
    deadline: Timestamp.fromDate(deadline),
    created_at: Timestamp.now(),
    attendees: [],
    status: 'active'
  };

  await setDoc(doc(db, "events", eventId), data);
  return { id: eventId, ...data };
};

export const getEventById = async (id) => {
  const eventDoc = await getDoc(doc(db, "events", id));
  if (!eventDoc.exists()) throw new Error("Event not found");
  return { id: eventDoc.id, ...eventDoc.data() };
};

export const acknowledgeEvent = async (id, name, message) => {
  const eventRef = doc(db, "events", id);
  const eventDoc = await getDoc(eventRef);
  
  if (!eventDoc.exists()) throw new Error("Event not found");
  
  const attendee = {
    name,
    message,
    acknowledged_at: Timestamp.now(),
    confirmed_at: null,
    status: 'acknowledged'
  };

  await updateDoc(eventRef, {
    attendees: arrayUnion(attendee)
  });
  
  return attendee;
};

export const confirmAttendance = async (id, name, note) => {
  const eventRef = doc(db, "events", id);
  const eventDoc = await getDoc(eventRef);
  const event = eventDoc.data();

  const updatedAttendees = event.attendees.map(a => {
    if (a.name === name) {
      return {
        ...a,
        status: 'confirmed',
        confirmed_at: Timestamp.now(),
        confirmation_note: note
      };
    }
    return a;
  });

  await updateDoc(eventRef, { attendees: updatedAttendees });
};

export const getToraeList = async () => {
  const q = query(collection(db, "torae_list"), orderBy("recorded_at", "desc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
};

export const getUserEvents = async (name) => {
  // Firestore doesn't support complex array-contains queries for objects easily
  // So we fetch all events where user is creator OR they are in attendees
  // For simplicity, we'll fetch events created by user and then filter joined ones client-side or fetch more
  const qCreated = query(collection(db, "events"), where("created_by", "==", name));
  const snapCreated = await getDocs(qCreated);
  const created = snapCreated.docs.map(d => ({ id: d.id, ...d.data() }));

  // Filter for joined: fetch all active events and filter (in a real app, you'd structure this better)
  const qActive = query(collection(db, "events"), where("status", "==", "active"));
  const snapActive = await getDocs(qActive);
  const joined = snapActive.docs
    .map(d => ({ id: d.id, ...d.data() }))
    .filter(e => e.attendees.some(a => a.name === name) && e.created_by !== name);

  return [...created, ...joined];
};
