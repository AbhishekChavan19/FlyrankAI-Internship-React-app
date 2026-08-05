import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { get, getDatabase, ref, remove, set } from 'firebase/database'
import type { Movie } from '../types/movie'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)
export const database = getDatabase(app)

function assertUserId(userId: string): void {
  if (!userId?.trim()) {
    throw new Error('A valid user ID is required.')
  }
}

export async function addFavourite(userId: string, movie: Movie): Promise<void> {
  assertUserId(userId)

  try {
    await set(ref(database, `users/${userId}/favourites/${movie.imdbID}`), movie)
  } catch (error) {
    throw new Error(
      `Failed to add favourite movie: ${error instanceof Error ? error.message : 'Unknown error'}`,
    )
  }
}

export async function removeFavourite(userId: string, imdbID: string): Promise<void> {
  assertUserId(userId)

  try {
    await remove(ref(database, `users/${userId}/favourites/${imdbID}`))
  } catch (error) {
    throw new Error(
      `Failed to remove favourite movie: ${error instanceof Error ? error.message : 'Unknown error'}`,
    )
  }
}

export async function getFavourites(userId: string): Promise<Movie[]> {
  assertUserId(userId)

  try {
    const favouritesRef = ref(database, `users/${userId}/favourites`)
    const snapshot = await get(favouritesRef)

    if (!snapshot.exists()) {
      return []
    }

    const favourites = snapshot.val() as Record<string, Movie>
    return Object.values(favourites)
  } catch (error) {
    throw new Error(
      `Failed to load favourite movies: ${error instanceof Error ? error.message : 'Unknown error'}`,
    )
  }
}
