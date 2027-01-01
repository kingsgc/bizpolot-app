# REST API contract
All paths under `https://YOUR_DOMAIN/api`. JSON responses; protected endpoints require `Authorization: Bearer TOKEN` issued from auth. No Paystack secret in mobile.
- GET /health → status, product.
- GET /plans → data (plan codes, prices in integer kobo, staff_limit, store_enabled).
- GET /campaigns?platform=mobile or web → data (active slides). Relative file path at /assets/uploads/{image_path}.
- POST /auth/register → user, token; fields name, business, location, email, password.
- POST /auth/login → user, token; email, password.
- GET /auth/me → user.
- POST /auth/logout → ok; revoke current token.
- GET /data/{section} → data; sections dashboard, products, sales, customers, expenses, invoices, team, attendance, store, billing. Owner-only team/billing, owner/manager expenses/invoices/store. Cashier reads product prices/stock without costs and only own recorded sales.
- POST /action → {ok,data}; JSON action name and fields listed below.
- POST /paystack/webhook provider only, signature and verify checks.
## Action fields
| action | Fields | Role |
|---|---|---|
| product.save | id optional,name,sku,category,price,cost,stock for new,reorder_level,active for update | owner/manager |
| stock.adjust | id,delta,reason | owner/manager |
| customer.save | id optional,name,phone,email | all business roles |
| sale.record | request_key,method,customer_id (0 walk-in),items [{product_id,quantity,expected_price_kobo}] | all |
| customer.repay | request_key,customer_id,amount,note | all |
| expense.record | request_key,label,category,amount,expense_date | owner/manager |
| invoice.create | request_key,kind,customer_id,description,quantity,unit_price,due_date | owner/manager |
| invoice.status | id,status | owner/manager |
| staff.create | name,email,password,role | owner |
| staff.status | id,status | owner |
| attendance.clock | direction in/out | all |
| store.save | phone,description,active 0/1 | owner |
| store.request | id,status contacted/closed | owner/manager |
| payment.start | plan code | owner |
| payment.check | id | owner |

Prices/amount fields submitted as decimal naira strings, server converts precisely into integer kobo. expected_price_kobo is integer. Dates YYYY-MM-DD in Lagos. Request keys are random 32 lowercase hex and must be retained on response timeout; do not retry a different key until status confirmed. The response stores original sale/reference for a repeated key; do not reuse it for a new sale. Server checks tenant and role even if app UI hides a page. Lists capped for MVP (up to 500 products/customers, recent 150–250 records); production add pagination. Error {error: message}, HTTP 401 expired token, 403 permission, 404 not found, 409 conflict, 422 validation, 429 throttled, 5xx server/provider problem.
