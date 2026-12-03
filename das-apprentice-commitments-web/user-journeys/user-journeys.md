# User journeys: SkillsFundingAgency/das-apprentice-commitments-web

Generated from `main/src`: 19 pages, 11 transitions, 8 journeys. 🔒 means sign-in is required. Dotted arrows return to a hub.

## Accept apprenticeship service terms and access dashboard

Guides a signed-in apprentice to accept the terms before accessing their apprenticeship dashboard.

```mermaid
flowchart LR
  p0["Apprenticeships/Index 🔒"] -->|"when the apprentice has not accepted terms of use"| p1["Apprenticeships/Terms"]
  p1["Apprenticeships/Terms"] -->|"after confirming acceptance of the terms"| p0["Apprenticeships/Index 🔒"]
```

## Complete personal details and match apprenticeship

Lets a user complete or correct their personal details to match to their apprenticeship.

```mermaid
flowchart LR
  p0["Apprenticeships/Index 🔒"] -->|"when the user's registration record lacks a first or last name, or their email does not match any registration record"| p1["CheckYourDetails 🔒"]
  p1["CheckYourDetails 🔒"] -->|"when exactly one matching registration is found with the entered details"| p2["ConfirmYourApprenticeship 🔒"]
```

## Resolve duplicate personal details by providing ULN

Helps users who have duplicate personal detail matches by requiring their ULN to confirm apprenticeship.

```mermaid
flowchart LR
  p0["Apprenticeships/Index 🔒"] -->|"when the user's registration record lacks a first or last name, or their email does not match any registration record"| p1["CheckYourDetails 🔒"]
  p1["CheckYourDetails 🔒"] -->|"when two or more matching registrations are found for the entered details"| p2["CheckUln 🔒"]
  p2["CheckUln 🔒"] -->|"when the entered ULN matches an active apprenticeship"| p3["ConfirmYourApprenticeship 🔒"]
```

## Complete apprenticeship registration and confirmation

A first-time apprentice matches their registration, reviews personal details, identifies their apprenticeship, and confirms it.

```mermaid
flowchart LR
  p0["Apprenticeships/Index 🔒"] -->|"when the user's registration record lacks a first or last name, or their email does not match any registration record"| p1["CheckYourDetails 🔒"]
  p1["CheckYourDetails 🔒"] -->|"when two or more matching registrations are found for the entered details"| p2["CheckUln 🔒"]
  p2["CheckUln 🔒"] -->|"when the entered ULN matches an active apprenticeship"| p3["ConfirmYourApprenticeship 🔒"]
```

## Match registration and confirm using personal details

A user matches exactly one record with their personal details and proceeds to apprenticeship confirmation.

```mermaid
flowchart LR
  p0["Apprenticeships/Index 🔒"] -->|"when the user's registration record lacks a first or last name, or their email does not match any registration record"| p1["CheckYourDetails 🔒"]
  p1["CheckYourDetails 🔒"] -->|"when exactly one matching registration is found with the entered details"| p2["ConfirmYourApprenticeship 🔒"]
```

## Accept terms and access apprenticeship account

An apprentice who has not previously accepted the terms must accept terms before accessing their apprenticeship account.

```mermaid
flowchart LR
  p0["Apprenticeships/Index 🔒"] -->|"when the apprentice has not accepted terms of use"| p1["Apprenticeships/Terms"]
  p1["Apprenticeships/Terms"] -->|"after confirming acceptance of the terms"| p0["Apprenticeships/Index 🔒"]
```

## Handle no account or registration found during welcome flow

Guides the user to the account not found page if no matching registration is found.

```mermaid
flowchart LR
  p0["Apprenticeships/Index 🔒"] -->|"when the user's registration record lacks a first or last name, or their email does not match any registration record"| p1["CheckYourDetails 🔒"]
  p1["CheckYourDetails 🔒"] -->|"when no registration is found with the entered details or an exception occurs"| p2["AccountNotFound 🔒"]
```

## Handle no apprenticeship found for ULN entry

Notifies the user their apprenticeship could not be found after entering their ULN.

```mermaid
flowchart LR
  p0["Apprenticeships/Index 🔒"] -->|"when the user's registration record lacks a first or last name, or their email does not match any registration record"| p1["CheckYourDetails 🔒"]
  p1["CheckYourDetails 🔒"] -->|"when two or more matching registrations are found for the entered details"| p2["CheckUln 🔒"]
  p2["CheckUln 🔒"] -->|"when the entered ULN does not match any active apprenticeship"| p3["AccountNotFound 🔒"]
```

## Pages

| Page | Route | Sign-in | Purpose |
| --- | --- | --- | --- |
| `/AccountNotFound` | `/AccountNotFound` | Yes | Informs the user that their apprenticeship account could not be found and provides guidance. |
| `/Apprenticeships/CannotConfirm` | `/apprenticeships/{apprenticeshipId}/cannotconfirm/{entity?}` | Yes | Informs the apprentice that they cannot confirm their apprenticeship, explaining which details are incorrect and what actions to take. |
| `/Apprenticeships/ConfirmYourApprenticeshipDetails` | `/apprenticeships/{apprenticeshipId}/checkyourapprenticeshipdetails` | Yes | Allows the apprentice to review and confirm their apprenticeship details before proceeding. |
| `/Apprenticeships/Index` | `/apprenticeships` | Yes | Shows an overview of the apprentice's account and determines the appropriate next step based on their status. |
| `/Apprenticeships/Terms` | `/Apprenticeships/Terms` | No | Lets you accept the terms and conditions to use the apprenticeship service. |
| `/Apprenticeships/TransactionComplete` | `/apprenticeships/{apprenticeshipId}/transactioncomplete` | Yes | Shows confirmation that you have completed confirming your apprenticeship details. |
| `/Apprenticeships/View` | `/apprenticeships/{apprenticeshipId}/{handler?}` | Yes | Displays your current apprenticeship details and personal information. |
| `/ChangeYourEmailAddress` | `/ChangeYourEmailAddress` | Yes | Redirects the user to the email address change page based on authentication service configuration. |
| `/CheckUln` | `/CheckUln` | Yes | Lets the user enter their Unique Learner Number (ULN) to help find their apprenticeship. |
| `/CheckYourDetails` | `/CheckYourDetails` | Yes | Lets the user review and confirm their personal details to help match them to their apprenticeship. |
| `/ConfirmYourApprenticeship` | `/ConfirmYourApprenticeship` | Yes | Lets the apprentice review and confirm their apprenticeship details. |
| `/ConfirmYourIdentityNew` | `/ConfirmYourIdentityNew` | Yes | Processes identity confirmation, ensuring a new user logs out any previous session before continuing. |
| `/Index` | `/Index` | Yes | Redirects the user to the apprenticeships home page. |
| `/Privacy` | `/Privacy` | Yes | Displays the site's privacy policy to the user. |
| `/SignOut` | `/SignOut` | Yes | Signs the user out of the application. |
| `Legacy.Account` | `/account` | No | Redirects the user to their personal details page. |
| `Legacy.Register` | `/termsofuse` | No | Redirects the user to the terms of use page. |
| `Profile.Confirm` | `/profile/{clientId}/changeemail/confirm` | Yes | Redirects the user to an external email confirmation endpoint with their clientId, email, and token. |
| `Registration.Register` | `/register` | Yes | Matches the apprentice to their apprenticeship after registration and redirects as appropriate. |

## Form fields

Field definitions only: no values a user enters are recorded.

### `/Apprenticeships/ConfirmYourApprenticeshipDetails`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `accept-terms` | checkboxes | — | — | must be checked to enable submitting the form; no other validation evident | I confirm that my apprenticeship details are correct |

### `/Apprenticeships/Terms`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `TermsOfUseAccepted` | checkboxes | — | Yes | required | I accept the terms and conditions and consent to the use of cookies |

### `/CheckUln`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Uln` | text | Your ULN | — | must be provided; must be a number (no additional validation rules are evident in code) | — |

### `/CheckYourDetails`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `FirstName` | text | First name | — | required | — |
| `LastName` | text | Last name | — | required | — |
| `DateOfBirth.Day` | text | Day | — | required; must be a valid day (code checks that a value is present) | — |
| `DateOfBirth.Month` | text | Month | — | required; must be a valid month (code checks that a value is present) | — |
| `DateOfBirth.Year` | text | Year | — | required; must be a valid year (code checks that a value is present) | — |

### `/ConfirmYourApprenticeship`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `accept-terms` | checkboxes | — | — | must be checked to enable form submission | I confirm that my apprenticeship details are correct |

