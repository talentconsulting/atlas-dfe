# User journeys: SkillsFundingAgency/das-apim-developer-web

Generated from `main/src`: 23 pages, 15 transitions, 3 journeys. 🔒 means sign-in is required. Dotted arrows return to a hub.

## Change password after reset

Change your password using a reset link, then sign in to your third-party account.

```mermaid
flowchart LR
  p0["ThirdPartyChangePassword"] -->|"after successfully changing the password"| p1["ThirdPartyChangePasswordComplete"]
  p1["ThirdPartyChangePasswordComplete"] --> p2["ThirdPartySignIn"]
```

## Access API subscription details and documentation (for employers)

Employers view their API subscription details and explore related documentation.

```mermaid
flowchart LR
  p0["EmployerViewSubscription 🔒"] --> p1["Documentation"]
  p1["Documentation"] --> p2["JsonDocumentation"]
```

## Third-party password reset and change

Reset a forgotten third-party account password and set a new password before signing in.

```mermaid
flowchart LR
  p0["ThirdPartyForgottenPassword"] --> p1["ThirdPartyChangePassword"]
  p1["ThirdPartyChangePassword"] -->|"after successfully changing the password"| p2["ThirdPartyChangePasswordComplete"]
  p2["ThirdPartyChangePasswordComplete"] --> p3["ThirdPartySignIn"]
```

## Pages

| Page | Route | Sign-in | Purpose |
| --- | --- | --- | --- |
| `ApiList` | `subscriptions/api-list` | Yes | Redirects to the appropriate API hub or list based on user type. |
| `Dashboard` | `dashboard` | Unknown | Redirects the user to their provider dashboard. |
| `Documentation` | `{apiName}` | Unknown | Displays documentation for a selected API product. |
| `EmployerApiHub` | `accounts/{employerAccountId}/subscriptions` | Yes | Shows the employer's subscriptions and available API products. |
| `EmployerCreateKey` | `accounts/{employerAccountId}/subscriptions/{id}/create` | Yes | Creates a new API subscription key for the employer. |
| `EmployerDeleteKey` | `accounts/{employerAccountId}/subscriptions/{id}/confirm-delete` | Yes | Lets the employer confirm deletion of a subscription key. |
| `EmployerRecruitInform` | `accounts/{employerAccountId}/recruitment/api` | Yes | Informs an employer about recruitment API options and documentation. |
| `EmployerRenewKey` | `accounts/{employerAccountId}/subscriptions/{id}/confirm-renew` | Yes | Lets the employer confirm renewal of an API key. |
| `EmployerSignOut` | `sign-out` | Unknown | Signs the employer user out of their account. |
| `EmployerViewSubscription` | `accounts/{employerAccountId}/subscriptions/{id}` | Yes | Shows details of a specific employer API subscription. |
| `ExternalLogout` | `third-party-accounts/logout` | Unknown | Signs the user out of the external third-party account system. |
| `JsonDocumentation` | `{apiName}/description` | Unknown | Shows the JSON-formatted documentation for the selected API product. |
| `ProviderRecruitInform` | `{ukprn}/recruitment/api` | Yes | Informs a provider about recruitment API options and documentation. |
| `ProviderSignOut` | `signout` | Unknown | Signs the provider user out of their account. |
| `ThirdPartyAwaitingConfirmEmail` | `third-party-accounts/register/awaiting-confirmation` | Unknown | Informs the user to check their email for a registration confirmation link. |
| `ThirdPartyChangePassword` | `third-party-accounts/change-password` | Unknown | Lets the user set a new password for their account. |
| `ThirdPartyChangePasswordComplete` | `third-party-accounts/change-password/complete` | Unknown | Confirms that the user's password has been changed successfully. |
| `ThirdPartyForgottenPassword` | `third-party-accounts/forgotten-password` | Unknown | Lets the user request a password reset link by entering their registered email address. |
| `ThirdPartyForgottenPasswordComplete` | `third-party-accounts/forgotten-password/complete` | Unknown | Tells the user that instructions for resetting their password have been sent, or nothing more can be done. |
| `ThirdPartyRegister` | `third-party-accounts/register` | Unknown | Lets the user register a new third-party account. |
| `ThirdPartyRegisterComplete` | `third-party-accounts/register/complete` | Unknown | Confirms successful registration after email verification. |
| `ThirdPartySignIn` | `third-party-accounts/sign-in` | Unknown | Lets the user sign in to their third-party account. |
| `ThirdPartyTermsConditions` | `third-party-accounts/terms-conditions` | Unknown | Displays the third-party account terms and conditions. |

## Form fields

Field definitions only: no values a user enters are recorded.

### `EmployerDeleteKey`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `ConfirmDelete` | radios | Are you sure you want to delete this key? | — | must be a boolean value; no explicit validations shown | Yes, delete API key, No, do not delete API key |

### `EmployerRenewKey`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `ConfirmRenew` | radios | Are you sure you want to renew this API key? | — | must be a boolean value; no explicit validations shown | Yes, No |

### `ThirdPartyChangePassword`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Password` | password | Create new password | — | — | — |
| `ConfirmPassword` | password | Confirm new password | — | — | — |

### `ThirdPartyForgottenPassword`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `EmailAddress` | email | Enter your registered email address to get a password reset link | — | — | — |

### `ThirdPartyRegister`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `FirstName` | text | First name | — | — | — |
| `LastName` | text | Last name | — | — | — |
| `EmailAddress` | email | Email address | — | — | — |
| `Password` | password | Password | — | — | — |
| `ConfirmPassword` | password | Confirm password | — | — | — |

### `ThirdPartySignIn`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `EmailAddress` | email | Email address | Yes | required | — |
| `Password` | password | Password | Yes | required | — |

