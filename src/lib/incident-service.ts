import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp, query, where, getDocs } from "firebase/firestore";

export type Incident = {
  id?: string;
  userId: string;
  type: 'harassment' | 'distress' | 'general';
  detectedEmotion: string;
  message: string;
  aiResponse: string;
  timestamp: any;
};

export async function logIncident(incident: Omit<Incident, 'id' | 'timestamp'>) {
  try {
    const docRef = await addDoc(collection(db, "incidents"), {
      ...incident,
      timestamp: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    console.error("Error logging incident:", error);
    return null;
  }
}

export async function getUserIncidents(userId: string) {
  try {
    // Simplified query to avoid composite index requirements
    const q = query(
      collection(db, "incidents"),
      where("userId", "==", userId)
    );
    const querySnapshot = await getDocs(q);
    const incidents = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Incident[];

    // Sort in memory to ensure reliability without needing custom Firestore indexes
    return incidents.sort((a, b) => {
      const timeA = a.timestamp?.seconds || 0;
      const timeB = b.timestamp?.seconds || 0;
      return timeB - timeA;
    });
  } catch (error) {
    console.error("Error fetching incidents:", error);
    return [];
  }
}
