# User journeys: SkillsFundingAgency/das-employer-finance

Generated from `ea315a660d2219df50447ec5210af496ddacf4f0/src`: 33 pages, 28 transitions, 7 journeys. 🔒 means sign-in is required. Dotted arrows return to a hub.

## View Financial Overview and Transactions

The user accesses the financial overview for an account and can drill down into transactions, download transaction information, or manage transfer connections.

Complete the sections in any order, returning to the hub.

```mermaid
flowchart LR
  p0["FinanceIndex 🔒"] --> p1["TransactionsView 🔒"]
  p0["FinanceIndex 🔒"] --> p2["DownloadTransactions 🔒"]
  p2["DownloadTransactions 🔒"] -.-> p0["FinanceIndex 🔒"]
  p0["FinanceIndex 🔒"] --> p3["TransferConnectionsIndex 🔒"]
  p3["TransferConnectionsIndex 🔒"] -.-> p0["FinanceIndex 🔒"]
```

## Send a Transfer Connection Invitation

The user initiates a new transfer connection invitation, enters the receiver's account ID, confirms details, and sends the invitation.

```mermaid
flowchart LR
  p0["Start 🔒"] -->|"after submitting a valid receiver account ID"| p1["Send 🔒"]
  p1["Send 🔒"] -->|"if sending is confirmed"| p2["Sent 🔒"]
  p2["Sent 🔒"] --> p3["TransferConnectionsIndex 🔒"]
```

## Respond to Outstanding Transfer Connection Invitation

The user views and responds to an outstanding transfer connection invitation by accepting or rejecting it and completing the process.

```mermaid
flowchart LR
  p0["Outstanding 🔒"] -->|"if an outstanding invitation exists"| p1["Receive 🔒"]
  p1["Receive 🔒"] -->|"if the invitation is approved"| p2["Approved 🔒"]
  p2["Approved 🔒"] --> p3["TransferConnectionsIndex 🔒"]
```

## View Transfer Connections and Return

The user reviews transfer connections from the finance summary and can return to the finance summary.

```mermaid
flowchart LR
  p0["FinanceIndex 🔒"] --> p1["TransferConnectionsIndex 🔒"]
  p1["TransferConnectionsIndex 🔒"] --> p0["FinanceIndex 🔒"]
```

## Manage Invitation Request Approval

The user reviews the details of a transfer invitation, then completes the approval process and reviews transfer connections.

```mermaid
flowchart LR
  p0["Details 🔒"] -->|"after confirming deletion"| p1["Deleted 🔒"]
  p1["Deleted 🔒"] --> p2["TransferConnectionsIndex 🔒"]
```

## Complete Receiving Transfer Invitation

The user receives a transfer invitation and approves or rejects it, then views transfer connections.

```mermaid
flowchart LR
  p0["Receive 🔒"] -->|"if the invitation is approved"| p1["Approved 🔒"]
  p1["Approved 🔒"] --> p2["TransferConnectionsIndex 🔒"]
```

## Send a New Transfer Connection Invitation

The user starts the process of sending a new transfer invitation, confirms sending, and then sees the sent confirmation.

```mermaid
flowchart LR
  p0["Start 🔒"] -->|"after submitting a valid receiver account ID"| p1["Send 🔒"]
  p1["Send 🔒"] -->|"if sending is confirmed"| p2["Sent 🔒"]
```

## Pages

| Page | Route | Sign-in | Purpose |
| --- | --- | --- | --- |
| `AccessDenied.Index` | `error/403` | Unknown | Shows an access denied error when a user tries to visit a forbidden page. |
| `DownloadEstimates` | `accounts/{HashedAccountId}/finance/downloadestimates` | Yes | Lets the user download finance estimates for their account. |
| `DownloadTransactions` | `accounts/{HashedAccountId}/finance/downloadtransactions` | Yes | Lets the user download transaction information for a specific date range and format. |
| `DownloadTransactionsReportV2` | `reports/transactions/v2` | Unknown | Lets the user view the updated transactions report. |
| `EmployerAccountTransactions.CourseFrameworkPaymentSummary` | `accounts/{HashedAccountId}/finance/course/framework/summary` | Yes | Displays a payment summary for framework-based courses for the account. |
| `EmployerAccountTransactions.CourseStandardPaymentSummary` | `accounts/{HashedAccountId}/finance/course/standard/summary` | Yes | Displays a payment summary for standard-based courses for the account. |
| `EmployerAccountTransactions.ExpiredFundsDetails` | `accounts/{HashedAccountId}/finance/expiredfunds/details` | Yes | Shows details about funds that have expired in the account. |
| `EmployerAccountTransactions.LevyDeclarationDetail` | `accounts/{HashedAccountId}/finance/levyDeclaration/details` | Yes | Displays details about levy declarations for the account. |
| `EmployerAccountTransactions.ProviderPaymentSummary` | `accounts/{HashedAccountId}/finance/provider/summary` | Yes | Shows a summary of payments to a provider for the account. |
| `EmployerAccountTransactions.TransferDetail` | `accounts/{HashedAccountId}/finance/transfer/details` | Yes | Shows details about a specific transfer transaction for the account. |
| `FinanceEstimates` | `accounts/{HashedAccountId}/finance/estimates` | Yes | Displays projected financial estimates for the account. |
| `FinanceIndex` | `accounts/{HashedAccountId}/finance` | Yes | Provides an overview of the account's financial summary and navigation to related pages. |
| `Home.CookieConsent` | `service/{HashedAccountId}/cookieConsent` | Unknown | Manages the user's cookie consent for the service. |
| `Home.Help` | `service/help` | Unknown | Links the user to help resources for the service. |
| `Home.Index` | `service` | Unknown | Redirects the user to a legacy Employer Apprenticeship Service action. |
| `Home.Privacy` | `service/{HashedAccountId}/privacy` | Unknown | Displays the privacy information for the service. |
| `Home.SignIn` | `service/signIn` | Yes | Redirects the user to the main page after signing in. |
| `Home.SignedIn` | `service` | Yes | Shows the signed-in landing page to the authenticated user. |
| `SignOut` | `service/signOut` | Unknown | Signs the user out from the application. |
| `TransactionsView` | `accounts/{HashedAccountId}/finance/{year}/{month}` | Yes | Shows transaction details for a specific month and year for the account. |
| `TransferConnectionInvitations.Approved` | `accounts/{HashedAccountId}/transfers/connections/requests/{transferConnectionInvitationId}/approved` | Yes | Tells the employer their transfer connection request has been approved and provides next steps. |
| `TransferConnectionInvitations.Deleted` | `accounts/{HashedAccountId}/transfers/connections/requests/{transferConnectionInvitationId}/deleted` | Yes | Informs the employer that the connection request has been deleted and provides next steps. |
| `TransferConnectionInvitations.Details` | `accounts/{HashedAccountId}/transfers/connections/requests/{transferConnectionInvitationId}/details` | Yes | Shows details of a transfer connection invitation and lets the employer confirm deletion or return. |
| `TransferConnectionInvitations.Index` | `accounts/{HashedAccountId}/transfers/connections/requests` | Yes | Displays the list of transfer connection invitation requests for an account. |
| `TransferConnectionInvitations.Outstanding` | `accounts/{HashedAccountId}/transfers/connections/requests/outstanding` | Yes | Redirects to either the list of connections or an outstanding pending invitation to respond. |
| `TransferConnectionInvitations.Receive` | `accounts/{HashedAccountId}/transfers/connections/requests/{transferConnectionInvitationId}/receive` | Yes | Lets the employer decide whether to connect to another employer receiving a transfer. |
| `TransferConnectionInvitations.Rejected` | `accounts/{HashedAccountId}/transfers/connections/requests/{transferConnectionInvitationId}/rejected` | Yes | Displays the rejection of a transfer connection invitation and allows further actions. |
| `TransferConnectionInvitations.Send` | `accounts/{HashedAccountId}/transfers/connections/requests/send` | Yes | Lets the employer confirm sending a new transfer connection invitation or re-enter details. |
| `TransferConnectionInvitations.Sent` | `accounts/{HashedAccountId}/transfers/connections/requests/{transferConnectionInvitationId}/sent` | Yes | Shows that the transfer connection invitation has been sent and provides next actions. |
| `TransferConnectionInvitations.Start` | `accounts/{HashedAccountId}/transfers/connections/requests/start` | Yes | Allows the employer to start a new transfer connection invitation by entering the receiver's account ID. |
| `TransferConnectionsIndex` | `accounts/{HashedAccountId}/transfers/connections` | Yes | Lets the employer view transfer connections, including transfer allowance, invitations, and transfer requests. |
| `Transfers.FinancialBreakdown` | `accounts/{HashedAccountId}/transfers/financial-breakdown` | Yes | Shows a financial breakdown for account transfers, but redirects to a 404 error. |
| `Transfers.Index` | `accounts/{HashedAccountId}/transfers` | Yes | Displays an overview of account transfers. |

## Form fields

Field definitions only: no values a user enters are recorded.

### `DownloadTransactions`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `StartDate.Month` | number | Month | — | — | — |
| `StartDate.Year` | number | Year | — | — | — |
| `EndDate.Month` | number | Month | — | — | — |
| `EndDate.Year` | number | Year | — | — | — |
| `DownloadFormat` | select | — | Yes | required | — |
| `Version` | select | — | Yes | required | Version 1, Version 2 |

### `TransferConnectionInvitations.Approved`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Choice` | radios | What next? | Yes | required | Start adding apprentices, Go to the homepage |

### `TransferConnectionInvitations.Deleted`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Choice` | radios | What next? | Yes | required | Go to transfers, Go to the homepage |

### `TransferConnectionInvitations.Details`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Choice` | radios | Do you want to delete this connection request? | Yes | required | Yes, delete this connection, No, go back to transfers |

### `TransferConnectionInvitations.Receive`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Choice` | radios | Do you wish to connect to this employer? | Yes | required | Yes, I want to approve the connection request, No, I want to reject this request |

### `TransferConnectionInvitations.Rejected`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Choice` | radios | Do you want to delete this connection request? | Yes | required | Yes, delete this connection, No, go back to transfers |

### `TransferConnectionInvitations.Send`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Choice` | radios | Do you want to connect with this receiving employer? | Yes | required | Yes, I want to send a request to connect, No, I want to re-enter the account ID |

### `TransferConnectionInvitations.Sent`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Choice` | radios | What next? | Yes | required | Go to transfers, Go to the homepage |

### `TransferConnectionInvitations.Start`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `ReceiverAccountPublicHashedId` | text | Enter the employer's apprenticeship account ID | Yes | required | — |

