# User journeys: SkillsFundingAgency/das-providerapprenticeshipsservice

Generated from `master/src`: 14 pages, 5 transitions, 0 journeys. 🔒 means sign-in is required. Dotted arrows return to a hub.

## Pages

| Page | Route | Sign-in | Purpose |
| --- | --- | --- | --- |
| `Accessibility` | `accessibility` | Unknown | Provides information about the website's accessibility features. |
| `Account.ChangeSignInDetails` | `~/change-signin-details` | Yes | Lets the user change their sign-in details. |
| `AccountHome` | `~/account` | Yes | Shows the user's account home page, providing account status and relevant information. |
| `GetNotificationSettings` | `~/notification-settings` | Yes | Displays the user's notification settings, allowing them to choose whether to receive notifications. |
| `Home` | `/` | Unknown | Displays the application's home page or landing page. |
| `Home.Help` | `help` | Unknown | Provides help or support information to users. |
| `PostNotificationSettings` | `~/notification-settings` | Yes | Saves updated notification settings for the user. |
| `SignIn` | `~/signin` | Yes | Signs the user in to their account. |
| `UnsubscribeNotifications` | `~/notifications/unsubscribe` | Yes | Allows the user to unsubscribe from notifications. |
| `cookie-details` | `cookie-details` | Unknown | Shows details about cookies used by the website. |
| `cookies` | `cookies` | Unknown | Lets the user choose cookie preferences, including consent for cookies that measure website use. |
| `privacy` | `privacy` | Unknown | Displays the privacy policy for the website. |
| `signed-out` | `~/signed-out` | No | Shows the signed-out page or redirects to home after sign out. |
| `terms` | `terms` | Unknown | Displays the website's terms and conditions. |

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

