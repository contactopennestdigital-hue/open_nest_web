import { initializeApp } from "firebase/app";
import { getFirestore, addDoc, collection, serverTimestamp } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDDd6GJkD0HCO5H7Hb0_UtOMst5yMK36KU",
  appId: "1:243675704470:web:47bd4ecd3ec11bc421e6b7",
  authDomain: "seraphis-care-project.firebaseapp.com",
  messagingSenderId: "243675704470",
  projectId: "seraphis-care-project",
  storageBucket: "seraphis-care-project.firebasestorage.app",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, "opennestweb");

export async function submitWebsiteInquiry(form) {
  const phoneDigits = form.phone.trim().replace(/\D/g, "").replace(/^91/, "");
  return addDoc(collection(db, "contactInquiries"), {
    name: form.name.trim(),
    company: form.company.trim(),
    email: form.email.trim(),
    phone: phoneDigits ? `+91${phoneDigits}` : "",
    projectType: form.projectType,
    budget: form.budget,
    requirements: form.requirements.trim(),
    message: form.message.trim(),
    status: "new",
    source: "website",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    submittedAt: new Date().toISOString(),
  });
}
