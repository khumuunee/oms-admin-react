# @oms/buyer

Customer (худалдан авагч) side: browse products, cart, place orders, view own orders. Shared rules are in the root [CLAUDE.md](../../CLAUDE.md).

- Mock login: 9911-4820 / PIN 1234, 9908-1564 / PIN 4321. Port 5174. Storage keys start with `oms-buyer.`.
- **Never send customer id, order status or prices to the API.** The server derives them from the token and the catalog (`CreateOrderInput`).
- A buyer sees only their own orders (`MyOrder` has no `customer`). Query keys for user data include the user id.
- The cart (`lib/cartStore.ts`, `hooks/useCart.ts`) stores only `productId` + `quantity` per user in `localStorage`; names and prices always come from the catalog.
- No admin actions here: no status changes, stock toggles, product editing or marking an order as paid. There is no "cancelled" order status yet.
- Not built yet: payment requests (`/payments` is a placeholder), registration / PIN reset / PIN unblock requests. Match the admin's `Payment` and `CustomerRequest` types in `@oms/shared`.
- Mock states: `?mock=empty`, `?mock=load-error`, `?mock=save-error`, `?mock=auth-error`.
