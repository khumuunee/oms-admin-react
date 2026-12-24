# @oms/admin

Admin side: orders, products, shipments, payments (approve/return), customers and their requests. Shared rules are in the root [CLAUDE.md](../../CLAUDE.md).

- Mock login: 9911-2233 / PIN 1234.
- Session key: `oms.session`.
- `credit-closed` is set only by approving a payment request, never from the order form.
- Customer requests (`register`, `device`, `pin-reset`) are approved in `ApproveRequestDialog`: the admin must confirm by calling the registered phone and, when `requiresCode`, type the code the customer reads out. The API never returns the correct code; do not display it anywhere. Backend rules are in [apps/buyer/CLAUDE.md](../buyer/CLAUDE.md). Mock codes are in `services/mock/customerRequests.mock.ts`.
