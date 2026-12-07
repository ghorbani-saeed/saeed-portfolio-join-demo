/**
 * @fileoverview Firebase initialization and configuration for Realtime Database
 * @description This module initializes the Firebase app with the provided configuration
 * and exports the Realtime Database instance for use in other parts of the application.
 * @module scripts/firebaseInit
 */

import { initializeApp } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-app.js";
import { getAuth } from 'https://www.gstatic.com/firebasejs/13.0.0/firebase-auth.js';
import { getDatabase } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyBMLq1f_UfqxjSO564wbJEQskntVY8gpVU",
  authDomain: "saeed-portfolio-join.firebaseapp.com",
  databaseURL: "https://saeed-portfolio-join-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "saeed-portfolio-join",
  storageBucket: "saeed-portfolio-join.firebasestorage.app",
  messagingSenderId: "12339976706",
  appId: "1:12339976706:web:fa81133a49ddde3bdc651b"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);