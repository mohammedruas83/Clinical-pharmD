# Clinical PharmD — Security Specification (Phase 0)

## 1. Data Invariants
1. User profiles (`/users/{uid}`) never expose PII; emails are strictly isolated in `/users/{uid}/private/{docId}` readable only by `isOwner(uid)` or `isAdmin()`.
2. A student cannot self-assign `role: "admin"` on user profile creation or update.
3. Bookmarks, progress notes, and MCQ attempts strictly belong to `{uid}` and match `request.auth.uid == uid == incoming().uid`.
4. Only verified administrators (`isAdmin()`) can create, edit, publish, unpublish, or delete curriculum collections (`/topics`, `/drugs`, `/clinicalCases`, `/mcqs`, `/assets`).
5. Students and unauthenticated visitors can only `get` or `list` curriculum documents where `resource.data.published == true`.
6. Every document ID validated on single-doc operations matches `^[a-zA-Z0-9_\-]+$` and `<= 128` chars.
7. Every timestamp written on `create` / `update` matches `request.time`.
8. Shadow fields are rejected via `keys().hasAll(...) && keys().hasOnly(...)` on `create` and `diff().affectedKeys().hasOnly(...)` on `update`.

## 2. Dirty Dozen Attack Payloads (All Must Return `PERMISSION_DENIED`)
1. **Privilege Escalation**: Student writes `{ uid: "u1", displayName: "A", role: "admin", createdAt: NOW, updatedAt: NOW }` to `/users/u1`.
2. **Email Spoofing**: Unverified Google account with `email: "mohammedmoit2002@gmail.com"`, `email_verified: false` writes to `/topics/t1`.
3. **Shadow Field Injection**: User updates `/users/u1` with `{ displayName: "A", updatedAt: NOW, isVerified: true }`.
4. **PII Cross-Read**: User `u2` calls `get` on `/users/u1/private/info`.
5. **Unpublished Leak**: Student queries `/topics` without `where('published', '==', true)`.
6. **Student Content Forgery**: Student calls `create` on `/drugs/aspirin-custom`.
7. **ID Poisoning**: User writes to `/users/u1/bookmarks/` with a 200-char ID or invalid characters (`../bad`).
8. **Cross-Tenant Bookmark Write**: User `u2` creates a bookmark under `/users/u1/bookmarks/b1`.
9. **Spoofed Timestamp**: User creates `/users/u1/mcqAttempts/a1` with a backdated client timestamp.
10. **Unbounded Note Payload**: User writes a 10,000-char string to `/users/u1/progress/htn`.
11. **Immutable Field Mutation**: User updates `/users/u1` changing `uid` or `createdAt`.
12. **Blanket List Abuse**: Anonymous user executes `list` on `/users`.
