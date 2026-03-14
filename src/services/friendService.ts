import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  serverTimestamp, 
  query, 
  where, 
  onSnapshot 
} from 'firebase/firestore';
import { db, auth } from '../firebase';

export const sendFriendRequest = async (toId: string) => {
  if (!auth.currentUser) throw new Error('User not authenticated');
  
  const path = 'friendRequests';
  try {
    await addDoc(collection(db, path), {
      fromId: auth.currentUser.uid,
      toId,
      status: 'pending',
      createdAt: serverTimestamp()
    });
  } catch (error) {
    console.error('Error sending friend request:', error);
    throw error;
  }
};

export const respondToFriendRequest = async (requestId: string, status: 'accepted' | 'declined') => {
  const path = `friendRequests/${requestId}`;
  try {
    const requestRef = doc(db, 'friendRequests', requestId);
    await updateDoc(requestRef, { status });
  } catch (error) {
    console.error('Error responding to friend request:', error);
    throw error;
  }
};

export const deleteFriendRequest = async (requestId: string) => {
  try {
    await deleteDoc(doc(db, 'friendRequests', requestId));
  } catch (error) {
    console.error('Error deleting friend request:', error);
    throw error;
  }
};

export const subscribeToIncomingRequests = (callback: (requests: any[]) => void) => {
  if (!auth.currentUser) return () => {};
  
  const q = query(
    collection(db, 'friendRequests'),
    where('toId', '==', auth.currentUser.uid),
    where('status', '==', 'pending')
  );

  return onSnapshot(q, (snapshot) => {
    const requests = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    callback(requests);
  });
};
