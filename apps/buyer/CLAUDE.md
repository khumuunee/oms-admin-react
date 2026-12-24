# @oms/buyer

Customer (худалдан авагч) side: place orders, view own orders, edit them while still new. Shared rules are in the root [CLAUDE.md](../../CLAUDE.md).

- Port 5174. Storage keys start with `oms-buyer.`.
- **Never send customer id, order status or prices to the API.** The server derives them from the session and the catalog (`OrderInput`).
- A buyer sees only their own orders (`MyOrder` has no `customer`). Query keys for user data include the user id.
- No catalog or cart pages: products are picked inside the order form (`OrderForm`, `useOrderDraft`), like in admin. The draft is not persisted.
- A buyer may edit an order only while `isEditable` (`lib/orders.ts`): status `new` and payment `direct`/`credit`. The server must check this too. Items already in the order keep their original price and may stay even if out of stock.
- No admin actions here: no status changes, stock toggles, product editing or marking an order as paid. There is no "cancelled" order status yet.
- Not built yet: a list of approved devices, PWA / browser restrictions / OS detection (planned last).
- `ADMIN_PHONE` in `lib/contact.ts` is still `null`; the "call admin" button appears once it is set.

## Login and device approval

- A buyer can log in only from a device (browser) an admin approved **for that customer**. Approval is per customer + device; the PIN belongs to the customer. One device may serve several customers, one at a time.
- `checkPhone` returns a `PhoneStatus` that decides the next step. Requests (`register`, `device`, `pin-reset`, `pin-unblock`) are followed on `/access-request`.
- The 6-digit code is shown to the **buyer**, who reads it to the admin by phone. It is required only when the customer had an approved device before and the request comes from an unapproved one. The server decides this. No SMS.
- `register` uses the same `CustomerForm` (`@oms/ui`) as admin.
- Approving `pin-reset` removes the old PIN, all other devices, all sessions and other open requests of that customer only. The requesting device gets a one-time right to create a PIN.
- The session lives in an HttpOnly cookie. `sessionStore` is memory only, filled by `syncSession` on load. Never store a token or put one in a URL.
- `session-expired`, `session-changed` and `device-revoked` are handled globally (`lib/sessionSync.ts`, `lib/queryClient.ts`); do not handle them in pages.

## Payments (`/payments`)

- Credit is paid per whole order. Payable: status `handed-over`, payment `credit`, and not in an open (`new`) payment request (`lib/payments.ts`).
- The balance counts every handed-over credit order, including those under review; only admin approval (`credit-closed`) reduces it.
- The buyer transfers the money first, then sends the request with `orderIds` only. A buyer cannot cancel a request; a returned one frees its orders.
- The bank account in `payments.mock.ts` is a dummy.

## Mock

- Phones and all one-shot `?mock=` actions (`reset`, `approve`, `return`, `expire-request`, `expire-session`, `revoke-device`, `new-device`) are listed in `services/mock/db.mock.ts`. The mock server is persisted in `localStorage`; use `?mock=reset` to start over.
- Mock logins: 9911-4820 / PIN 1234, 9908-1564 / PIN 4321.
- Persistent states: `?mock=empty`, `?mock=load-error`, `?mock=save-error`, `?mock=auth-error`.

## Backend requirements

Not implemented here; the frontend and mock assume them.

- **Cookies:** separate device cookie (32 random bytes, 365 days, renewed on each login) and session cookie (12 hours from login, not extended). Both `HttpOnly; Secure; SameSite=Lax`, stored hashed. Logout and session expiry never touch the device cookie. The API must share the buyer app's registrable domain. Verify cookie lifetime on a real iPhone.
- **Authorization:** every protected endpoint checks the session **and** the customer's approval of the session's device. PIN login and PIN creation also require an approved device.
- **CSRF:** check `Origin`; require the session-bound `X-CSRF-Token` on authenticated calls (a mismatch is `session-changed`); accept only JSON bodies on unauthenticated POSTs.
- **Requests:** valid 48 hours; at most one open request per phone + device (unique constraint); repeating an identical one returns it; `renew` or another type cancels the old one. Never reveal another device's request, reason or code.
- **Code:** cryptographically random, new for each request, returned only to the requesting device, never to the admin API or logs. Five wrong attempts cancel the request.
- **Approval:** only while the request is `new`, atomically, so a double approval fails. `pin-reset` runs in one transaction.
- **PIN:** five wrong attempts lock the customer for 5 minutes. PIN creation is single-use and bound to customer + device.
- **Payment requests:** one transaction checks that every order belongs to the customer, is handed over on credit and is in no other open request; the server computes and snapshots the amounts. While a request is open, the admin API must refuse changes to the items, status or payment of its orders.
- **Rate limits** by phone, device and IP: check-phone, requests, PIN, code.
- **Audit log:** admin, request, action, time, `phoneConfirmed`, whether the code was verified, failed attempts.
