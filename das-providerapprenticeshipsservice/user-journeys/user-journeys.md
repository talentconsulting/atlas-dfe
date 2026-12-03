# User journeys: SkillsFundingAgency/das-providerapprenticeshipsservice

Generated from `master/src`: 14 pages, 5 transitions, 0 journeys. 🔒 means sign-in is required. Dotted arrows return to a hub.

## Pages

| Page | Route | Sign-in | Purpose |
| --- | --- | --- | --- |
| `Accessibility` | `accessibility` | Unknown | Provides information about accessibility for the website. |
| `Account.ChangeSignInDetails` | `~/change-signin-details` | Yes | Lets the user change their sign-in details. |
| `AccountHome` | `~/account` | Yes | Displays the user's account home with their details and account status. |
| `GetNotificationSettings` | `~/notification-settings` | Yes | Lets the user view and update their notification preferences. |
| `Home` | `/` | Unknown | Displays the application's home page and redirects authenticated users to their account home. |
| `Home.Help` | `help` | Unknown | Provides help and guidance for users. |
| `PostNotificationSettings` | `~/notification-settings` | Yes | Processes the user's submitted notification settings. |
| `SignIn` | `~/signin` | Yes | Allows the user to sign in to the application. |
| `UnsubscribeNotifications` | `~/notifications/unsubscribe` | Yes | Lets the user unsubscribe from notifications. |
| `cookie-details` | `cookie-details` | Unknown | Shows details about the cookies used on the site. |
| `cookies` | `cookies` | Unknown | Lets the user set their cookie preferences. |
| `privacy` | `privacy` | Unknown | Displays the site's privacy policy. |
| `signed-out` | `~/signed-out` | No | Shows the signed-out page after user signs out of the application. |
| `terms` | `terms` | Unknown | Displays the site's terms and conditions. |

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

