# @oms/buyer

Customer (худалдан авагч) side: place orders, view own orders, edit them while still new. Shared rules are in the root [CLAUDE.md](../../CLAUDE.md).

- Mock login: 9911-4820 / PIN 1234, 9908-1564 / PIN 4321. Port 5174. Storage keys start with `oms-buyer.`.
- **Never send customer id, order status or prices to the API.** The server derives them from the token and the catalog (`OrderInput`).
- A buyer sees only their own orders (`MyOrder` has no `customer`). Query keys for user data include the user id.
- No catalog or cart pages: products are picked inside the order form (`OrderForm`, `useOrderDraft`), like in admin. The draft is not persisted.
- A buyer may edit an order only while `isEditable` (`lib/orders.ts`): status `new` and payment `direct`/`credit`. The server must check this too. Items already in the order keep their original price and may stay even if out of stock.
- No admin actions here: no status changes, stock toggles, product editing or marking an order as paid. There is no "cancelled" order status yet.
- Not built yet: payment requests (`/payments` is a placeholder), registration / PIN reset / PIN unblock requests. Match the admin's `Payment` and `CustomerRequest` types in `@oms/shared`.
- Mock states: `?mock=empty`, `?mock=load-error`, `?mock=save-error`, `?mock=auth-error`.
