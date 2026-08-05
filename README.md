# React + TypeScript + Vite Movie App

This project is a Vite + React + TypeScript movie application built with functional components, Firebase authentication, and Firebase-backed favourites.

## Prompt History Used for This App

The following prompts were used during the development of this project:

## AI Assistance Throughout the Implementation

AI helped accelerate the development of this app by scaffolding the Vite + React + TypeScript project, generating the initial component structure, and guiding the implementation of authentication, routing, favourites persistence, and styling. It was especially useful for creating the MVVM-style file structure, wiring Firebase services, suggesting the app flow for auth and protected routes, and turning the project from a basic starter into a working movie app. Throughout the process, AI also assisted with repetitive tasks such as writing boilerplate code, creating reusable components, and organizing the project into services, pages, and types.

## Manual Improvements, Corrections, and Refactoring

After reviewing the AI-generated code, several improvements were made manually to strengthen the app:

- Removed the default Vite starter content and replaced it with a minimal app shell in [src/App.tsx](src/App.tsx).
- Refined the shared header to include real navigation, search UI, and later a logout action in [src/Header.tsx](src/Header.tsx).
- Corrected and improved the Firebase integration so favourites are stored per signed-in user under the correct Realtime Database path in [src/services/firebaseService.ts](src/services/firebaseService.ts).
- Added stronger app logic around authentication flow, including route protection and redirects for unauthenticated and authenticated users in [src/App.tsx](src/App.tsx).
- Organized shared types into [src/types/auth.ts](src/types/auth.ts) and [src/types/movie.ts](src/types/movie.ts) to keep the project structure cleaner.
- Added environment configuration and protected it with [.env](.env) and [.gitignore](.gitignore) so secrets were not exposed.
- Reviewed and improved the generated UI and styling to make the auth form, movie cards, and header feel more polished and consistent.

### Initial app setup
- Initialize a new React application using Vite, React, and TypeScript.
- Use functional components only.
- Do not install any UI library.
- Do not add any movie functionality yet.
- Remove all default Vite content, images, styles, and demonstration code.
- Leave a minimal working React application with an empty App component.
- Do not create any additional components or functionality.

### Header and navigation
- Create a reusable Header component.
- The Header should contain:
  - a Home navigation link
  - a Favourites navigation link
  - a search input
  - a Search button
- Use React Router links for navigation.
- Only create and display the Header.
- Do not create the Home or Favourites screens yet.
- Do not connect the search input to any functionality.

### UI refinements
- Style the Remove button in favourite.
- My login and create account form is not styled, add styling in it.
- Add logout button as well and connect it with logout function.

### Firebase and authentication setup
- Install Firebase and update the existing Firebase configuration.
- Initialize Firebase Authentication using getAuth.
- Initialize Cloud Firestore using getFirestore.
- Export auth and db.
- Read Firebase configuration from Vite environment variables.
- Use the modern modular Firebase SDK.
- Do not add registration or login UI yet.
- Do not add anything new regarding favourites logic yet.
- Create src/services/authService.ts.
- Implement and export these functions:
  - registerUser(email: string, password: string)
  - loginUser(email: string, password: string)
  - logoutUser()
  - subscribeToAuthChanges(callback)
- Use Firebase Authentication.
- Use createUserWithEmailAndPassword for registration.
- Use signInWithEmailAndPassword for login.
- Use signOut for logout.
- Use onAuthStateChanged inside subscribeToAuthChanges.
- Return typed Firebase User data where appropriate.
- Convert Firebase errors into readable messages.
- Do not use React hooks.
- Do not use useState or useEffect.
- Do not render JSX.
- Create the MVVM file structure for authentication.
- Create src/pages/Auth/AuthModel.ts, src/pages/Auth/useAuthViewModel.ts, and src/pages/Auth/AuthView.tsx.
- Add minimal typed placeholder exports.
- Ensure the application still compiles.
- Do not implement registration or login yet.
- Do not add routing yet.
- Implement src/pages/Auth/AuthModel.ts.
- Import the authentication functions from authService.
- Create and export register, login, and logout.
- Trim and normalize the email address.
- Validate that the email and password are not empty.
- Validate that the password contains at least six characters.
- Call the corresponding authService function.
- Return the authenticated Firebase User.
- Do not use React hooks.
- Do not call Firebase Authentication directly outside authService.
- Do not manage UI state.
- Implement the useAuthViewModel custom hook.
- Manage email, password, mode, loading, and error with useState.
- Create handleSubmit and toggleMode.
- Handle login and registration flow through AuthModel.
- Clear previous errors before submitting.
- Manage the loading state.
- Store readable errors.
- Clear the password after successful authentication.
- Return all state and functions needed by AuthView.
- Do not render JSX.
- Do not call Firebase directly.
- Do not import authService directly.
- Implement src/pages/Auth/AuthView.tsx.
- Use useAuthViewModel.
- Display either Login or Create Account based on the current mode.
- Add a controlled email input.
- Add a controlled password input.
- Add a submit button.
- Disable the submit button while loading.
- Display readable validation or Firebase errors.
- Add a button for switching between login and registration.
- Submit the form using onSubmit.
- Prevent the default browser form submission.
- Create a global authentication context.
- Create src/context/AuthContext.tsx.
- Use onAuthStateChanged through authService.
- Store the current Firebase user.
- Store an authLoading state while Firebase restores the session.
- Expose user, authLoading, and logout.
- Wrap the application with AuthProvider.
- Unsubscribe from the authentication listener when the provider unmounts.
- Show a loading state while authentication is being initialized.
- Do not add favourites logic.
- Move types under /types.
- What about AuthProviderProps (AuthContext.tsx), if not issue then ignore.

### Routing and protected access
- Update the application routing.
- Add an /auth route that displays AuthView.
- Allow HomeView to remain publicly accessible.
- Protect the /favourites route.
- When an unauthenticated user opens /favourites, redirect them to /auth.
- When an authenticated user opens /auth, redirect them to /.
- Preserve the Header on every page.
- Use the user and authLoading values from AuthContext.
- If I am unauth and click favourite button from the home page, redirect me to the favourites page.

### Favourites persistence
- Update the existing favourites service so favourites are stored under the signed-in user's profile.
- Use this Real time DB structure:
  - users/{userId}/favourites/{imdbID}
- Update the existing functions so they receive userId:
  - addFavourite(userId: string, movie: Movie)
  - removeFavourite(userId: string, imdbID: string)
  - getFavourites(userId: string)
- Use userId as the parent user document ID.
- Use imdbID as the favourite document ID.
- Preserve the existing function behaviour.
- Do not use React hooks.
- Do not access auth.currentUser inside the service.
- Throw a readable error when userId is missing.
