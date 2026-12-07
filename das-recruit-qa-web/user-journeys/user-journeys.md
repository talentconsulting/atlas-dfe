# User journeys: SkillsFundingAgency/das-recruit-qa-web

Generated from `main/src`: 16 pages, 34 transitions, 4 journeys. 🔒 means sign-in is required. Dotted arrows return to a hub.

## Review and Submit Vacancy

A user reviews a vacancy, provides feedback, and submits the review through the application workflow.

```mermaid
flowchart LR
  p0["Web:Dashboard_Index 🔒"] --> p1["Web:Dashboard_Next_Vacancy 🔒"]
  p1["Web:Dashboard_Next_Vacancy 🔒"] -->|"when a vacancy review is assigned"| p2["Web:Vacancy_Review 🔒"]
```

## Withdraw a Vacancy

A user finds a vacancy and proceeds through consent and confirmation steps to withdraw it.

```mermaid
flowchart LR
  p0["Web:Dashboard_Index 🔒"] --> p1["Web:WithdrawVacancy_FindVacancy 🔒"]
  p1["Web:WithdrawVacancy_FindVacancy 🔒"] -->|"if vacancy can be closed"| p2["Web:WithdrawVacancy_Confirm 🔒"]
  p2["Web:WithdrawVacancy_Confirm 🔒"] --> p3["Web:WithdrawVacancy_Consent 🔒"]
  p3["Web:WithdrawVacancy_Consent 🔒"] -->|"after successful consent submission"| p4["Web:WithdrawVacancy_Acknowledgement 🔒"]
```

## View Dashboard and Access Key Areas

A user accesses the main dashboard and can branch out to vacancy review, reports, or vacancy withdrawal.

Complete the sections in any order, returning to the hub.

```mermaid
flowchart LR
  p0["Web:Dashboard_Index 🔒"] --> p1["Web:Dashboard_Next_Vacancy 🔒"]
  p1["Web:Dashboard_Next_Vacancy 🔒"] -.->|"when no vacancy review is assigned"| p0["Web:Dashboard_Index 🔒"]
  p0["Web:Dashboard_Index 🔒"] --> p2["Web:Vacancy_Review 🔒"]
  p2["Web:Vacancy_Review 🔒"] -.-> p0["Web:Dashboard_Index 🔒"]
  p0["Web:Dashboard_Index 🔒"] --> p3["Web:Vacancy_Review_Unassign 🔒"]
  p3["Web:Vacancy_Review_Unassign 🔒"] -.->|"after successful unassign or when no review is found"| p0["Web:Dashboard_Index 🔒"]
  p0["Web:Dashboard_Index 🔒"] --> p4["Web:Vacancy_Readonly_Review 🔒"]
  p4["Web:Vacancy_Readonly_Review 🔒"] -.-> p0["Web:Dashboard_Index 🔒"]
  p0["Web:Dashboard_Index 🔒"] --> p5["Web:ReportDashboard 🔒"]
  p0["Web:Dashboard_Index 🔒"] --> p6["Web:WithdrawVacancy_FindVacancy 🔒"]
  p6["Web:WithdrawVacancy_FindVacancy 🔒"] -.-> p0["Web:Dashboard_Index 🔒"]
```

## Review a Vacancy from Dashboard

A reviewer starts from the dashboard, navigates to a vacancy review, and optionally views the review in read-only format.

```mermaid
flowchart LR
  p0["Web:Dashboard_Index 🔒"] --> p1["Web:Vacancy_Review 🔒"]
  p1["Web:Vacancy_Review 🔒"] --> p2["Web:Vacancy_Readonly_Review 🔒"]
```

## Pages

| Page | Route | Sign-in | Purpose |
| --- | --- | --- | --- |
| `Recruit.Qa.Web:ApplicationsReportCreate` | `create` | Yes | Lets a team lead user create a new applications report. |
| `Recruit.Qa.Web:ContentPolicyReport.Report` | `contentpolicyreport/report` | No | Receives and logs content security policy (CSP) violation reports. |
| `Recruit.Qa.Web:Dashboard_Index` | — | Yes | Displays the main dashboard and lets the user search for vacancies. |
| `Recruit.Qa.Web:Dashboard_Next_Vacancy` | `next-vacancy` | Yes | Assigns and redirects the user to the next available vacancy review. |
| `Recruit.Qa.Web:DismissOutageMessage` | `dismiss-outage-message` | Yes | Dismisses the outage message for the user and sets a cookie to remember it. |
| `Recruit.Qa.Web:Home.Index` | — | No | Displays the application's home page or redirects authenticated users to the dashboard. |
| `Recruit.Qa.Web:ReportDashboard` | — | Yes | Displays a dashboard listing available reports. |
| `Recruit.Qa.Web:ReportDashboard_DownloadCsv` | — | Yes | Allows downloading a report as a CSV file. |
| `Recruit.Qa.Web:Vacancy_Readonly_Review` | `readonly` | Yes | Shows the vacancy review in a read-only format. |
| `Recruit.Qa.Web:Vacancy_Review` | — | Yes | Lets the reviewer assess, comment on, and submit their review of a vacancy. |
| `Recruit.Qa.Web:Vacancy_Review_Unassign` | `unassign` | Yes | Lets a team lead confirm unassigning a vacancy review. |
| `Recruit.Qa.Web:WithdrawVacancy_Acknowledgement` | `acknowledgement` | Yes | Shows an acknowledgement after withdrawing a vacancy. |
| `Recruit.Qa.Web:WithdrawVacancy_AlreadyClosed` | `already-closed` | Yes | Informs the user the vacancy is already closed. |
| `Recruit.Qa.Web:WithdrawVacancy_Confirm` | `confirm` | Yes | Lets the user confirm withdrawal of a vacancy. |
| `Recruit.Qa.Web:WithdrawVacancy_Consent` | `consent` | Yes | Lets the user give consent to withdraw the vacancy. |
| `Recruit.Qa.Web:WithdrawVacancy_FindVacancy` | — | Yes | Lets the user find a vacancy to withdraw by entering the reference number. |

## Form fields

Field definitions only: no values a user enters are recorded.

### `Recruit.Qa.Web:Dashboard_Index`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SearchTerm` | text | — | — | — | — |

### `Recruit.Qa.Web:Vacancy_Readonly_Review`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `EmployerLocationInformation` | textarea | — | — | — | — |

### `Recruit.Qa.Web:Vacancy_Review`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `nameof(Model.SelectedAutomatedQaResults)` | checkboxes | — | — | — | — |
| `ShortDescription` | textarea | — | — | — | — |
| `CompanyBenefitsInformation` | textarea | — | — | — | — |
| `WorkingWeekDescription` | textarea | — | — | — | — |
| `VacancyDescription` | textarea | — | — | — | — |
| `TrainingDescription` | textarea | — | — | — | — |
| `AdditionalTrainingDescription` | textarea | — | — | — | — |
| `OutcomeDescription` | textarea | — | — | — | — |
| `ThingsToConsider` | textarea | — | — | — | — |
| `ApplicationInstructions` | textarea | — | — | — | — |
| `ReviewerComment` | textarea | — | Yes | required | — |
| `EmployerLocationInformation` | textarea | — | — | — | — |

### `Recruit.Qa.Web:Vacancy_Review_Unassign`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `ConfirmUnassign` | radios | — | Yes | required | Yes, unassign now, No, don't unassign |

### `Recruit.Qa.Web:WithdrawVacancy_Consent`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Acknowledged` | checkboxes | I understand the above and wish to close this vacancy | — | — | I understand the above and wish to close this vacancy |

### `Recruit.Qa.Web:WithdrawVacancy_FindVacancy`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `VacancyReference` | text | Enter vacancy reference number | — | — | — |

