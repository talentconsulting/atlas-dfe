# User journeys: SkillsFundingAgency/das-apprentice-accounts-web

Generated from `main/src`: 7 pages, 1 transitions, 0 journeys. 🔒 means sign-in is required. Dotted arrows return to a hub.

## Pages

| Page | Route | Sign-in | Purpose |
| --- | --- | --- | --- |
| `/Account` | `/account` | Yes | Allows the apprentice to create or update their personal account details. |
| `/ChangeYourSignInDetails` | `/signin-details` | Yes | Informs the user how to change their sign in details via GOV.UK One Login. |
| `/NotificationSettings` | `/NotificationSettings` | Yes | Lets the apprentice update their notification preferences for being contacted about specified topics. |
| `/SignOut` | `/SignOut` | Yes | Signs the user out of the application. |
| `/TermsOfUse` | `/TermsOfUse` | No | Lets the apprentice accept the application's terms and conditions and consent to the use of cookies before proceeding. |
| `Profile.AcceptTermsOfUse` | `/AcceptTermsOfUse` | Yes | Redirects the user to the Terms of Use page to accept the terms. |
| `Profile.Confirm` | `/profile/{clientId}/changeemail/confirm` | Yes | Confirms the user's email address after a change and redirects accordingly. |

## Form fields

Field definitions only: no values a user enters are recorded.

### `/Account`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `FirstName` | text | First name | — | may be required; further validation may depend on domain logic, but none is evident in the shown code | — |
| `LastName` | text | Last name | — | may be required; further validation may depend on domain logic, but none is evident in the shown code | — |
| `DateOfBirth.Day` | text | Day | — | may be required; must be numeric; maximum 2 characters | — |
| `DateOfBirth.Month` | text | Month | — | may be required; must be numeric; maximum 2 characters | — |
| `DateOfBirth.Year` | text | Year | — | may be required; must be numeric; maximum 4 characters | — |

### `/NotificationSettings`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Model[i].Status` | radios | — | — | — | — |

### `/TermsOfUse`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `TermsOfUseAccepted` | checkboxes | — | Yes | required | — |

