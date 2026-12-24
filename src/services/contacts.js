import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { getContactDatabase } from '../firebase';

export function submitContact({ name, email, message }) {
    return addDoc(collection(getContactDatabase(), 'contacts'), {
        name, email, message, timestamp: serverTimestamp(),
    });
}
