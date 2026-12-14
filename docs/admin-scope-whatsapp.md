# Scope update — WhatsApp-only ordering (14 Dec 2026)

Owner requested removal of the admin Pesanan module because orders are handled entirely through WhatsApp. This supersedes the order-module portions of the R09 handoff and previous demo roadmaps.

- Remove four admin order routes and their sidebar links, dashboard shortcuts, queue, metrics, and customer-order links. Remaining preview scope: 37 named admin screens (plus dashboard alias).
- Dashboard uses product-status KPIs and product attention table instead of order metrics. Counts are based on the current static demo product fixture; shared cross-module data is not implemented by this change.
- Preserve independent customer contacts module, manual product stock/status management, and inventory history. Customer history/count fixtures that implied recorded orders removed.
- Preserve public cart, order confirmation, WhatsApp CTA, ordering instructions, shipping/WhatsApp content settings. These are storefront communication, not an admin order-processing system.
- Do not build internal order capture, payment tracking, or checkout database solely for this module. Existing production database, historical sales/accounting records and old site remain unchanged; migration of legacy data is a separate approved gate.
- Preserve Admin Motion V1. CI checks removed static routes and links, retained storefront confirmation and navigation/motion regression. Original SVG package remains unchanged; revised design scope must be reconciled with R09 artwork on access.
