# User journeys: SkillsFundingAgency/das-reservations

Generated from `master/src`: 30 pages, 29 transitions, 4 journeys. 🔒 means sign-in is required. Dotted arrows return to a hub.

## Create a Reservation as an Employer

An employer creates a new funding reservation for apprenticeships, selecting legal entity and course.

```mermaid
flowchart LR
  p0["EmployerIndex 🔒"] -->|"if global funding rule requires starting a new reservation"| p1["EmployerStart 🔒"]
  p1["EmployerStart 🔒"] --> p2["EmployerSelectLegalEntity 🔒"]
  p2["EmployerSelectLegalEntity 🔒"] -->|"after selecting a signed legal entity"| p3["EmployerSelectCourse 🔒"]
```

## Create a Reservation as a Provider

A provider chooses an employer, confirms them, selects a course and start date, reviews, and completes a reservation.

```mermaid
flowchart LR
  p0["ProviderIndex 🔒"] -->|"after funding/global rule check"| p1["ProviderStart 🔒"]
  p1["ProviderStart 🔒"] --> p2["ProviderChooseEmployer 🔒"]
  p2["ProviderChooseEmployer 🔒"] --> p3["ProviderConfirmEmployer 🔒"]
  p3["ProviderConfirmEmployer 🔒"] -->|"if employer is confirmed"| p4["ProviderApprenticeshipTraining 🔒"]
```

## Start a Reservation as an Employer

An employer creates a new reservation by selecting a legal entity and a training course.

```mermaid
flowchart LR
  p0["EmployerIndex 🔒"] -->|"if global funding rule requires starting a new reservation"| p1["EmployerStart 🔒"]
  p1["EmployerStart 🔒"] --> p2["EmployerSelectLegalEntity 🔒"]
  p2["EmployerSelectLegalEntity 🔒"] -->|"after selecting a signed legal entity"| p3["EmployerSelectCourse 🔒"]
```

## Start a Reservation as a Provider

A provider initiates a new reservation for an employer, selecting the employer and confirming details.

```mermaid
flowchart LR
  p0["ProviderIndex 🔒"] -->|"after funding/global rule check"| p1["ProviderStart 🔒"]
  p1["ProviderStart 🔒"] --> p2["ProviderChooseEmployer 🔒"]
  p2["ProviderChooseEmployer 🔒"] --> p3["ProviderConfirmEmployer 🔒"]
```

## Pages

| Page | Route | Sign-in | Purpose |
| --- | --- | --- | --- |
| `EmployerChangeEmail` | `{employerAccountId}/service/email/change` | Unknown | Initiates the change email process for an employer, but immediately redirects to the index. |
| `EmployerChangePassword` | `{employerAccountId}/service/password/change` | Unknown | Initiates the password change process for an employer, but immediately redirects to the index. |
| `EmployerCourseGuidance` | `accounts/{employerAccountId}/reservations/{id}/course-guidance` | Yes | Provides employers guidance if they do not know which training course their apprentice will take. |
| `EmployerIndex` | `accounts/{employerAccountId}/reservations` | Yes | Shows the employer the main reservations index and checks global funding rules before proceeding. |
| `EmployerManage` | `accounts/{employerAccountId}/reservations/manage` | Yes | Shows the employer a list of their reservations and provides links for management. |
| `EmployerOwnerSignAgreement` | `accounts/{employerAccountId}/reservations/owner-sign-agreement` | Yes | Informs the account owner that they need to sign the employer agreement before proceeding. |
| `EmployerSaveRuleNotificationChoiceNoReservation` | `accounts/{employerAccountId}/reservations/saveRuleNotificationChoice` | Yes | Processes the employer's notification choices regarding funding rules when not starting a new reservation. |
| `EmployerSelectCourse` | `accounts/{employerAccountId}/reservations/{id}/select-course` | Yes | Allows the employer to select whether they know the apprentice's training course and pick a course. |
| `EmployerSelectCourseRuleCheck` | `accounts/{employerAccountId}/reservations/{id}/select-course-rule-check` | Yes | Checks funding rules compliance when selecting a course for the reservation. |
| `EmployerSelectLegalEntity` | `accounts/{employerAccountId}/reservations/select-legal-entity/{id?}` | Yes | Lets the employer select a legal entity to associate with their reservation. |
| `EmployerStart` | `accounts/{employerAccountId}/reservations/start` | Yes | Lets the employer start a new reservation process if no global rules prevent it. |
| `EmployerTransactorSignAgreement` | `accounts/{employerAccountId}/reservations/transactor-sign-agreement` | Yes | Informs transactor users that an owner needs to sign the employer agreement before proceeding. |
| `Home.Dashboard` | `dashboard` | Unknown | Redirects the user to the configured dashboard page. |
| `ProviderApprenticeshipTraining` | `{ukPrn}/reservations/{id}/apprenticeship-training/{fromReview?}` | Yes | Lets the provider select the apprenticeship training course and start date for a reservation. |
| `ProviderChooseEmployer` | `{ukPrn}/reservations/choose-employer` | Yes | Lets the provider select an employer to start a reservation for, optionally searching for an employer by name. |
| `ProviderCompleted` | `{ukPrn}/reservations/{id}/completed/{accountLegalEntityPublicHashedId}` | Yes | Shows confirmation that the reservation has been completed for the provider. |
| `ProviderConfirmEmployer` | `{ukPrn}/reservations/confirm-employer/{id?}` | Yes | Lets the provider confirm whether they want to reserve funds for the selected employer. |
| `ProviderCreateApprenticeshipTraining` | `{ukPrn}/reservations/{id}/apprenticeship-training` | Yes | Handles the provider's submission of selected course and start date for a reservation. |
| `ProviderDelete` | `{ukPrn}/reservations/{id}/delete` | Yes | Lets providers view and confirm deletion of a reservation. |
| `ProviderDeleteCompleted` | `{ukPrn}/reservations/{id}/delete-completed` | Yes | Shows providers a confirmation that reservation deletion is completed. |
| `ProviderEmployerAgreementNotSigned` | `{ukPrn}/reservations/employer-agreement-not-signed/{id?}` | Yes | Informs the provider that the employer's agreement is not signed and action cannot proceed. |
| `ProviderFeatureNotAvailable` | `{ukPrn}/notAvailable` | Unknown | Displays a page indicating a feature is not available for the provider. |
| `ProviderIndex` | `{ukPrn}/reservations` | Yes | Landing page for provider reservations, showing options to start or manage reservations. |
| `ProviderManage` | `{ukPrn}/reservations/manage` | Yes | Allows the provider to view and manage reservations, including filtering by employer, course, learning type, or start date. |
| `ProviderPostCompleted` | `{ukPrn}/reservations/{id}/completed/{accountLegalEntityPublicHashedId}` | Yes | Processes the provider's selection of next steps after completing a reservation. |
| `ProviderPostReview` | `{ukPrn}/reservations/{id}/review` | Yes | Processes the review and confirmation of the provider's reservation before completion. |
| `ProviderReview` | `{ukPrn}/reservations/{id}/review` | Yes | Lets the provider review the details of the reservation before final confirmation. |
| `ProviderSelect` | `{ukPrn}/reservations/{accountLegalEntityPublicHashedId}/select` | Yes | Allows the provider to select an existing reservation or create a new one for a given legal entity. |
| `ProviderStart` | `{ukPrn}/reservations/start` | Yes | Initial page for beginning the provider reservation process, possibly showing funding or permission messages. |
| `p-signed-out` | `~/p-signed-out` | No | Shows a signed out page for providers or redirects to dashboard depending on sign-out state. |

## Form fields

Field definitions only: no values a user enters are recorded.

### `EmployerSelectCourse`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `ApprenticeTrainingKnown` | radios | Do you know which training course your learner will take? | — | — | Yes, No |
| `SelectedCourseId` | select | — | — | — | — |

### `EmployerSelectLegalEntity`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `LegalEntity` | radios | — | — | — | — |

### `ProviderApprenticeshipTraining`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `StartDate` | radios | When will the training start? | — | required | — |
| `SelectedCourseId` | select | — | — | required | — |

### `ProviderChooseEmployer`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `searchTerm` | text | — | — | — | — |

### `ProviderConfirmEmployer`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Confirm` | radios | Are you sure you want to reserve funds for this employer? | — | required | Yes, use, No, choose a different employer |

### `ProviderCreateApprenticeshipTraining`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `StartDate` | radios | When will the training start? | — | required | — |
| `SelectedCourseId` | select | — | — | required | — |

### `ProviderManage`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `searchTerm` | text | Search employer name or course | — | — | — |
| `selectedEmployer` | select | Employer | — | — | — |
| `selectedCourse` | select | Training course | — | — | — |
| `FilterModel.SelectedLearningType` | select | — | — | — | — |
| `selectedStartDate` | select | Start date | — | — | — |

