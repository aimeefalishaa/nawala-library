# Security Specification — Nawala Library Firestore Rules

## 1. Data Invariants

1. **Public Catalog Read, Admin-Only Write**: Anyone (unauthenticated or authenticated) may `get` or `list` `/koleksi`, which contains zero PII. Only verified admins (either `aimeefalishaa@gmail.com` or an email present in `/admins/{email}`) with `email_verified == true` may `create`, `update`, or `delete` `/koleksi` documents.
2. **Strict Schema & Immutability**: Every `/koleksi/{koleksiId}` write must validate all 9 required keys (`judul`, `penulis`, `tahun`, `kategori`, `abstrak`, `tautanBerkas`, `createdAt`, `updatedAt`, `createdByUid`) with `hasAll` and `hasOnly`, numeric bounds on `tahun` (`1800..2100`), allowed enum on `kategori`, `https?://` prefix on `tautanBerkas`, and server timestamps (`request.time`). On update, `createdAt` and `createdByUid` are immutable.
3. **Admin List Protection & PII Isolation**: `/admins/{adminEmail}` documents contain email PII. Unauthenticated users cannot read `/admins`. Regular signed-in users can only `get` their own `/admins/{theirEmail}` check (and never list or read other admins). Only verified admins may `list`, `create`, `update` (`nama` only), or `delete` other admin entries, and the primary admin `aimeefalishaa@gmail.com` cannot be deleted.

## 2. The "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)

1. Unauthenticated `create` on `/koleksi/doc1` with valid fields.
2. Authenticated non-admin (`user@gmail.com`, `email_verified: true`) `create` on `/koleksi/doc1`.
3. Authenticated admin with `email_verified: false` attempting `create` on `/koleksi/doc1` (Email Spoofing attack).
4. Authenticated admin sending a Shadow Field (`isFeatured: true`) on `/koleksi/doc1` create or update.
5. Authenticated admin creating `/koleksi/doc1` with `createdByUid` set to another user's UID (Identity Spoofing).
6. Authenticated admin creating `/koleksi/doc1` with a client-forged past `createdAt` timestamp instead of `request.time`.
7. Authenticated admin updating `/koleksi/doc1` and attempting to mutate `createdAt` or `createdByUid`.
8. Authenticated admin creating `/koleksi/doc1` with `tautanBerkas: "javascript:alert(1)"` (XSS URL poisoning).
9. Authenticated admin creating `/koleksi/doc1` with `tahun: "2025"` (string instead of integer) or `tahun: 9999`.
10. Authenticated admin creating `/koleksi/invalid..id/with/slash` or 200-char ID (Path Variable ID Poisoning).
11. Authenticated non-admin attempting `list` on `/admins` or `get` on `/admins/aimeefalishaa@gmail.com` (PII harvesting).
12. Authenticated non-admin attempting `create` on `/admins/hacker@gmail.com` (Privilege Escalation).
