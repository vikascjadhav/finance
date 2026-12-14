# Who sends what in a securities trade

Follow a U.S. equity buy from the client's order through execution, affirmation, clearing, settlement, and reporting. The main example follows an institutional client that trades through an investment manager and holds securities with a custodian. The direct brokerage and prime brokerage routes appear below. See the [end-to-end lifecycle guide](securities-trade-lifecycle.md) for the operating model and controls.

## The route in one minute

| Stage | Who sends what to whom |
| --- | --- |
| **Order and execution** | Client → investment manager → executing broker → trading venue. The venue returns fills to the broker, which reports them to the manager. |
| **Client-side post-trade** | The manager sends allocations and the broker sends confirmation details. The manager or authorized agent affirms the matched confirmation. The custodian receives trade details, and eligible settlement instructions reach DTC. |
| **Market-side clearing, in parallel** | Venue or authorized broker-dealer → NSCC → clearing members and DTC. NSCC determines clearing-member obligations and sends applicable CNS delivery instructions to DTC. |
| **Settlement and reporting** | DTC moves shares between participant accounts. The Federal Reserve posts end-of-day net cash to settling bank accounts. The custodian or carrying broker updates the client account and reports the outcome. |

**Example.** A client authorizes a purchase of 1,000 MSFT shares. The investment manager sends the buy order to an executing broker. It fills at $400 a share and the manager allocates all 1,000 shares to the client's custody account. The example uses **$400,000 before fees** and assumes the account-level delivery is eligible for DTC settlement. The standard settlement date for most U.S. equity trades is **T+1**, one business day after the trade date. [SEC settlement-cycle guide](https://www.sec.gov/investment/settlement-cycle-small-entity-compliance-guide-15c6-1-15c6-2-204-2)

## 1. Order and execution

| From | To | What passes and what happens next |
| --- | --- | --- |
| Client | Investment manager | Order or trading authority. In this example, the client authorizes a buy of 1,000 MSFT shares. For a direct brokerage order, the client starts with the broker. |
| Investment manager | Executing broker | Validated buy order with the security, quantity, side, and order terms. The manager's order management system (OMS) records the order and performs applicable mandate and account checks. |
| Executing broker | Trading venue | Executable order. The broker checks the order and routes it to an exchange, alternative trading system, or market maker. |
| Trading venue | Executing broker | Execution report with fill quantity, price, and identifiers. A partial fill leaves the remainder subject to the original order terms or subsequent changes. |
| Executing broker | Investment manager | Fill details and remaining order status. The manager books the execution and can allocate the filled quantity. |
| Investment manager | Client | Execution update where the service provides one. The portfolio may now show the trade as pending settlement. |

## 2. Client-side post-trade · Allocation, confirmation, and affirmation

```mermaid
---
config:
  sequence:
    actorMargin: 25
    mirrorActors: false
---
sequenceDiagram
    participant Broker as Executing broker
    participant Service as Post-trade service
    participant Manager as Investment manager
    participant DTC
    Manager->>Service: Submit allocation
    Broker->>Service: Submit confirmation details
    alt Records agree
        Service-->>Manager: Matched confirmation
        Manager->>Service: Affirm confirmation
        Service-->>Broker: Affirmed status
        Service->>DTC: Eligible delivery instruction
    else Records differ
        Service-->>Broker: Mismatch
        Service-->>Manager: Mismatch
        Note over Broker,Manager: Correct source records and re-match
    end
```

The diagram shows a manager that affirms its own trade and a service that submits the delivery. An authorized custodian can affirm on the manager's behalf, and a configured workflow can automate affirmation.

| From | To | What passes and what happens next |
| --- | --- | --- |
| Investment manager | Executing broker via a matching service such as CTM | **Allocation.** The manager identifies the client or portfolio account for the fill. Here, all 1,000 shares go to one custody account. |
| Executing broker | Investment manager or authorized agent, via the applicable service | **Confirmation.** The broker supplies the executed trade details for the allocation, including security, quantity, price, settlement date, and applicable fees or net amount. In DTCC workflows, TradeSuite ID supports confirmation and affirmation. |
| Matching service | Investment manager and executing broker | **Match result or exception.** The service compares the parties' records. If they differ, the responsible party corrects its source record and resubmits it for matching. |
| Investment manager or authorized custodian | Affirmation service, with status available to the broker | **Affirmation.** The authorized party records its agreement with the broker's confirmation. An authorized workflow can perform this automatically. For example, DTCC's Match to Instruct can generate the affirmation when the configured CTM match succeeds. |
| Matching or affirmation service, or investment manager | Custodian and relevant settlement operations teams | Matched or affirmed trade details, as applicable. Standing settlement instructions (SSIs) supply the depository, participant and account identifiers needed to route settlement. SSI enrichment can take place during matching or instruction preparation. |
| Institutional processing service or submitting DTC participant | The Depository Trust Company (DTC) | **Client-side settlement instruction.** An eligible workflow can send it automatically. A participant can submit a delivery order where the agreed route calls for one. |

The broker **confirms** what it executed. The manager or authorized agent **affirms** that the broker's confirmed details agree with its records. **Settlement status** comes later and records what was delivered or remains outstanding. For in-scope activity, SEC Rule 15c6-2 addresses completing allocation, confirmation, and affirmation as soon as technologically practicable and by the end of trade date. Service cutoffs govern the processing route available to a particular instruction. [SEC Rule 15c6-2 guide](https://www.sec.gov/investment/settlement-cycle-small-entity-compliance-guide-15c6-1-15c6-2-204-2) · [DTCC CTM](https://www.dtcc.com/products-and-services/trade-processing-solutions/ctm) · [DTCC TradeSuite ID](https://www.dtcc.com/products-and-services/trade-processing-solutions/tradesuite-id) · [DTCC affirmation guidance](https://www.dtcc.com/insights/2024/trade-affirmations-key-questions-answered-as-t1-approaches)

## 3. Market-side clearing · Runs in parallel with client-side post-trade

| From | To | What passes and what happens next |
| --- | --- | --- |
| Exchange or authorized broker-dealer | National Securities Clearing Corporation (NSCC) | Matched market execution, typically through Universal Trade Capture (UTC). An executing broker can access clearing through its clearing member. |
| NSCC | Clearing members | Validated trade records and clearing reports. For eligible Continuous Net Settlement (CNS) activity, NSCC becomes the central counterparty and nets each member's transactions into one position per security. Clearing members manage the resulting obligations and applicable margin. |
| Clearing member | Executing broker, if a separate firm | Clearing status and obligations relevant to their arrangement. A rejected or missing record goes back to the responsible submitter or clearing member for investigation. |
| NSCC | DTC | CNS delivery instructions for net market-side positions. CNS-ineligible trades can follow another eligible clearing or settlement route. |

For example, if the clearing member also sold 700 MSFT shares for other activity and has no other eligible MSFT activity or outstanding positions, its CNS position is to **receive 300 shares**. The client's custody account is still due **1,000 shares**. The market instruction and client delivery represent separate obligations. [DTCC Universal Trade Capture](https://www.dtcc.com/products-and-services/clearing-settlement-services/equities-clearing/universal-trade-capture) · [DTCC CNS](https://www.dtcc.com/products-and-services/clearing-settlement-services/equities-clearing/cns)

## 4. Settlement · Where the shares and cash go

| From | To | What passes and what happens next |
| --- | --- | --- |
| Broker's delivering DTC participant | Custodian's receiving DTC participant, through DTC | In the example, **1,000 MSFT shares** move by book entry when the institutional delivery settles. DTC applies position and risk controls and any required authorization. |
| Delivering clearing member's DTC account | NSCC's CNS account at DTC | Members with net delivery obligations deliver shares to the CNS account. |
| NSCC's CNS account at DTC | Receiving clearing member's DTC account | NSCC allocates available shares to members with net receive obligations. In the example, the clearing member is due **300 shares** on the market side. |
| DTC | Delivering and receiving participants' settlement balances | For a delivery versus payment (DVP), DTC credits the delivering participant's settlement balance and debits the receiving participant's balance. The example client delivery is **$400,000 before fees**. The entries contribute to each participant's end-of-day net cash position. |
| DTC | Designated settling banks | End-of-day net settlement balances. A bank acknowledges the balances for participants it represents. Eligible DTC and NSCC balances can be combined. |
| DTC | Federal Reserve's National Settlement Service | End-of-day net funds file. The Federal Reserve posts the resulting net debits and credits to settling bank accounts. |
| DTC and NSCC | Relevant participants and clearing members | Settlement and exception reports for their respective activity. If shares are unavailable or an instruction is blocked, the responsible firms track the pending delivery and resolve the shortage, funding issue, or authorization problem. Open CNS positions can carry forward and re-net. |

[DTCC securities settlement](https://www.dtcc.com/products-and-services/clearing-settlement-services/equities-settlement/securities-settlement) · [DTCC end-of-day funds settlement](https://www.dtcc.com/products-and-services/clearing-settlement-services/equities-settlement/end-of-day-funds-settlement) · [DTCC CNS](https://www.dtcc.com/products-and-services/clearing-settlement-services/equities-clearing/cns)

## 5. Custody, reconciliation, and client reporting

| From | To | What passes and what happens next |
| --- | --- | --- |
| Custodian or carrying broker | Its client securities and cash ledgers and accounting systems | Settled shares, related cash entries, fees, and status. Operations compares internal records with participant and cash reports and investigates discrepancies. |
| Custodian | Investment manager | Settlement status, cash activity, and holdings for the custody account. The manager compares them with its order, allocation, and portfolio records. |
| Manager, custodian, or carrying broker | Client | Portfolio update or statement, according to the service arrangement. The account shows the settled shares and cash activity once reflected in the relevant books. |
| Depository, issuer agent, or other event source | Custodian or carrying broker, then eligible clients or their managers | Corporate action notices and associated cash or securities entitlements. The firm posts distributions or position adjustments and reports them as applicable. |

See [Books and records](../reference/books-and-records.md) for how records and reconciliation fit together.

## How the route changes by account type

| Account type | Who hands off to whom |
| --- | --- |
| **Direct brokerage** | **Client → broker → venue.** If the first broker introduces the account, it may use another broker for execution or carrying services. **Venue → executing broker → order owner** returns the fill. The **carrying broker → client** books and reports the trade. Applicable broker-to-customer confirmation requirements still apply. A trade booked directly to the client account generally skips the institutional block allocation and separate affirmation workflow. A separate external client delivery depends on the arrangement. |
| **Institutional with external custody** | **Client or mandate → manager → executing broker → venue.** **Manager and broker → matching workflow**, then **manager or authorized agent → affirmation service**. **Service or participant → DTC** sends the eligible delivery instruction. **Custodian → manager or client** reports holdings and settlement. |
| **Prime brokerage give-up** | **Hedge fund → executing broker → venue.** After execution, the fund and executing broker report the trade to the prime broker through the agreed channel. The prime broker communicates acceptance or rejection to the executing broker and fund. An accepted give-up moves through the agreed clearing or bilateral settlement route. For eligible CNS Prime Broker Interface activity, **DTCC Institutional Trade Processing → NSCC UTC/CNS** routes the affirmed transaction. On rejection, the parties establish who must settle under their agreement. |

[SEC customer-confirmation and settlement-cycle guidance](https://www.sec.gov/investment/settlement-cycle-small-entity-compliance-guide-15c6-1-15c6-2-204-2) · [DTCC CNS Prime Broker Interface](https://www.dtcc.com/products-and-services/clearing-settlement-services/equities-clearing/cns-prime-broker-interface) · [Example prime brokerage agreement filed with the SEC](https://www.sec.gov/Archives/edgar/data/1526629/000119312513107794/d499838dex99kiv.htm)
