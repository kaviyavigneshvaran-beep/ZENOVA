
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp, query, where, orderBy, getDocs } from "firebase/firestore";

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
    const q = query(
      collection(db, "incidents"),
      where("userId", "==", userId),
      orderBy("timestamp", "desc")
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Incident[];
  } catch (error) {
    console.error("Error fetching incidents:", error);
    return [];
  }
}
