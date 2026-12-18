# Security Specification — Nawala Library Firestore Rules

## 1. Data Invariants

1. **Public Catalog Read, Admin-Only Write**: Anyone (unauthenticated or authenticated) may `get` or `list` `/koleksi`, which contains zero PII. Only verified admins (either `aimeefalishaa@gmail.com` or an email present in `/admins/{email}`) with `email_verified == true` may `create`, `update`, or `delete` `/koleksi` documents.
2. **Strict Schema & Immutability (`/koleksi`)**: Every `/koleksi/{koleksiId}` write must validate all 9 required keys (`judul`, `penulis`, `tahun`, `kategori`, `abstrak`, `tautanBerkas`, `createdAt`, `updatedAt`, `createdByUid`) with `hasAll` and `hasOnly`, numeric bounds on `tahun` (`1800..2100`), allowed enum on `kategori`, `https?://` prefix on `tautanBerkas`, and server timestamps (`request.time`). On update, `createdAt` and `createdByUid` are immutable.
3. **Admin List Protection & PII Isolation (`/admins`)**: `/admins/{adminEmail}` documents contain email PII. Unauthenticated users cannot read `/admins`. Regular signed-in users can only `get` their own `/admins/{theirEmail}` check (and never list or read other admins). Only verified admins may `list`, `create`, `update` (`nama` only), or `delete` other admin entries, and the primary admin `aimeefalishaa@gmail.com` cannot be deleted.
4. **Member Self-Registration & PII Isolation (`/members/{memberUid}`)**: `/members/{memberUid}` stores member PII (`email`, `nomorIdentitas` / NIM / NIK, `nomorTelepon`, `instansi`). Unauthenticated users cannot read or write `/members`. An authenticated, email-verified user may ONLY `get` or `create` their own document where `memberUid == request.auth.uid`, `incoming().uid == request.auth.uid`, `incoming().email == request.auth.token.email`, and initial `incoming().status == 'menunggu'` with server timestamps `request.time`. Regular members can NEVER `list` `/members` or `get` another user's `/members/{otherUid}` document.
5. **Tiered Update Rules on `/members/{memberUid}`**:
   - **Owner Tier (`request.auth.uid == memberUid`)**: May update ONLY `namaLengkap`, `nomorTelepon`, `instansi`, and `updatedAt`. Must keep `uid`, `email`, `nomorIdentitas`, `status`, and `createdAt` strictly identical to `existing()`. Cannot escalate or alter `status`.
   - **Admin Tier (`isAdmin()`)**: May `get` and `list` all `/members` documents, and update ONLY `status` (`menunggu` | `aktif` | `ditolak` | `dinonaktifkan`) and `updatedAt`, leaving member profile identity fields (`uid`, `email`, `namaLengkap`, `nomorIdentitas`, `nomorTelepon`, `instansi`, `createdAt`) untouched.
   - **Deletes**: Disabled (`allow delete: if false;`); membership deactivation uses `status = 'dinonaktifkan'`.

## 2. The "Dirty Dozen" (Plus Membership) Adversarial Payloads (Expected: PERMISSION_DENIED)

1. Unauthenticated `create` on `/koleksi/doc1` with valid fields.
2. Authenticated non-admin (`user@gmail.com`, `email_verified: true`) `create` on `/koleksi/doc1`.
3. Authenticated admin with `email_verified: false` attempting `create` on `/koleksi/doc1` (Email Spoofing attack).
4. Authenticated admin sending a Shadow Field (`isFeatured: true`) on `/koleksi/doc1` create or update.
5. Authenticated admin creating `/koleksi/doc1` with `createdByUid` set to another user's UID (Identity Spoofing).
6. Authenticated admin creating `/koleksi/doc1` with a client-forged past `createdAt` timestamp instead of `request.time`.
7. Authenticated admin updating `/koleksi/doc1` and attempting to mutate `createdAt` or `createdByUid`.
8. Authenticated admin creating `/koleksi/doc1` with `tautanBerkas: "javascript:alert(1)"` (XSS URL poisoning).
9. Authenticated admin creating `/koleksi/doc1` with `tahun: "2025"` (string instead of integer) or `tahun: 9999`.
10. Authenticated non-admin attempting `list` on `/admins` or `get` on `/admins/aimeefalishaa@gmail.com` (PII harvesting).
11. Authenticated non-admin attempting `create` on `/admins/hacker@gmail.com` (Privilege Escalation).
12. Authenticated user (`uid1`) attempting `create` on `/members/uid2` (impersonation) or `/members/uid1` with `status: "aktif"` (Self-Approval Privilege Escalation).
13. Authenticated non-admin (`uid1`) attempting `list` on `/members` or `get` on `/members/uid2` (NIM/NIK/phone PII harvesting).
14. Authenticated member (`uid1`) attempting `update` on `/members/uid1` to change `status` to `"aktif"`, change `nomorIdentitas`, or inject shadow field `isVip: true`.
15. Unauthenticated `get` or `create` on `/members/uid1` or path-poisoning ID `/members/..bad/id`.
