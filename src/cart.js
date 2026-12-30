import { addDoc, collection, deleteDoc, doc, getDocs, serverTimestamp } from 'firebase/firestore';
import { db } from './firebase';

/**
 * Panier propre à chaque utilisateur : Users/{uid}/cart (voir firestore.rules).
 */
const cartCollection = (uid) => collection(db, 'Users', uid, 'cart');

export async function addToUserCart(uid, item) {
  return addDoc(cartCollection(uid), {
    name: item.name,
    description: item.description,
    duration: item.duration,
    price: item.price,
    image: item.image,
    addedAt: serverTimestamp(),
  });
}

export async function getUserCart(uid) {
  const snapshot = await getDocs(cartCollection(uid));
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function removeFromUserCart(uid, itemId) {
  return deleteDoc(doc(db, 'Users', uid, 'cart', itemId));
}

export const cartTotal = (items) => items.reduce((sum, item) => sum + (Number(item.price) || 0), 0);
