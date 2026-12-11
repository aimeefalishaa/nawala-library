import { onAuthStateChanged, User } from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react';
import {
  auth,
  db,
  handleFirestoreError,
  OperationType,
  signInWithGoogle,
  signOutUser,
} from '../firebase';
import {
  AdminEntry,
  KategoriKoleksi,
  KoleksiFormInput,
  KoleksiItem,
} from '../types/koleksi';
import {
  CONTOH_KOLEKSI_SEED,
  filterKoleksiBelumAda,
  PRIMARY_ADMIN_EMAIL,
  SEMUA_KATEGORI,
  validateKoleksiForm,
} from '../utils/katalog';

interface FirebaseContextValue {
  user: User | null;
  authReady: boolean;
  authLoading: boolean;
  authError: string | null;
  isAdmin: boolean;
  adminChecked: boolean;
  koleksi: KoleksiItem[];
  koleksiLoading: boolean;
  koleksiError: string | null;
  adminsList: AdminEntry[];
  loginDenganGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  clearAuthError: () => void;
  tambahKoleksi: (input: KoleksiFormInput) => Promise<void>;
  ubahKoleksi: (id: string, input: KoleksiFormInput) => Promise<void>;
  hapusKoleksi: (id: string) => Promise<void>;
  imporDataContoh: () => Promise<{ ditambahkan: number; dilewati: number }>;
  tambahAdmin: (email: string, nama: string) => Promise<void>;
  hapusAdmin: (email: string) => Promise<void>;
}

const FirebaseContext = createContext<FirebaseContextValue | null>(null);

function toMillis(value: unknown): number | undefined {
  if (value instanceof Timestamp) {
    return value.toMillis();
  }
  return undefined;
}

function parseKategori(raw: unknown): KategoriKoleksi {
  if (
    typeof raw === 'string' &&
    (SEMUA_KATEGORI as readonly string[]).includes(raw)
  ) {
    return raw as KategoriKoleksi;
  }
  return 'Buku';
}

export function FirebaseProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminChecked, setAdminChecked] = useState(false);

  const [koleksi, setKoleksi] = useState<KoleksiItem[]>([]);
  const [koleksiLoading, setKoleksiLoading] = useState(true);
  const [koleksiError, setKoleksiError] = useState<string | null>(null);

  const [adminsList, setAdminsList] = useState<AdminEntry[]>([]);

  // 1. Monitor Firebase Authentication & Admin membership
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);

      if (!currentUser || !currentUser.email || !currentUser.emailVerified) {
        setIsAdmin(false);
        setAdminChecked(true);
        return;
      }

      const email = currentUser.email.trim().toLowerCase();
      setAdminChecked(false);

      try {
        const adminRef = doc(db, 'admins', email);
        const snap = await getDoc(adminRef);

        if (email === PRIMARY_ADMIN_EMAIL) {
          if (!snap.exists()) {
            try {
              await setDoc(adminRef, {
                email: PRIMARY_ADMIN_EMAIL,
                nama: (currentUser.displayName || 'Admin Utama').slice(0, 120),
                addedAt: serverTimestamp(),
                addedByUid: currentUser.uid,
              });
            } catch (writeErr) {
              handleFirestoreError(
                writeErr,
                OperationType.CREATE,
                `admins/${email}`
              );
            }
          }
          setIsAdmin(true);
        } else {
          setIsAdmin(snap.exists());
        }
      } catch (err) {
        setIsAdmin(email === PRIMARY_ADMIN_EMAIL);
        try {
          handleFirestoreError(err, OperationType.GET, `admins/${email}`);
        } catch {
          // Recorded via handleFirestoreError; avoid unhandled rejection in auth listener
        }
      } finally {
        setAdminChecked(true);
      }
    });

    return () => unsubscribe();
  }, []);

  // 2. Real-time public subscription to /koleksi
  useEffect(() => {
    setKoleksiLoading(true);
    setKoleksiError(null);

    const koleksiRef = collection(db, 'koleksi');
    const unsubscribe = onSnapshot(
      koleksiRef,
      (snapshot) => {
        const items: KoleksiItem[] = snapshot.docs.map((docSnap) => {
          const data = docSnap.data();
          return {
            id: docSnap.id,
            judul: typeof data.judul === 'string' ? data.judul : '',
            penulis: typeof data.penulis === 'string' ? data.penulis : '',
            tahun: typeof data.tahun === 'number' ? data.tahun : 2025,
            kategori: parseKategori(data.kategori),
            abstrak: typeof data.abstrak === 'string' ? data.abstrak : '',
            tautanBerkas:
              typeof data.tautanBerkas === 'string' ? data.tautanBerkas : '',
            createdAtMs: toMillis(data.createdAt),
            updatedAtMs: toMillis(data.updatedAt),
            createdByUid:
              typeof data.createdByUid === 'string'
                ? data.createdByUid
                : undefined,
          };
        });
        setKoleksi(items);
        setKoleksiLoading(false);
        setKoleksiError(null);
      },
      (error) => {
        setKoleksiLoading(false);
        setKoleksiError(
          'Gagal memuat daftar koleksi dari Firestore. Silakan muat ulang halaman.'
        );
        try {
          handleFirestoreError(error, OperationType.LIST, 'koleksi');
        } catch {
          // Logged cleanly via handleFirestoreError
        }
      }
    );

    return () => unsubscribe();
  }, []);

  // 3. Real-time subscription to /admins ONLY when authenticated admin is verified
  useEffect(() => {
    if (!authReady || !isAdmin) {
      setAdminsList([]);
      return;
    }

    const adminsRef = collection(db, 'admins');
    const unsubscribe = onSnapshot(
      adminsRef,
      (snapshot) => {
        const list: AdminEntry[] = snapshot.docs.map((docSnap) => {
          const data = docSnap.data();
          return {
            email: typeof data.email === 'string' ? data.email : docSnap.id,
            nama: typeof data.nama === 'string' ? data.nama : docSnap.id,
            addedAtMs: toMillis(data.addedAt),
            addedByUid:
              typeof data.addedByUid === 'string' ? data.addedByUid : undefined,
          };
        });
        setAdminsList(list);
      },
      (error) => {
        try {
          handleFirestoreError(error, OperationType.LIST, 'admins');
        } catch {
          // Logged cleanly via handleFirestoreError
        }
      }
    );

    return () => unsubscribe();
  }, [authReady, isAdmin]);

  const loginDenganGoogle = async () => {
    setAuthError(null);
    setAuthLoading(true);
    try {
      await signInWithGoogle();
    } catch (error) {
      const code =
        error && typeof error === 'object' && 'code' in error
          ? String((error as { code: unknown }).code)
          : '';
      if (code === 'auth/popup-closed-by-user') {
        setAuthError('Jendela masuk Google ditutup sebelum proses selesai.');
      } else if (code === 'auth/popup-blocked') {
        setAuthError(
          'Popup masuk diblokir oleh peramban. Izinkan popup untuk situs ini lalu coba lagi.'
        );
      } else {
        setAuthError('Gagal masuk dengan akun Google. Silakan coba kembali.');
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const logout = async () => {
    setAuthError(null);
    setAuthLoading(true);
    try {
      await signOutUser();
    } catch {
      setAuthError('Gagal keluar dari akun. Silakan coba kembali.');
    } finally {
      setAuthLoading(false);
    }
  };

  const tambahKoleksi = async (input: KoleksiFormInput) => {
    if (!user || !isAdmin) {
      throw new Error('Hanya admin yang berhak menambahkan koleksi.');
    }
    const validation = validateKoleksiForm(input);
    if (!validation.valid) {
      const firstMsg = Object.values(validation.errors)[0];
      throw new Error(firstMsg || 'Data koleksi tidak valid.');
    }

    const payload = {
      judul: input.judul.trim(),
      penulis: input.penulis.trim(),
      tahun: Number(input.tahun.trim()),
      kategori: input.kategori,
      abstrak: input.abstrak.trim(),
      tautanBerkas: input.tautanBerkas.trim(),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      createdByUid: user.uid,
    };

    try {
      await addDoc(collection(db, 'koleksi'), payload);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'koleksi');
    }
  };

  const ubahKoleksi = async (id: string, input: KoleksiFormInput) => {
    if (!user || !isAdmin) {
      throw new Error('Hanya admin yang berhak mengubah koleksi.');
    }
    const validation = validateKoleksiForm(input);
    if (!validation.valid) {
      const firstMsg = Object.values(validation.errors)[0];
      throw new Error(firstMsg || 'Data koleksi tidak valid.');
    }

    const payload = {
      judul: input.judul.trim(),
      penulis: input.penulis.trim(),
      tahun: Number(input.tahun.trim()),
      kategori: input.kategori,
      abstrak: input.abstrak.trim(),
      tautanBerkas: input.tautanBerkas.trim(),
      updatedAt: serverTimestamp(),
    };

    try {
      await updateDoc(doc(db, 'koleksi', id), payload);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `koleksi/${id}`);
    }
  };

  const hapusKoleksi = async (id: string) => {
    if (!user || !isAdmin) {
      throw new Error('Hanya admin yang berhak menghapus koleksi.');
    }
    try {
      await deleteDoc(doc(db, 'koleksi', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `koleksi/${id}`);
    }
  };

  const imporDataContoh = async (): Promise<{
    ditambahkan: number;
    dilewati: number;
  }> => {
    if (!user || !isAdmin) {
      throw new Error('Hanya admin yang berhak mengimpor data contoh.');
    }

    let existingItems: KoleksiItem[] = koleksi;
    try {
      const snap = await getDocs(collection(db, 'koleksi'));
      existingItems = snap.docs.map((docSnap) => {
        const data = docSnap.data();
        return {
          id: docSnap.id,
          judul: typeof data.judul === 'string' ? data.judul : '',
          penulis: typeof data.penulis === 'string' ? data.penulis : '',
          tahun: typeof data.tahun === 'number' ? data.tahun : 2024,
          kategori: parseKategori(data.kategori),
          abstrak: typeof data.abstrak === 'string' ? data.abstrak : '',
          tautanBerkas:
            typeof data.tautanBerkas === 'string' ? data.tautanBerkas : '',
        };
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'koleksi');
    }

    const kandidatBaru = filterKoleksiBelumAda(
      CONTOH_KOLEKSI_SEED,
      existingItems
    );
    const dilewati = CONTOH_KOLEKSI_SEED.length - kandidatBaru.length;

    if (kandidatBaru.length === 0) {
      return { ditambahkan: 0, dilewati };
    }

    const batch = writeBatch(db);
    const koleksiCol = collection(db, 'koleksi');

    for (const item of kandidatBaru) {
      const docRef = doc(koleksiCol);
      batch.set(docRef, {
        judul: item.judul,
        penulis: item.penulis,
        tahun: item.tahun,
        kategori: item.kategori,
        abstrak: item.abstrak,
        tautanBerkas: item.tautanBerkas,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        createdByUid: user.uid,
      });
    }

    try {
      await batch.commit();
      return { ditambahkan: kandidatBaru.length, dilewati };
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'koleksi');
    }
  };

  const tambahAdmin = async (emailRaw: string, namaRaw: string) => {
    if (!user || !isAdmin) {
      throw new Error('Hanya admin yang dapat menambahkan admin baru.');
    }
    const email = emailRaw.trim().toLowerCase();
    const nama = namaRaw.trim() || email;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
      throw new Error('Masukkan alamat email Google yang valid.');
    }
    if (nama.length < 1 || nama.length > 120) {
      throw new Error('Nama admin harus antara 1 hingga 120 karakter.');
    }

    try {
      await setDoc(doc(db, 'admins', email), {
        email,
        nama,
        addedAt: serverTimestamp(),
        addedByUid: user.uid,
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `admins/${email}`);
    }
  };

  const hapusAdmin = async (emailRaw: string) => {
    if (!user || !isAdmin) {
      throw new Error('Hanya admin yang dapat menghapus admin.');
    }
    const email = emailRaw.trim().toLowerCase();
    if (email === PRIMARY_ADMIN_EMAIL) {
      throw new Error('Admin utama tidak dapat dihapus.');
    }
    try {
      await deleteDoc(doc(db, 'admins', email));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `admins/${email}`);
    }
  };

  return (
    <FirebaseContext.Provider
      value={{
        user,
        authReady,
        authLoading,
        authError,
        isAdmin,
        adminChecked,
        koleksi,
        koleksiLoading,
        koleksiError,
        adminsList,
        loginDenganGoogle,
        logout,
        clearAuthError: () => setAuthError(null),
        tambahKoleksi,
        ubahKoleksi,
        hapusKoleksi,
        imporDataContoh,
        tambahAdmin,
        hapusAdmin,
      }}
    >
      {children}
    </FirebaseContext.Provider>
  );
}

export function useFirebase() {
  const ctx = useContext(FirebaseContext);
  if (!ctx) {
    throw new Error('useFirebase harus digunakan di dalam FirebaseProvider.');
  }
  return ctx;
}
