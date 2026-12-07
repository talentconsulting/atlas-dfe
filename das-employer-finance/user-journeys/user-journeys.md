# User journeys: SkillsFundingAgency/das-employer-finance

Generated from `eb6536ff3000f20bbd2484d2e526d1a369c2bafa/src`: 33 pages, 28 transitions, 9 journeys. 🔒 means sign-in is required. Dotted arrows return to a hub.

## View and Manage Account Finances

The user accesses their overall finance dashboard and navigates to transactions, download options, or transfer management.

Complete the sections in any order, returning to the hub.

```mermaid
flowchart LR
  p0["FinanceIndex 🔒"] --> p1["TransactionsView 🔒"]
  p0["FinanceIndex 🔒"] --> p2["DownloadTransactions 🔒"]
  p2["DownloadTransactions 🔒"] -.-> p0["FinanceIndex 🔒"]
  p0["FinanceIndex 🔒"] --> p3["TransferConnectionsIndex 🔒"]
  p3["TransferConnectionsIndex 🔒"] -.-> p0["FinanceIndex 🔒"]
```

## Download Financial Transactions

The user accesses their finance dashboard, chooses to download transaction records, and views or downloads the latest report.

```mermaid
flowchart LR
  p0["FinanceIndex 🔒"] --> p1["DownloadTransactions 🔒"]
  p1["DownloadTransactions 🔒"] --> p2["DownloadTransactionsReportV2"]
```

## Approve an Incoming Transfer Connection

The user checks for outstanding transfer connection requests and proceeds to approve an incoming request, then returns to transfer management.

```mermaid
flowchart LR
  p0["Outstanding 🔒"] -->|"when an outstanding request exists"| p1["Receive 🔒"]
  p1["Receive 🔒"] -->|"if user approves the connection"| p2["Approved 🔒"]
  p2["Approved 🔒"] --> p3["TransferConnectionsIndex 🔒"]
```

## Reject and Delete a Transfer Connection Request

The user processes an outstanding transfer connection request, rejects it, deletes it, and returns to management.

```mermaid
flowchart LR
  p0["Outstanding 🔒"] -->|"when an outstanding request exists"| p1["Receive 🔒"]
  p1["Receive 🔒"] -->|"if user rejects the connection"| p2["Rejected 🔒"]
  p2["Rejected 🔒"] -->|"if user confirms deletion"| p3["Deleted 🔒"]
  p3["Deleted 🔒"] --> p4["TransferConnectionsIndex 🔒"]
```

## Send a New Transfer Connection Request

The user initiates, confirms, and sends a new transfer connection request, ending at transfer management.

```mermaid
flowchart LR
  p0["Start 🔒"] -->|"after successful form submission"| p1["Send 🔒"]
  p1["Send 🔒"] -->|"if user confirms sending"| p2["Sent 🔒"]
  p2["Sent 🔒"] --> p3["TransferConnectionsIndex 🔒"]
```

## Download Transaction Records

The user downloads their financial transaction records and returns to the finance dashboard.

```mermaid
flowchart LR
  p0["FinanceIndex 🔒"] --> p1["DownloadTransactions 🔒"]
  p1["DownloadTransactions 🔒"] --> p0["FinanceIndex 🔒"]
```

## Respond to a Received Transfer Connection Invitation

The user checks outstanding transfer connection invitations and receives, then responds to, an invitation.

```mermaid
flowchart LR
  p0["Outstanding 🔒"] -->|"when an outstanding request exists"| p1["Receive 🔒"]
  p1["Receive 🔒"] -->|"if user approves the connection"| p2["Approved 🔒"]
```

## Delete a Rejected Transfer Connection Invitation

After rejecting an invitation, the user deletes it and returns to transfer connections.

```mermaid
flowchart LR
  p0["Receive 🔒"] -->|"if user rejects the connection"| p1["Rejected 🔒"]
  p1["Rejected 🔒"] -->|"if user confirms deletion"| p2["Deleted 🔒"]
```

## Start and Send a Transfer Connection Invitation

The user begins a new transfer connection request and sends an invitation.

```mermaid
flowchart LR
  p0["Start 🔒"] -->|"after successful form submission"| p1["Send 🔒"]
  p1["Send 🔒"] -->|"if user confirms sending"| p2["Sent 🔒"]
```

## Pages

| Page | Route | Sign-in | Purpose |
| --- | --- | --- | --- |
| `AccessDenied.Index` | `error/403` | Unknown | Shows a 401 error page when the user is not authorized to access the requested resource. |
| `DownloadEstimates` | `accounts/{HashedAccountId}/finance/downloadestimates` | Yes | Allows the user to download finance projections in the selected format. |
| `DownloadTransactions` | `accounts/{HashedAccountId}/finance/downloadtransactions` | Yes | Lets the user select a date range and download their financial transaction records. |
| `DownloadTransactionsReportV2` | `reports/transactions/v2` | Unknown | Lets the user view or download the latest version of the transactions report. |
| `EmployerAccountTransactions.CourseFrameworkPaymentSummary` | `accounts/{HashedAccountId}/finance/course/framework/summary` | Yes | Shows a summary of payments for a specific course framework. |
| `EmployerAccountTransactions.CourseStandardPaymentSummary` | `accounts/{HashedAccountId}/finance/course/standard/summary` | Yes | Shows a summary of payments for a specific course standard. |
| `EmployerAccountTransactions.ExpiredFundsDetails` | `accounts/{HashedAccountId}/finance/expiredfunds/details` | Yes | Displays details about expired funds for the employer’s account. |
| `EmployerAccountTransactions.LevyDeclarationDetail` | `accounts/{HashedAccountId}/finance/levyDeclaration/details` | Yes | Shows detailed information about levy declaration transactions. |
| `EmployerAccountTransactions.ProviderPaymentSummary` | `accounts/{HashedAccountId}/finance/provider/summary` | Yes | Shows a summary of payments made to training providers. |
| `EmployerAccountTransactions.TransferDetail` | `accounts/{HashedAccountId}/finance/transfer/details` | Yes | Displays detailed information about transfer transactions. |
| `FinanceEstimates` | `accounts/{HashedAccountId}/finance/estimates` | Yes | Shows finance projections and estimates for the employer’s account. |
| `FinanceIndex` | `accounts/{HashedAccountId}/finance` | Yes | Shows the finance dashboard for the employer’s account. |
| `Home.CookieConsent` | `service/{HashedAccountId}/cookieConsent` | Unknown | Handles cookie consent for the employer account service. |
| `Home.Help` | `service/help` | Unknown | Redirects the user to the help centre for assistance. |
| `Home.Index` | `service` | Unknown | Redirects the user to a legacy EAS action or home page. |
| `Home.Privacy` | `service/{HashedAccountId}/privacy` | Unknown | Displays the privacy policy for the employer finance service. |
| `Home.SignIn` | `service/signIn` | Yes | Redirects the user to sign in to the service. |
| `Home.SignedIn` | `service` | Yes | Shows the signed-in landing page for authenticated users. |
| `SignOut` | `service/signOut` | Unknown | Signs the user out of the employer finance service. |
| `TransactionsView` | `accounts/{HashedAccountId}/finance/{year}/{month}` | Yes | Displays transaction details for a specific month and year. |
| `TransferConnectionInvitations.Approved` | `accounts/{HashedAccountId}/transfers/connections/requests/{transferConnectionInvitationId}/approved` | Yes | Shows that a transfer connection request has been approved and offers next steps. |
| `TransferConnectionInvitations.Deleted` | `accounts/{HashedAccountId}/transfers/connections/requests/{transferConnectionInvitationId}/deleted` | Yes | Confirms that a transfer connection request has been deleted and offers next steps. |
| `TransferConnectionInvitations.Details` | `accounts/{HashedAccountId}/transfers/connections/requests/{transferConnectionInvitationId}/details` | Yes | Lets the user view and confirm deletion of a transfer connection request. |
| `TransferConnectionInvitations.Index` | `accounts/{HashedAccountId}/transfers/connections/requests` | Yes | Lists transfer connection requests for the account. |
| `TransferConnectionInvitations.Outstanding` | `accounts/{HashedAccountId}/transfers/connections/requests/outstanding` | Yes | Checks for outstanding (pending) transfer connection requests. |
| `TransferConnectionInvitations.Receive` | `accounts/{HashedAccountId}/transfers/connections/requests/{transferConnectionInvitationId}/receive` | Yes | Lets the user decide to approve or reject a received transfer connection request. |
| `TransferConnectionInvitations.Rejected` | `accounts/{HashedAccountId}/transfers/connections/requests/{transferConnectionInvitationId}/rejected` | Yes | Shows that a transfer connection request has been rejected and offers next steps, including deletion. |
| `TransferConnectionInvitations.Send` | `accounts/{HashedAccountId}/transfers/connections/requests/send` | Yes | Lets the user confirm sending a new transfer connection request to another employer. |
| `TransferConnectionInvitations.Sent` | `accounts/{HashedAccountId}/transfers/connections/requests/{transferConnectionInvitationId}/sent` | Yes | Shows confirmation that a transfer connection request has been sent, with options for what to do next. |
| `TransferConnectionInvitations.Start` | `accounts/{HashedAccountId}/transfers/connections/requests/start` | Yes | Lets the user enter an employer's apprenticeship account ID to start a transfer connection request. |
| `TransferConnectionsIndex` | `accounts/{HashedAccountId}/transfers/connections` | Yes | Shows the employer's transfer connections, including transfer allowances, invitation authorizations, connection invitations, and transfer requests. |
| `Transfers.FinancialBreakdown` | `accounts/{HashedAccountId}/transfers/financial-breakdown` | Yes | Does not provide content and immediately redirects the user to a 404 error page. |
| `Transfers.Index` | `accounts/{HashedAccountId}/transfers` | Yes | Displays the transfers overview for a specific account. |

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

