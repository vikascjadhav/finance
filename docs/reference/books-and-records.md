# Books and records

Books and records are the authoritative evidence of a financial institution's activity, obligations, assets, and client holdings. They support operations, accounting, risk management, regulatory reporting, audit, and client service.

## What belongs in books and records

A complete record usually identifies:

- the legal entity, account, client, and counterparty involved;
- the financial instrument, currency, quantity, and price;
- the trade date, settlement date, and contractual terms;
- the cash, security, collateral, and fee movements created by the event;
- the current status of the transaction and any exceptions; and
- the source system, timestamps, approvals, and changes made to the record.

The exact fields depend on the product. A securities loan, for example, also needs the loan rate, collateral type and value, recall status, manufactured payments, and the party responsible for each obligation.

## Book of record and system of record

A **book of record** is the authoritative ledger or data store for a defined business view, such as positions, cash, collateral, or general-ledger accounting. A firm may have more than one book of record because different functions own different facts.

A **system of record** is the application formally designated as the trusted source for a particular data set. A custody platform might be the system of record for client holdings, while a trade-capture platform is the system of record for the original trade economics.

A system should have a clear ownership boundary. If two systems both claim to be authoritative for the same field, teams need a documented rule for which record wins and how differences are resolved.

## How the records connect

| Concept | What it answers |
| --- | --- |
| Trade | What was agreed with the counterparty? |
| Position | What economic exposure or quantity does the firm currently have? |
| Holding | What assets are held in a client, custody, or house account? |
| Balance | What amount is recorded for cash, securities, or an accounting account? |
| Inventory | What securities are available for trading, lending, financing, or delivery? |
| Ledger | What debits, credits, accruals, and balances support accounting? |
| Reconciliation | Do the internal records agree with the counterparty, custodian, clearing house, bank, or another internal system? |

These concepts are related but should not be treated as interchangeable. A transaction can be booked before settlement, a position can change before cash moves, and inventory may exclude securities that are unavailable because they are pledged, lent, restricted, or already allocated.

## Typical lifecycle

1. A trade is captured with its economic terms.
2. The record is validated, enriched, and confirmed with the counterparty.
3. The position, cash, and collateral records are updated as the trade moves toward settlement.
4. Settlement instructions are sent and the actual movements are recorded.
5. Accounting entries, fees, interest, and accruals are posted to the relevant ledgers.
6. Records are reconciled against external statements and internal downstream systems.
7. Exceptions are investigated, corrected through controlled adjustments, and retained in the audit trail.

## Controls that make records reliable

Reliable books and records need:

- complete and timely capture of events;
- access controls and approval workflows for corrections;
- timestamps and an audit trail that preserves the original event and later changes;
- consistent identifiers for trades, accounts, securities, and counterparties;
- reconciliation against independent records;
- exception management with clear ownership and ageing; and
- retention and reporting practices that meet the firm's applicable legal and regulatory requirements.

## Securities-lending example

Suppose a beneficial owner lends 50,000 shares to a broker. The securities-lending record captures the security, quantity, lender, borrower, fee, collateral, start date, and recall terms. The position record shows that the shares are on loan. The collateral record shows the assets received to secure the loan. The cash and accounting records capture fees and any accrued income. Reconciliation compares the firm's records with the custodian, borrower, and collateral agent.

If the lender recalls the shares, the event updates the loan's status, creates an expected return obligation, and is monitored until the securities and any related collateral are returned.

## Practical questions to ask

- Which system is authoritative for this field?
- Who can create, amend, cancel, or approve the record?
- What external record should it reconcile to?
- What happens if the trade fails, is amended, or is cancelled?
- How are corrections recorded without losing the original event?
- Which reports use this record, and when do they need it to be final?

This guide is educational. A firm's legal, accounting, operational, and regulatory obligations depend on its jurisdiction, products, and governing agreements.
