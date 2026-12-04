# User journeys: SkillsFundingAgency/das-providerapprenticeshipsservice

Generated from `master/src`: 14 pages, 5 transitions, 0 journeys. 🔒 means sign-in is required. Dotted arrows return to a hub.

## Pages

| Page | Route | Sign-in | Purpose |
| --- | --- | --- | --- |
| `Accessibility` | `accessibility` | Unknown | Shows accessibility information about the site. |
| `Account.ChangeSignInDetails` | `~/change-signin-details` | Yes | Lets the user view or change their sign-in details. |
| `AccountHome` | `~/account` | Yes | Shows the home screen for the user's account, providing account status and navigation. |
| `GetNotificationSettings` | `~/notification-settings` | Yes | Displays the user's notification settings for editing. |
| `Home` | `/` | Unknown | Displays the landing or homepage for the site. |
| `Home.Help` | `help` | Unknown | Provides help or support information to the user. |
| `PostNotificationSettings` | `~/notification-settings` | Yes | Processes updates to the user's notification settings. |
| `SignIn` | `~/signin` | Yes | Signs the user in to their account. |
| `UnsubscribeNotifications` | `~/notifications/unsubscribe` | Yes | Allows the user to unsubscribe from notifications. |
| `cookie-details` | `cookie-details` | Unknown | Displays detailed information about site cookies. |
| `cookies` | `cookies` | Unknown | Allows the user to manage preferences for cookies on the site. |
| `privacy` | `privacy` | Unknown | Provides information about the site's privacy policy. |
| `signed-out` | `~/signed-out` | No | Shows a confirmation that the user has signed out. |
| `terms` | `terms` | Unknown | Displays the terms and conditions for using the site. |

## Form fields

Field definitions only: no values a user enters are recorded.

### `GetNotificationSettings`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `NotificationSettings[i].ReceiveNotifications` | radios | — | — | — | — |

### `cookies`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `cookies-AnalyticsConsent` | radios | Cookies that measure website use | — | — | Use cookies that measure my service use, Do not use cookies that measure my service use |

