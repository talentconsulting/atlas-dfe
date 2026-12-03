# User journeys: SkillsFundingAgency/das-reservations

Generated from `master/src`: 30 pages, 29 transitions, 2 journeys. 🔒 means sign-in is required. Dotted arrows return to a hub.

## Create an Employer Reservation

Employers start the reservation process, select a legal entity, and indicate the learner's course.

```mermaid
flowchart LR
  p0["EmployerIndex 🔒"] --> p1["EmployerStart 🔒"]
  p1["EmployerStart 🔒"] --> p2["EmployerSelectLegalEntity 🔒"]
  p2["EmployerSelectLegalEntity 🔒"] --> p3["EmployerSelectCourse 🔒"]
```

## Provider Creates a Reservation for an Employer

The provider begins a new reservation for an employer, selects the employer, confirms details, and enters apprenticeship training information.

```mermaid
flowchart LR
  p0["ProviderIndex 🔒"] -->|"after global rule check, if navigation continues"| p1["ProviderStart 🔒"]
  p1["ProviderStart 🔒"] --> p2["ProviderChooseEmployer 🔒"]
  p2["ProviderChooseEmployer 🔒"] --> p3["ProviderConfirmEmployer 🔒"]
  p3["ProviderConfirmEmployer 🔒"] -->|"if employer is confirmed"| p4["ProviderApprenticeshipTraining 🔒"]
```

## Pages

| Page | Route | Sign-in | Purpose |
| --- | --- | --- | --- |
| `EmployerChangeEmail` | `{employerAccountId}/service/email/change` | Unknown | Redirects employer users to the email change process. |
| `EmployerChangePassword` | `{employerAccountId}/service/password/change` | Unknown | Redirects employer users to the password change process. |
| `EmployerCourseGuidance` | `accounts/{employerAccountId}/reservations/{id}/course-guidance` | Yes | Provides guidance to employers about selecting a course for their apprentice. |
| `EmployerIndex` | `accounts/{employerAccountId}/reservations` | Yes | Displays the main reservations dashboard for an employer. |
| `EmployerManage` | `accounts/{employerAccountId}/reservations/manage` | Yes | Lets the employer view and manage their reservations. |
| `EmployerOwnerSignAgreement` | `accounts/{employerAccountId}/reservations/owner-sign-agreement` | Yes | Prompts employer account owners to sign the required agreement. |
| `EmployerSaveRuleNotificationChoiceNoReservation` | `accounts/{employerAccountId}/reservations/saveRuleNotificationChoice` | Yes | Saves an employer's choice regarding a notification about funding rules, when there is no reservation ID. |
| `EmployerSelectCourse` | `accounts/{employerAccountId}/reservations/{id}/select-course` | Yes | Lets the employer specify whether they know the learner's training course and select it, if known. |
| `EmployerSelectCourseRuleCheck` | `accounts/{employerAccountId}/reservations/{id}/select-course-rule-check` | Yes | Checks global funding rules for the employer before selecting a course for a reservation. |
| `EmployerSelectLegalEntity` | `accounts/{employerAccountId}/reservations/select-legal-entity/{id?}` | Yes | Lets the employer choose the legal entity to use for the reservation. |
| `EmployerStart` | `accounts/{employerAccountId}/reservations/start` | Yes | Introduces the employer reservation process and displays any applicable funding rules. |
| `EmployerTransactorSignAgreement` | `accounts/{employerAccountId}/reservations/transactor-sign-agreement` | Yes | Prompts employer transactors to sign the required agreement. |
| `Home.Dashboard` | `dashboard` | Unknown | Redirects to the overall dashboard for the service. |
| `ProviderApprenticeshipTraining` | `{ukPrn}/reservations/{id}/apprenticeship-training/{fromReview?}` | Yes | Lets the provider specify the training course and intended start date for the apprenticeship reservation. |
| `ProviderChooseEmployer` | `{ukPrn}/reservations/choose-employer` | Yes | Enables the provider to search for and select an employer to make a reservation for. |
| `ProviderCompleted` | `{ukPrn}/reservations/{id}/completed/{accountLegalEntityPublicHashedId}` | Yes | Shows confirmation that the provider has completed a reservation. |
| `ProviderConfirmEmployer` | `{ukPrn}/reservations/confirm-employer/{id?}` | Yes | Asks the provider to confirm they want to reserve funds for the selected employer. |
| `ProviderCreateApprenticeshipTraining` | `{ukPrn}/reservations/{id}/apprenticeship-training` | Yes | Processes the provider's creation of apprenticeship course and start date for a reservation. |
| `ProviderDelete` | `{ukPrn}/reservations/{id}/delete` | Yes | Allows a provider to delete a reservation. |
| `ProviderDeleteCompleted` | `{ukPrn}/reservations/{id}/delete-completed` | Yes | Confirms the completion of a reservation deletion by a provider. |
| `ProviderEmployerAgreementNotSigned` | `{ukPrn}/reservations/employer-agreement-not-signed/{id?}` | Yes | Informs the provider that the employer's agreement has not been signed. |
| `ProviderFeatureNotAvailable` | `{ukPrn}/notAvailable` | Unknown | Informs provider users that a requested feature is not available. |
| `ProviderIndex` | `{ukPrn}/reservations` | Yes | The provider's main reservations page, showing an overview or dashboard. |
| `ProviderManage` | `{ukPrn}/reservations/manage` | Yes | Lets the provider manage all apprentice funding reservations, with filters by employer, course, and start date. |
| `ProviderPostCompleted` | `{ukPrn}/reservations/{id}/completed/{accountLegalEntityPublicHashedId}` | Yes | Handles post-actions after completing a reservation (such as what to do next). |
| `ProviderPostReview` | `{ukPrn}/reservations/{id}/review` | Yes | Handles the submission of the provider's review/confirmation of a reservation before completion. |
| `ProviderReview` | `{ukPrn}/reservations/{id}/review` | Yes | Shows the provider a summary to review the reservation details before final confirmation. |
| `ProviderSelect` | `{ukPrn}/reservations/{accountLegalEntityPublicHashedId}/select` | Yes | Allows the provider to select an existing or new reservation for a specific legal entity within an employer. |
| `ProviderStart` | `{ukPrn}/reservations/start` | Yes | The initial step for the provider to start the process of making a new reservation. |
| `p-signed-out` | `~/p-signed-out` | No | Indicates to the provider that they have been signed out. |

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
| `StartDate` | radios | When will the training start? | — | — | — |
| `SelectedCourseId` | select | — | — | — | — |

### `ProviderChooseEmployer`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `searchTerm` | text | — | — | — | — |

### `ProviderConfirmEmployer`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Confirm` | radios | Are you sure you want to reserve funds for this employer? | — | — | Yes, use, No, choose a different employer |

### `ProviderCreateApprenticeshipTraining`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `StartDate` | radios | When will the training start? | — | — | — |
| `SelectedCourseId` | select | — | — | — | — |

### `ProviderManage`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `searchTerm` | text | Search employer name or course | — | — | — |
| `selectedEmployer` | select | Employer | — | — | — |
| `selectedCourse` | select | Training course | — | — | — |
| `FilterModel.SelectedLearningType` | select | — | — | — | — |
| `selectedStartDate` | select | Start date | — | — | — |

