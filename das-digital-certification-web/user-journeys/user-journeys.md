# User journeys: SkillsFundingAgency/das-digital-certification-web

Generated from `main/src`: 48 pages, 79 transitions, 3 journeys. 🔒 means sign-in is required. Dotted arrows return to a hub.

## Contact support for general certificate enquiries

A user contacts support for general help not tied to a specific certificate.

```mermaid
flowchart LR
  p0["CertificatesList 🔒"] --> p1["ContactUsCreate 🔒"]
  p1["ContactUsCreate 🔒"] -->|"if reference number created"| p2["ContactUs 🔒"]
```

## Contact support for a specific certificate

A user requests help regarding a specific certificate, receives confirmation, and may return to their certificate dashboard.

```mermaid
flowchart LR
  p0["CertificateFramework 🔒"] --> p1["ContactUsForCertificateCreate 🔒"]
  p1["ContactUsForCertificateCreate 🔒"] -->|"if reference number creation succeeds"| p2["ContactUsForCertificate 🔒"]
```

## Request a printed certificate

A user selects or enters a delivery address and confirms their request for a printed certificate.

```mermaid
flowchart LR
  p0["SelectAddress 🔒"] -->|"after successfully validating and storing the selected address"| p1["CheckAndSubmit 🔒"]
  p1["CheckAndSubmit 🔒"] -->|"after submitting print request"| p2["PrintRequestConfirmation 🔒"]
```

## Pages

| Page | Route | Sign-in | Purpose |
| --- | --- | --- | --- |
| `AuthoriseController.CannotMatch` | `authorise/cannot-match` | No | Informs the user that their information cannot be matched to any results. |
| `AuthoriseController.ChangeCourse` | `authorise/change-course` | Yes | Lets the user restart the course selection step. |
| `AuthoriseController.CheckAnswers` | `authorise/check-answers` | Yes | Lets the user review and change their answers before submitting. |
| `AuthoriseController.EnterYourUln` | `authorise/enter-your-uln` | Yes | Lets the user enter their unique learner number for matching purposes. |
| `AuthoriseController.KnowYear` | `authorise/know-year` | Yes | Asks if the user knows the year they completed their apprenticeship and collects it if they do. |
| `AuthoriseController.KnowYourUln` | `authorise/know-your-uln` | Yes | Asks if the user knows their unique learner number and collects it if they do. |
| `AuthoriseController.NeedMoreInformation` | `authorise/need-more-information` | Yes | Requests additional information from the user to help match their records. |
| `AuthoriseController.NeedMoreInformationContinue` | `authorise/need-more-information` | Yes | — |
| `AuthoriseController.NotFound` | `authorise/not-found` | No | Shows the user that no matching records were found for their information. |
| `AuthoriseController.SelectCourse` | `authorise/select-course` | Yes | Lets the user select their apprenticeship course from a list. |
| `AuthoriseController.SelectProvider` | `authorise/select-provider` | Yes | Lets the user pick their training provider or indicate that none of the listed options are correct. |
| `CertificateSharingController.CertificateSharingLink` | `{certificateId}/sharing/{sharingId}` | Yes | Lets the user view and manage a certificate sharing link and optionally share it by email. |
| `CertificateSharingController.ConfirmShareByEmail` | `{certificateId}/sharing/{sharingId}/confirm-email` | Yes | Lets the user confirm sending a certificate sharing link by email. |
| `CertificateSharingController.CreateCertificateSharing` | `{certificateId}/sharing` | Yes | Lets the user create a new certificate sharing link and view existing sharing links. |
| `CertificateSharingController.DeleteSharing` | `{certificateId}/sharing/{sharingId}/delete` | Yes | Lets the user view and confirm deletion of a certificate sharing link. |
| `CertificateSharingController.EmailSent` | `{certificateId}/sharing/{sharingId}/email-sent/{sharingEmailId}` | Yes | Shows confirmation that a certificate sharing link was sent by email. |
| `CertificateSharingController.ShareByEmail` | `{certificateId}/sharing/{sharingId}/send-email` | Yes | Lets the user send a certificate sharing link by email. |
| `CertificatesController.AddAddress` | `{certificateId}/delivery-request/add-address` | Yes | Lets the user manually enter a postal address to receive their certificate. |
| `CertificatesController.CertificateFramework` | `{certificateId}/framework` | Yes | Displays details of a framework certificate. |
| `CertificatesController.CertificateStandard` | `{certificateId}/standard` | Yes | Displays details of a standard certificate. |
| `CertificatesController.CertificatesList` | `list` | Yes | Shows the list of available certificates for the user. |
| `CertificatesController.CheckAndSubmit` | `{certificateId}/delivery-request/check-and-submit` | Yes | Lets the user review and submit a certificate delivery request. |
| `CertificatesController.ContactUs` | `contact` | Yes | Lets the user get help or contact support for certificates related enquiries. |
| `CertificatesController.ContactUsCreate` | `contact/create` | Yes | Creates a support or help request for certificates not tied to a particular certificate. |
| `CertificatesController.ContactUsForCertificate` | `{certificateId}/contact` | Yes | Lets the user contact support about a particular certificate. |
| `CertificatesController.ContactUsForCertificateCreate` | `{certificateId}/contact/create` | Yes | Creates a support/help request for a particular certificate. |
| `CertificatesController.DownloadCertificateFrameworkPdf` | `{certificateId}/framework/download` | Yes | Lets the user download a PDF copy of a framework certificate. |
| `CertificatesController.DownloadCertificateStandardPdf` | `{certificateId}/standard/download` | Yes | Allows the user to download a PDF version of their standard certificate. |
| `CertificatesController.PrintRequestConfirmation` | `{certificateId}/delivery-request/confirmation` | Yes | Shows confirmation that a certificate print request has been submitted. |
| `CertificatesController.SelectAddress` | `{certificateId}/delivery-request/select-address` | Yes | Lets the user search for and select a postal address for certificate delivery. |
| `Home.AccessDenied` | `error/403` | No | Displays an access denied error. |
| `HomeController.AccessibilityStatement` | `accessibility-statement` | No | Displays the accessibility statement for the website. |
| `HomeController.Antiforgery` | `error/session-expired` | No | Shows a session expired or antiforgery error. |
| `HomeController.Check` | `check` | Yes | Lets the user check their account status or progress before continuing. |
| `HomeController.CookieDetails` | `cookie-details` | No | Shows detailed information about website cookies. |
| `HomeController.Cookies` | `cookies` | No | Lets the user set their consent for analytics cookies. |
| `HomeController.Help` | `help` | No | Displays help or support information for users. |
| `HomeController.StartPage` | `start-page` | No | Displays the start page or landing page for the website. |
| `HomeController.Verified` | `verified` | Yes | Redirects users after their identity is verified. |
| `Locations.Get` | `locations` | Yes | Provides a list of matching locations based on a search term, typically for address selection. |
| `Service.ServiceSignOut` | `service/signout` | Yes | Signs the user out and clears session and user data. |
| `ServiceController.SignedOut` | `service/signed-out` | Unknown | Shows confirmation that the user has signed out. |
| `SharedCertificatesController.CheckQualification` | `sharing/{sharingLinkCode}/check-code` | No | Checks whether the shared certificate link is valid and allows access to the certificate. |
| `SharedCertificatesController.CheckQualificationExpired` | `/certificates/expired` | No | Informs the user that the certificate sharing link has expired or is invalid. |
| `SharedCertificatesController.DownloadSharedCertificateFrameworkPdf` | `shared/{sharingLinkCode}/framework/download` | No | Allows the user to download a shared certificate (framework) as a PDF. |
| `SharedCertificatesController.DownloadSharedCertificateStandardPdf` | `shared/{sharingLinkCode}/standard/download` | No | Allows the user to download a shared certificate (standard) as a PDF. |
| `SharedCertificatesController.SharedCertificateFramework` | `shared/{sharingLinkCode}/framework` | No | Displays the shared certificate information for a framework qualification. |
| `SharedCertificatesController.SharedCertificateStandard` | `shared/{sharingLinkCode}/standard` | No | Displays the shared certificate information for a standard qualification. |

## Form fields

Field definitions only: no values a user enters are recorded.

### `AuthoriseController.EnterYourUln`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Uln` | text | What is your unique learner number? | — | required; must be 10 digits and only numbers | — |

### `AuthoriseController.KnowYear`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `KnowYear` | radios | Do you know the year you completed your apprenticeship? | — | required | Yes, No |
| `YearCompleted` | text | Year you completed your apprenticeship, for example 2017 | — | required when KnowYear is true; must be 4 digits; must not be later than the current year; must not be earlier than 2012 | — |

### `AuthoriseController.KnowYourUln`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `KnowUln` | radios | Do you know your unique learner number? | — | required | Yes, No, I'll answer more questions |
| `Uln` | text | Unique learner number | — | required when KnowUln is true; must be 10 digits and only numbers | — |

### `AuthoriseController.SelectCourse`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SelectedCourseCode` | radios | Select your course | — | required | — |

### `AuthoriseController.SelectProvider`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SelectedProviderName` | radios | Who was your training provider? | — | required unless 'None of these' is selected | — |

### `CertificateSharingController.CertificateSharingLink`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `secureWebLink` | text | — | — | — | — |
| `EmailAddress` | email | Share by email | — | — | — |

### `CertificatesController.AddAddress`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Organisation` | text | Organisation (optional) | — | optional; at most 200 characters; cannot contain HTML tags | — |
| `AddressLine1` | text | Address line 1 | — | required; at most 200 characters; cannot contain HTML tags | — |
| `AddressLine2` | text | Address line 2 (optional) | — | optional; at most 200 characters; cannot contain HTML tags | — |
| `TownOrCity` | text | Town or city | — | required; at most 200 characters; cannot contain HTML tags | — |
| `County` | text | County (optional) | — | optional; at most 200 characters; cannot contain HTML tags | — |
| `Postcode` | text | Postcode | — | required; must be a valid full UK postcode; cannot contain HTML tags | — |

### `CertificatesController.SelectAddress`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SearchTerm` | text | Select the address that you’d like us to send your certificate to | — | required; must be at least 3 characters; cannot contain HTML tags; must match a valid address | — |

### `HomeController.Cookies`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `ConsentAnalyticsCookie` | radios | Do you want to accept analytics cookies? | — | — | Yes, No |

