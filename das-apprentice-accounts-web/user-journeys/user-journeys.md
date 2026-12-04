# User journeys: SkillsFundingAgency/das-apprentice-accounts-web

Generated from `main/src`: 7 pages, 1 transitions, 0 journeys. 🔒 means sign-in is required. Dotted arrows return to a hub.

## Pages

| Page | Route | Sign-in | Purpose |
| --- | --- | --- | --- |
| `/Account` | `/account` | Yes | Lets the apprentice create or update their personal details including name and date of birth. |
| `/ChangeYourSignInDetails` | `/signin-details` | Yes | Informs the apprentice how to change their sign in details via GOV.UK One Login. |
| `/NotificationSettings` | `/NotificationSettings` | Yes | Lets the apprentice change their notification preferences. |
| `/SignOut` | `/SignOut` | Yes | Signs the apprentice out and removes authentication cookies. |
| `/TermsOfUse` | `/TermsOfUse` | No | Lets the apprentice accept the terms and conditions to use the service. |
| `Profile.AcceptTermsOfUse` | `/AcceptTermsOfUse` | Yes | Redirects the apprentice to the terms of use page for acceptance. |
| `Profile.Confirm` | `/profile/{clientId}/changeemail/confirm` | Yes | Redirects the apprentice to a confirmation page for changing their email address. |

## Form fields

Field definitions only: no values a user enters are recorded.

### `/Account`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `FirstName` | text | First name | — | — | — |
| `LastName` | text | Last name | — | — | — |
| `DateOfBirth.Day` | text | Day | — | — | — |
| `DateOfBirth.Month` | text | Month | — | — | — |
| `DateOfBirth.Year` | text | Year | — | — | — |

### `/NotificationSettings`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Model[i].Status` | radios | — | — | — | — |

### `/TermsOfUse`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `TermsOfUseAccepted` | checkboxes | — | Yes | required | — |

