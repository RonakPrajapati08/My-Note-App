// DEV-ONLY stand-in for firebase/auth (see vite.mock.config.js).
export const getAuth = () => ({ currentUser: { uid: "test-user", email: "test.user@example.com" } });
export const signOut = async () => { window.__signedOut = true; console.log("[mock] signOut"); };
export const onAuthStateChanged = () => () => {};
export const signInWithEmailAndPassword = async () => ({ user: { uid: "test-user" } });
export const createUserWithEmailAndPassword = async () => ({ user: { uid: "test-user" } });
