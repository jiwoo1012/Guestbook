import { create } from 'zustand'
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  updateDoc,
  deleteDoc,
  doc,
} from 'firebase/firestore'
import { db } from '../firebase'

const useGuestbookStore = create((set, get) => ({
  posts: [],
  loading: true,
  error: null,
  subscribeToPosts: () => {
    const q = query(collection(db, 'guestbookPosts'), orderBy('createdAt', 'desc'))
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const posts = snapshot.docs.map((docSnapshot) => ({
          id: docSnapshot.id,
          ...docSnapshot.data(),
        }))
        set({ posts, loading: false, error: null })
      },
      (error) => {
        set({ error: error.message, loading: false })
      },
    )

    return unsubscribe
  },
  addPost: async (postData) => {
    await addDoc(collection(db, 'guestbookPosts'), {
      ...postData,
      createdAt: new Date().toISOString(),
    })
  },
  updatePost: async (postId, updatedData) => {
    const postRef = doc(db, 'guestbookPosts', postId)
    await updateDoc(postRef, updatedData)
  },
  deletePost: async (postId) => {
    const postRef = doc(db, 'guestbookPosts', postId)
    await deleteDoc(postRef)
  },
}))

export default useGuestbookStore
