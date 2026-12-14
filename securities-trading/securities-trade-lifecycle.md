# End-to-end securities trade lifecycle

**Scope.** A conceptual reference model for secondary-market trades in U.S.-listed equities. The functional handoffs apply broadly, while settlement cycles, affirmation practices, infrastructure, and legal responsibilities vary by market and agreement. UBS-specific systems and procedures are outside the scope.

For the sender, recipient, and purpose of each message, see [Who sends what in a securities trade](securities-trade-handoffs.md).

## Summary

An order becomes a trade when it fills. Each fill can trigger two workflows in parallel. **Market-side clearing** determines what clearing members owe. **Client-side post-trade** identifies who owns the trade and how any external delivery should settle. On the scheduled settlement date, participants process their applicable securities and cash obligations, update their books, and investigate exceptions.

Most U.S. equity trades have a standard **T+1** settlement cycle, meaning one business day after trade date. A single order can produce several fills, those fills can be allocated to several client accounts, and each clearing member's net position can include many unrelated trades. [SEC settlement-cycle guide](https://www.sec.gov/investment/settlement-cycle-small-entity-compliance-guide-15c6-1-15c6-2-204-2) · [DTCC Continuous Net Settlement](https://www.dtcc.com/products-and-services/clearing-settlement-services/equities-clearing/cns)

## Workflow at a glance

```mermaid
flowchart TD
    ORDER["1. Capture and validate order"] --> FILL["2. Execute and book fills"]

    FILL --> MARKET["3A. Market side<br/>Submit and clear eligible executions"]
    FILL --> CLIENT["3B. Client side<br/>Book account or agree allocations and instructions"]

    MARKET --> CNS["4A. Settle market obligations<br/>NSCC CNS deliveries at DTC"]
    CLIENT --> DELIVERY["4B. Settle applicable client delivery<br/>DTC via the relevant participants"]

    CNS --> BOOKS["5. Update books and reconcile<br/>Track each leg by its own status"]
    DELIVERY --> BOOKS
    CLIENT -.->|Internal client booking| BOOKS
    BOOKS --> SERVICE["6. Service holdings and report"]
```

The two settlement paths represent separate obligations. An institutional delivery can settle independently of the broker's net market position. Direct brokerage may involve an internal client ledger entry with no separate client delivery at DTC. [DTCC securities settlement](https://www.dtcc.com/products-and-services/clearing-settlement-services/equities-settlement/securities-settlement)

## 1. Capture and validate the order

The client enters an order through a broker, or an authorized wealth or investment manager enters it on the client's behalf. The order management system (OMS) records the account or mandate, security, side, quantity, and order terms. The responsible firm checks permissions, restrictions, buying power or margin, and sell-side availability as applicable. For a short sale, the executing broker applies the applicable locate requirements. A rejected or held order returns to the owner for correction or approval before routing. [SEC guide to Regulation SHO](https://www.sec.gov/investor/pubs/regsho.htm)

## 2. Execute and book fills

The broker routes the order, often through an execution management system (EMS), to an exchange, alternative trading system (ATS), or market maker. Execution reports feed back to the order owner and the broker's trade-capture system. Each fill records its quantity, price, time, execution ID, and related order ID. The order can remain open after a partial fill. Cancellation closes the unfilled remainder, while a valid trade bust or correction updates the affected booked fill and flows through to downstream records.

## 3. Process the two post-trade workflows

### 3A. Market side · Determine clearing-member obligations

1. An exchange or authorized broker-dealer submits the execution to the National Securities Clearing Corporation (NSCC), often through Universal Trade Capture (UTC). An executing broker that lacks direct membership uses its clearing arrangement.
2. NSCC validates the submission and applies its central counterparty (CCP) rules and trade guarantee to eligible activity. In Continuous Net Settlement (CNS), NSCC becomes the counterparty to its members through novation and nets activity to a single position per security per clearing member. NSCC manages member exposure through measures that include margin and clearing fund requirements.
3. NSCC sends CNS settlement instructions to The Depository Trust Company (DTC), the central securities depository in this workflow. CNS-ineligible trades can follow other routes, such as trade-for-trade or balance order processing, depending on eligibility. [DTCC Universal Trade Capture](https://www.dtcc.com/products-and-services/clearing-settlement-services/equities-clearing/universal-trade-capture) · [DTCC CNS](https://www.dtcc.com/products-and-services/clearing-settlement-services/equities-clearing/cns) · [DTCC financial risk controls](https://www.dtcc.com/about/protecting-the-markets/managing-risk/financial-risk-management)

### 3B. Client side · Book the account and prepare any delivery

| Operating model | Workflow | Handoff |
| --- | --- | --- |
| **Direct brokerage** | The carrying broker books the fill to the identified client account, directly or through the introducing broker's clearing arrangement. | Client trade and cash or securities ledger entries, plus any external instruction the arrangement requires. |
| **Institutional block** | The manager allocates fills to portfolios. The broker supplies confirmation details. The parties compare records, fix mismatches, and the manager or its authorized agent affirms where applicable. | Account-level trade details and any applicable settlement instructions for the custodian and settling participants. |
| **Prime brokerage give-up** | The fund reports the execution and the executing broker submits the details. The prime broker compares the records, checks eligibility, credit and margin, then accepts or rejects the give-up. | Upon acceptance, the prime broker books the client trade and the firms use the agreed settlement route. Upon rejection, they confirm who remains responsible under the agreement and resolve the outstanding trade. |

**Institutional matching and instruction.** Matching compares the security, side, quantity, price, dates, accounts, and applicable commissions or net money. Standing settlement instructions (SSIs) supply the settling agent, depository, participant or account identifiers, and other routing details. SSI enrichment can happen during matching or instruction preparation. A workflow such as DTCC's Match to Instruct can use the match to trigger authorized affirmation and send eligible instructions to DTC. [DTCC CTM](https://www.dtcc.com/products-and-services/trade-processing-solutions/ctm) · [DTCC institutional affirmation workflow](https://www.dtcc.com/insights/2024/trade-affirmations-key-questions-answered-as-t1-approaches)

**Trade-date timing.** For activity in scope of SEC Rule 15c6-2, broker-dealers use written agreements or written policies and procedures to address timely allocation, confirmation, and affirmation. The rule calls for completion as soon as technologically practicable and by the end of trade date. A missed infrastructure cutoff can require an alternative delivery route and puts T+1 settlement at risk. [SEC Rule 15c6-2 guide](https://www.sec.gov/investment/settlement-cycle-small-entity-compliance-guide-15c6-1-15c6-2-204-2) · [DTCC trade affirmation guidance](https://www.dtcc.com/insights/2024/trade-affirmations-key-questions-answered-as-t1-approaches)

#### Institutional trade handoffs

```mermaid
---
config:
  sequence:
    actorMargin: 25
    mirrorActors: false
---
sequenceDiagram
    participant Manager as Investment manager
    participant Broker as Executing broker
    participant Match as Matching service
    participant Custody as Custodian
    participant NSCC
    participant DTC
    Broker-->>Manager: Report fills
    par Market-side clearing
        Note over Broker,NSCC: Venue or authorized broker submits trade
        NSCC->>NSCC: Validate and net
        NSCC->>DTC: CNS instructions
    and Client-side post-trade
        Manager->>Match: Send allocations
        Broker->>Match: Send confirmation details
        opt Trade details differ
            Match-->>Manager: Flag mismatch
            Match-->>Broker: Flag mismatch
            Note over Manager,Match: Correct source records and re-match
        end
        Note over Manager,Custody: Manager or authorized agent affirms on match
        Match-->>Custody: Agreed trade details
        Note over Match,DTC: Service or participant sends applicable instruction to DTC
    end
```

#### Prime brokerage give-up

```mermaid
---
config:
  sequence:
    mirrorActors: false
---
sequenceDiagram
    participant Fund as Hedge fund
    participant Broker as Executing broker
    participant Prime as Prime broker
    Fund->>Broker: Place order
    Broker-->>Fund: Report execution
    par Fund notification
        Fund->>Prime: Report the trade
    and Broker submission
        Broker->>Prime: Submit give-up details via agreed channel
    end
    Prime->>Prime: Compare details and check eligibility, credit and margin
    alt Accepted
        Prime-->>Broker: Accept give-up
        Prime-->>Fund: Confirm status
        Prime->>Prime: Book client trade and arrange settlement
    else Rejected or disaffirmed
        Prime-->>Broker: Report rejection and reason
        Prime-->>Fund: Report exception
        Note over Fund,Prime: Confirm responsibility and correct or settle under the agreement
    end
```

Give-up acceptance assigns responsibility under the prime brokerage agreement. Institutional affirmation records agreement with the confirmed trade details. The original market execution may already be in clearing. For an eligible U.S. flow, DTCC's CNS Prime Broker Interface can route an affirmed prime broker transaction through UTC and CNS. Other arrangements can use bilateral settlement. [DTCC CNS Prime Broker Interface](https://www.dtcc.com/products-and-services/clearing-settlement-services/equities-clearing/cns-prime-broker-interface) · [Example prime brokerage agreement filed with the SEC](https://www.sec.gov/Archives/edgar/data/1526629/000119312513107794/d499838dex99kiv.htm)

## 4. Settle securities and cash

1. **Prepare.** The delivering party checks securities availability. The receiving party arranges funding and monitors its expected cash obligations. The parties or their agents verify settlement date, accounts, instructions, and any required authorizations.
2. **Process securities movements.** DTC moves securities by book entry between participant accounts. CNS deliveries come from NSCC instructions. Applicable institutional deliveries arrive through an authorized service or participant, often as delivery versus payment (DVP). DTC applies position, collateral, and net debit cap controls and requires receiver authorization for eligible deliveries. [DTCC securities settlement](https://www.dtcc.com/products-and-services/clearing-settlement-services/equities-settlement/securities-settlement)
3. **Complete funds settlement.** Applicable securities movements contribute to participant cash obligations. DTC and NSCC balances can be combined for eligible participants. Designated settling banks acknowledge the balances, DTC submits the file, and the Federal Reserve's National Settlement Service posts the end-of-day net debits and credits to settling bank accounts. [DTCC end-of-day funds settlement](https://www.dtcc.com/products-and-services/clearing-settlement-services/equities-settlement/end-of-day-funds-settlement)
4. **Monitor each obligation.** Track pending and completed deliveries, rejected or recycled instructions, and cash settlement status. A delivery still outstanding at the applicable deadline becomes a fail. Follow the relevant settlement route and escalate close-out obligations where applicable. [DTCC CNS](https://www.dtcc.com/products-and-services/clearing-settlement-services/equities-clearing/cns) · [SEC settlement-cycle and close-out guidance](https://www.sec.gov/investment/settlement-cycle-small-entity-compliance-guide-15c6-1-15c6-2-204-2)

## 5. Update books and reconcile

The broker, custodian, and investment manager update the records each maintains. Trade-date records can show positions and amounts receivable or payable while settlement is pending. Settlement activity updates the cash and securities subledgers, and accounting entries flow to the general ledger under the firm's accounting policy. Portfolio views can distinguish traded positions, settled holdings, and quantities available for use.

Reconcile fills to allocations, expected instructions to actual settlement, and internal cash and securities balances to external reports. Record discrepancies with an owner, status, age, and resolution. Preserve source identifiers and correction history across executions, allocations, settlement instructions, and accounting entries. See [Books and records](../reference/books-and-records.md).

## 6. Service holdings and report

The custodian or carrying broker processes corporate actions, income, withholding tax, and related cash or position adjustments. Parties may also manage securities lending, financing, and collateral under separate arrangements. The responsible teams update valuations, client statements, and required regulatory reports. If a corporate action occurs while a delivery is outstanding, the parties reconcile the entitlement and any related claim under the applicable market rules.

## Timeline and exception ownership

| When | Expected activity |
| --- | --- |
| **Trade date (T)** | Validate, execute, and book fills. Submit market trades for clearing. Complete applicable allocations, confirmations, and affirmations. Start instruction and funding preparation. |
| **Trade-date evening and overnight** | Monitor instructions and projected clearing obligations. Resolve exceptions and prepare cash, securities, and authorizations for settlement processing. |
| **Scheduled settlement date (typically T+1)** | Monitor securities movements and final funds settlement. Update records and escalate any outstanding obligations. |
| **Throughout and after settlement** | Reconcile activity and balances, resolve fails and breaks, and service holdings. |

| Exception | First owner and next action |
| --- | --- |
| **Missing fill, bust, or correction** | Broker and order owner reconcile execution reports and propagate the linked correction to downstream records. |
| **Clearing rejection** | Submitting party or clearing member resolves the rejection with NSCC and confirms the accepted record or alternate route. |
| **Allocation or confirmation mismatch** | Broker and manager correct the source fields and re-match before affirmation. |
| **Bad SSI or missed cutoff** | Broker and custodian verify routing details, check existing instruction status, and agree how to amend or submit via the applicable route. |
| **Rejected give-up** | Executing broker, prime broker, and fund confirm responsibility under the agreement and arrange correction or settlement. |
| **Securities shortage, funding issue, or settlement fail** | Settling participants or clearing members identify the cause, address funding or delivery, and track deadlines. NSCC carries and re-nets open CNS positions as applicable. Apply regulatory close-out requirements where relevant. [DTCC CNS](https://www.dtcc.com/products-and-services/clearing-settlement-services/equities-clearing/cns) · [SEC settlement-cycle guide](https://www.sec.gov/investment/settlement-cycle-small-entity-compliance-guide-15c6-1-15c6-2-204-2) |
| **Cash, position, or accounting break** | Operations or accounting traces the difference to the authoritative record, resolves it with the source owner, and re-reconciles. |

## Example · One order, three allocations

An investment manager buys 10,000 MSFT shares across two fills. It allocates 5,000 shares to Portfolio A, 3,000 to Portfolio B, and 2,000 to Portfolio C. The manager and broker match the account-level details, and the authorized party affirms. The relevant custodian and broker use the resulting records to prepare applicable client deliveries.

In parallel, assume the broker's clearing member buys those 10,000 shares and sells 8,000 MSFT shares for unrelated activity. If those are its only eligible MSFT trades for settlement and it has no open CNS positions, its net market obligation is to **receive 2,000 shares**. The three portfolios are still due **10,000 shares in total**. Operations tracks the clearing-member position and the client allocations at their respective levels. [DTCC CNS](https://www.dtcc.com/products-and-services/clearing-settlement-services/equities-clearing/cns)
