import { db } from "../src/lib/firebase";
import { doc, deleteDoc } from "firebase/firestore";

async function cleanupFaqs() {
  const idsToDelete = ['7', '8', '9', '10'];
  for (const id of idsToDelete) {
    try {
      await deleteDoc(doc(db, "faqs", id));
      console.log(`Deleted FAQ ID: ${id}`);
    } catch (e) {
      console.error(`Error deleting FAQ ID ${id}:`, e);
    }
  }
}

cleanupFaqs();
