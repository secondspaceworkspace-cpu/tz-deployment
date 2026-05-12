import React, { createContext, useContext, useEffect, useState } from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { doc, getDoc, onSnapshot, getDocs, collection, setDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';

export interface AdminPermissions {
  can_view_leads: boolean;
  can_edit_leads: boolean;
  can_manage_blogs: boolean;
  can_manage_faqs: boolean;
  can_manage_certificates: boolean;
  can_manage_courses: boolean;
  can_manage_admins: boolean;
}

export interface AdminProfile {
  uid: string;
  email: string;
  displayName: string;
  role: 'super_admin' | 'admin';
  permissions: AdminPermissions;
  isActive: boolean;
}

interface AdminContextType {
  admin: AdminProfile | null;
  loading: boolean;
  isSuperAdmin: boolean;
  hasPermission: (permission: keyof AdminPermissions) => boolean;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [user, authLoading] = useAuthState(auth);
  const [admin, setAdmin] = useState<AdminProfile | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    console.log("AdminContext: Effect triggered", { authLoading, userEmail: user?.email });

    if (authLoading) return;

    if (!user) {
      console.log("AdminContext: No user, setting loading false");
      setAdmin(null);
      setLoading(false);
      return;
    }

    console.log("AdminContext: User found, setting loading true and starting listener");
    setLoading(true);

    // Listen to admin profile changes
    const unsub = onSnapshot(doc(db, "admins", user.uid), async (docSnap) => {
      console.log("AdminContext: Snapshot received", { exists: docSnap.exists() });
      
      if (docSnap.exists()) {
        const data = docSnap.data() as AdminProfile;
        console.log("AdminContext: Admin record found", { role: data.role, isActive: data.isActive });
        
        if (data.isActive === false) {
          setAdmin(null);
        } else {
          setAdmin({ ...data, uid: docSnap.id });
        }
        setLoading(false);
      } else {
        console.log("AdminContext: No admin record found, starting bootstrap check...");
        // Bootstrap: If no admins exist at all, make this first user a Super Admin
        try {
          const adminsSnap = await getDocs(collection(db, "admins"));
          console.log("AdminContext: Bootstrap check query finished", { empty: adminsSnap.empty });
          
          if (adminsSnap.empty) {
            console.log("AdminContext: Creating first Super Admin...");
            const firstAdmin: Partial<AdminProfile> = {
              email: user.email || '',
              displayName: user.displayName || 'Super Admin',
              role: 'super_admin',
              isActive: true,
              permissions: {
                can_view_leads: true,
                can_edit_leads: true,
                can_manage_blogs: true,
                can_manage_faqs: true,
                can_manage_certificates: true,
                can_manage_courses: true,
                can_manage_admins: true,
              }
            };
            await setDoc(doc(db, "admins", user.uid), firstAdmin);
            console.log("AdminContext: First Super Admin created");
          } else {
            console.log("AdminContext: Other admins exist, this user is NOT an admin");
            setAdmin(null);
            setLoading(false);
          }
        } catch (err) {
          console.error("AdminContext: Bootstrap error", err);
          setAdmin(null);
          setLoading(false);
        }
      }
    }, (error) => {
      console.error("AdminContext: Snapshot error", error);
      setAdmin(null);
      setLoading(false);
    });

    return () => unsub();
  }, [user, authLoading]);

  const hasPermission = (permission: keyof AdminPermissions) => {
    if (!admin) return false;
    if (admin.role === 'super_admin') return true;
    return admin.permissions[permission] || false;
  };

  const value = {
    admin,
    loading: authLoading || loading,
    isSuperAdmin: admin?.role === 'super_admin',
    hasPermission
  };

  return (
    <AdminContext.Provider value={value}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (context === undefined) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
}

