import { create } from 'zustand'
import { onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut as firebaseSignOut, updateProfile } from 'firebase/auth'
import { auth } from '../firebase'

const useAuthStore = create((set) => ({
  user: null,
  loading: true,
  login: async (email, password) => {
    const userCredential = await signInWithEmailAndPassword(auth, email, password)
    set({ user: userCredential.user, loading: false })
    return userCredential.user
  },
  signup: async (email, password, displayName) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password)

    if (displayName) {
      // Firebase 사용자 프로필에 닉네임을 저장합니다.
      await updateProfile(userCredential.user, { displayName })
    }

    set({ user: { ...userCredential.user, displayName }, loading: false })
    return { ...userCredential.user, displayName }
  },
  logout: async () => {
    await firebaseSignOut(auth)
    set({ user: null, loading: false })
  },
  initializeAuth: () => {
    onAuthStateChanged(auth, (user) => {
      set({ user, loading: false })
    })
  },
}))

export default useAuthStore
