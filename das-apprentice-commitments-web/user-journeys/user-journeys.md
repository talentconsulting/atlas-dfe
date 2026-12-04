# User journeys: SkillsFundingAgency/das-apprentice-commitments-web

Generated from `main/src`: 19 pages, 11 transitions, 9 journeys. 🔒 means sign-in is required. Dotted arrows return to a hub.

## Sign In and Accept Terms of Use

A signed-in apprentice is presented with terms and conditions, accepts them, and proceeds to their account overview.

```mermaid
flowchart LR
  p0["Index 🔒"] --> p1["Apprenticeships/Index 🔒"]
  p1["Apprenticeships/Index 🔒"] -->|"when the user has not accepted terms of use"| p2["Apprenticeships/Terms"]
  p2["Apprenticeships/Terms"] -->|"after confirming acceptance of the terms and conditions"| p1["Apprenticeships/Index 🔒"]
```

## Sign In with No Matching Account

A user tries to sign in, but no matching account is found and they are informed accordingly.

```mermaid
flowchart LR
  p0["Index 🔒"] --> p1["Apprenticeships/Index 🔒"]
  p1["Apprenticeships/Index 🔒"] -->|"when the user's account cannot be found or their email address is not present"| p2["AccountNotFound 🔒"]
```

## Check and Confirm Apprenticeship After Sign In

An existing apprentice signs in, reviews personal details due to a registration error, and confirms their apprenticeship.

```mermaid
flowchart LR
  p0["Index 🔒"] --> p1["Apprenticeships/Index 🔒"]
  p1["Apprenticeships/Index 🔒"] -->|"if there is an error matching the user's registration details"| p2["CheckYourDetails 🔒"]
  p2["CheckYourDetails 🔒"] -->|"when a single registration is found and confirmation model is generated"| p3["ConfirmYourApprenticeship 🔒"]
```

## Check and Confirm Apprenticeship with ULN Matching After Sign In

An existing apprentice signs in, encounters multiple registrations, uses ULN to find the correct apprenticeship, and confirms.

```mermaid
flowchart LR
  p0["Index 🔒"] --> p1["Apprenticeships/Index 🔒"]
  p1["Apprenticeships/Index 🔒"] -->|"if there is an error matching the user's registration details"| p2["CheckYourDetails 🔒"]
  p2["CheckYourDetails 🔒"] -->|"when multiple registrations are found"| p3["CheckUln 🔒"]
  p3["CheckUln 🔒"] -->|"when the entered ULN matches an active apprenticeship"| p4["ConfirmYourApprenticeship 🔒"]
```

## Confirm Apprenticeship Details Task List

A signed-in apprentice completes all relevant steps from their account overview to confirm their apprenticeship.

Complete the sections in any order, returning to the hub.

```mermaid
flowchart LR
  p0["Index 🔒"] --> p1["Apprenticeships/Index 🔒"]
  p1["Apprenticeships/Index 🔒"] -->|"if there is an error matching the user's registration details"| p2["CheckYourDetails 🔒"]
  p1["Apprenticeships/Index 🔒"] -->|"when the user's registration details are matched and required basic fields are set"| p3["ConfirmYourApprenticeship 🔒"]
```

## View Apprenticeships and Confirm Details (Single Registration)

A user in the apprenticeships overview confirms their details and confirms their apprenticeship in a single registration scenario.

```mermaid
flowchart LR
  p0["Apprenticeships/Index 🔒"] -->|"if there is an error matching the user's registration details"| p1["CheckYourDetails 🔒"]
  p1["CheckYourDetails 🔒"] -->|"when a single registration is found and confirmation model is generated"| p2["ConfirmYourApprenticeship 🔒"]
```

## View Apprenticeships and Confirm Details (Multiple Registrations with ULN)

A user in the apprenticeships overview needs to provide their ULN to match the correct apprenticeship and then confirm it.

```mermaid
flowchart LR
  p0["Apprenticeships/Index 🔒"] -->|"if there is an error matching the user's registration details"| p1["CheckYourDetails 🔒"]
  p1["CheckYourDetails 🔒"] -->|"when multiple registrations are found"| p2["CheckUln 🔒"]
  p2["CheckUln 🔒"] -->|"when the entered ULN matches an active apprenticeship"| p3["ConfirmYourApprenticeship 🔒"]
```

## Registration Not Found after Checking Details

A user is informed their account could not be found after attempting to check their details.

```mermaid
flowchart LR
  p0["Apprenticeships/Index 🔒"] -->|"if there is an error matching the user's registration details"| p1["CheckYourDetails 🔒"]
  p1["CheckYourDetails 🔒"] -->|"when no matching registration is found or an error occurs"| p2["AccountNotFound 🔒"]
```

## Registration Not Found After Entering ULN

A user is informed their account could not be found after entering their ULN.

```mermaid
flowchart LR
  p0["Apprenticeships/Index 🔒"] -->|"if there is an error matching the user's registration details"| p1["CheckYourDetails 🔒"]
  p1["CheckYourDetails 🔒"] -->|"when multiple registrations are found"| p2["CheckUln 🔒"]
  p2["CheckUln 🔒"] -->|"when the entered ULN does not match any active apprenticeship"| p3["AccountNotFound 🔒"]
```

## Pages

| Page | Route | Sign-in | Purpose |
| --- | --- | --- | --- |
| `/AccountNotFound` | `/AccountNotFound` | Yes | Informs the user that their apprenticeship account could not be found and provides guidance. |
| `/Apprenticeships/CannotConfirm` | `/apprenticeships/{apprenticeshipId}/cannotconfirm/{entity?}` | Yes | Informs the apprentice that they cannot confirm their apprenticeship details and provides further instructions. |
| `/Apprenticeships/ConfirmYourApprenticeshipDetails` | `/apprenticeships/{apprenticeshipId}/checkyourapprenticeshipdetails` | Yes | Lets the apprentice check and confirm that their apprenticeship details are correct. |
| `/Apprenticeships/Index` | `/apprenticeships` | Yes | Serves as the account overview and determines what the apprentice should do next. |
| `/Apprenticeships/Terms` | `/Apprenticeships/Terms` | No | Allows the apprentice to accept the terms and conditions and consent to the use of cookies before using the service. |
| `/Apprenticeships/TransactionComplete` | `/apprenticeships/{apprenticeshipId}/transactioncomplete` | Yes | Shows a confirmation that the apprentice's apprenticeship details have been confirmed. |
| `/Apprenticeships/View` | `/apprenticeships/{apprenticeshipId}/{handler?}` | Yes | Displays the apprentice's apprenticeship details and useful related links. |
| `/ChangeYourEmailAddress` | `/ChangeYourEmailAddress` | Yes | Redirects the user to the service for changing their email address. |
| `/CheckUln` | `/CheckUln` | Yes | Collects the apprentice's Unique Learner Number (ULN) to help find their apprenticeship. |
| `/CheckYourDetails` | `/CheckYourDetails` | Yes | Collects or confirms the apprentice's personal details (first name, last name, date of birth) to match them to their apprenticeship. |
| `/ConfirmYourApprenticeship` | `/ConfirmYourApprenticeship` | Yes | Lets the apprentice review their apprenticeship details and confirm they are correct. |
| `/ConfirmYourIdentityNew` | `/ConfirmYourIdentityNew` | Yes | Handles authentication for a new user, ensuring any active session is logged out. |
| `/Index` | `/Index` | Yes | Landing page that redirects users to their apprenticeships overview. |
| `/Privacy` | `/Privacy` | Yes | Displays the privacy policy of the site. |
| `/SignOut` | `/SignOut` | Yes | Signs the user out and deletes relevant authentication cookies. |
| `Legacy.Account` | `/account` | No | Redirects the user to their personal details page. |
| `Legacy.Register` | `/termsofuse` | No | Redirects the user to the terms of use page. |
| `Profile.Confirm` | `/profile/{clientId}/changeemail/confirm` | Yes | Redirects the user to an authentication endpoint to confirm their email change. |
| `Registration.Register` | `/register` | Yes | Attempts to match the apprentice's account and apprenticeship using their registration code. |

## Form fields

Field definitions only: no values a user enters are recorded.

### `/Apprenticeships/ConfirmYourApprenticeshipDetails`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `accept-terms` | checkboxes | — | — | required to be checked to enable form submission | I confirm that my apprenticeship details are correct |

### `/Apprenticeships/Terms`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `TermsOfUseAccepted` | checkboxes | — | Yes | required; must be checked to proceed | I accept the terms and conditions and consent to the use of cookies |

### `/CheckUln`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Uln` | text | Your ULN | — | required | — |

### `/CheckYourDetails`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `FirstName` | text | First name | — | required | — |
| `LastName` | text | Last name | — | required | — |
| `DateOfBirth.Day` | text | Day | — | required; must be numeric; must be a valid day | — |
| `DateOfBirth.Month` | text | Month | — | required; must be numeric; must be a valid month | — |
| `DateOfBirth.Year` | text | Year | — | required; must be numeric; must be a valid year | — |

### `/ConfirmYourApprenticeship`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `accept-terms` | checkboxes | — | — | must be checked to enable submission; no explicit server-side validation | I confirm that my apprenticeship details are correct |

