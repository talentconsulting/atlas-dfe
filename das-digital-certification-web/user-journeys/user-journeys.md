# User journeys: SkillsFundingAgency/das-digital-certification-web

Generated from `main/src`: 48 pages, 79 transitions, 7 journeys. 🔒 means sign-in is required. Dotted arrows return to a hub.

## Contact general support

The user submits a general support request (not tied to a certificate).

```mermaid
flowchart LR
  p0["CertificatesList 🔒"] --> p1["ContactUsCreate 🔒"]
  p1["ContactUsCreate 🔒"] -->|"after creating a contact reference"| p2["ContactUs 🔒"]
```

## Access and view a standard certificate

The user enters the service, sees their certificate list, and views the details of a standard certificate.

```mermaid
flowchart LR
  p0["StartPage"] --> p1["CertificatesList 🔒"]
  p1["CertificatesList 🔒"] -->|"when there is one standard and no frameworks"| p2["CertificateStandard 🔒"]
```

## Access and view a framework certificate

The user enters the service, sees their certificate list, and views the details for a framework certificate.

```mermaid
flowchart LR
  p0["StartPage"] --> p1["CertificatesList 🔒"]
  p1["CertificatesList 🔒"] -->|"when there is one framework and no standards"| p2["CertificateFramework 🔒"]
```

## Request delivery of a certificate

The user selects a delivery address and requests a print delivery for their certificate.

```mermaid
flowchart LR
  p0["SelectAddress 🔒"] -->|"after successfully selecting an address"| p1["CheckAndSubmit 🔒"]
  p1["CheckAndSubmit 🔒"] -->|"after submitting a print request"| p2["PrintRequestConfirmation 🔒"]
```

## Contact support about a certificate

The user initiates a support request for a specific certificate and completes the contact process.

```mermaid
flowchart LR
  p0["CertificateFramework 🔒"] --> p1["ContactUsForCertificateCreate 🔒"]
  p1["ContactUsForCertificateCreate 🔒"] -->|"after successfully creating a reference"| p2["ContactUsForCertificate 🔒"]
```

## Contact support (general)

The user starts a general support request about certificates and completes the contact process.

```mermaid
flowchart LR
  p0["CertificatesList 🔒"] --> p1["ContactUsCreate 🔒"]
  p1["ContactUsCreate 🔒"] -->|"after creating a contact reference"| p2["ContactUs 🔒"]
```

## Download a shared framework certificate PDF

A recipient downloads the PDF version of a shared framework certificate after viewing it.

```mermaid
flowchart LR
  p0["CheckQualification"] -->|"when the certificate type is 'Framework'"| p1["SharedCertificateFramework"]
  p1["SharedCertificateFramework"] --> p2["DownloadSharedCertificateFrameworkPdf"]
```

## Pages

| Page | Route | Sign-in | Purpose |
| --- | --- | --- | --- |
| `AuthoriseController.CannotMatch` | `authorise/cannot-match` | No | Informs the user that their information could not be matched to any results. |
| `AuthoriseController.ChangeCourse` | `authorise/change-course` | Yes | Lets the user change the selected course. |
| `AuthoriseController.CheckAnswers` | `authorise/check-answers` | Yes | Shows the user a summary of their answers to review and confirm. |
| `AuthoriseController.EnterYourUln` | `authorise/enter-your-uln` | Yes | Lets the user enter their unique learner number (ULN). |
| `AuthoriseController.KnowYear` | `authorise/know-year` | Yes | Asks the user if they know the year they completed their apprenticeship and allows entry of the year. |
| `AuthoriseController.KnowYourUln` | `authorise/know-your-uln` | Yes | Asks the user if they know their unique learner number and allows entry if yes. |
| `AuthoriseController.NeedMoreInformation` | `authorise/need-more-information` | Yes | Informs the user that more information is required to continue. |
| `AuthoriseController.NeedMoreInformationContinue` | `authorise/need-more-information` | Yes | — |
| `AuthoriseController.NotFound` | `authorise/not-found` | No | Informs the user that their information was not found. |
| `AuthoriseController.SelectCourse` | `authorise/select-course` | Yes | Lets the user select their course from a list. |
| `AuthoriseController.SelectProvider` | `authorise/select-provider` | Yes | Lets the user select their training provider from a list. |
| `CertificateSharingController.CertificateSharingLink` | `{certificateId}/sharing/{sharingId}` | Yes | Lets the user view and configure sharing options for a certificate. |
| `CertificateSharingController.ConfirmShareByEmail` | `{certificateId}/sharing/{sharingId}/confirm-email` | Yes | Allows the user to confirm sending the certificate sharing link by email. |
| `CertificateSharingController.CreateCertificateSharing` | `{certificateId}/sharing` | Yes | Shows all sharing links for a certificate, and allows the creation of a new sharing link. |
| `CertificateSharingController.DeleteSharing` | `{certificateId}/sharing/{sharingId}/delete` | Yes | Lets the user delete a certificate sharing link. |
| `CertificateSharingController.EmailSent` | `{certificateId}/sharing/{sharingId}/email-sent/{sharingEmailId}` | Yes | Shows confirmation that a sharing email has been sent. |
| `CertificateSharingController.ShareByEmail` | `{certificateId}/sharing/{sharingId}/send-email` | Yes | Handles sending the certificate sharing link by email. |
| `CertificatesController.AddAddress` | `{certificateId}/delivery-request/add-address` | Yes | Lets the user manually enter an address for certificate delivery. |
| `CertificatesController.CertificateFramework` | `{certificateId}/framework` | Yes | Displays details for a certificate of a framework type. |
| `CertificatesController.CertificateStandard` | `{certificateId}/standard` | Yes | Displays details for a certificate of a standard type. |
| `CertificatesController.CertificatesList` | `list` | Yes | Shows a list of all certificates the user can access. |
| `CertificatesController.CheckAndSubmit` | `{certificateId}/delivery-request/check-and-submit` | Yes | Lets the user review and submit a delivery request for a certificate. |
| `CertificatesController.ContactUs` | `contact` | Yes | Lets the user contact support about certificates generally. |
| `CertificatesController.ContactUsCreate` | `contact/create` | Yes | Creates a reference for a new contact request about certificates generally and redirects to the contact page. |
| `CertificatesController.ContactUsForCertificate` | `{certificateId}/contact` | Yes | Lets the user contact support about a specific certificate. |
| `CertificatesController.ContactUsForCertificateCreate` | `{certificateId}/contact/create` | Yes | Creates a reference for a new contact request about a specific certificate and redirects accordingly. |
| `CertificatesController.DownloadCertificateFrameworkPdf` | `{certificateId}/framework/download` | Yes | Allows the user to download a PDF version of a framework certificate. |
| `CertificatesController.DownloadCertificateStandardPdf` | `{certificateId}/standard/download` | Yes | Allows the user to download a standard PDF certificate. |
| `CertificatesController.PrintRequestConfirmation` | `{certificateId}/delivery-request/confirmation` | Yes | Shows a confirmation after the user requests delivery of their certificate. |
| `CertificatesController.SelectAddress` | `{certificateId}/delivery-request/select-address` | Yes | Lets the user search for and select a delivery address for their certificate. |
| `Home.AccessDenied` | `error/403` | No | Displays a 403 (access denied) error to the user. |
| `HomeController.AccessibilityStatement` | `accessibility-statement` | No | Shows the accessibility statement for the website. |
| `HomeController.Antiforgery` | `error/session-expired` | No | Shows a session expired or antiforgery error. |
| `HomeController.Check` | `check` | Yes | Lets the user check their account status before continuing. |
| `HomeController.CookieDetails` | `cookie-details` | No | Displays detailed information about cookies used on the website. |
| `HomeController.Cookies` | `cookies` | No | Lets the user set their analytics cookie preference. |
| `HomeController.Help` | `help` | No | Provides help information for users. |
| `HomeController.StartPage` | `start-page` | No | Provides the starting page for the digital certificates service. |
| `HomeController.Verified` | `verified` | Yes | Redirects the user to their certificate list after verification. |
| `Locations.Get` | `locations` | Yes | Lets users search for locations (used to help find an address). |
| `Service.ServiceSignOut` | `service/signout` | Yes | Signs the user out of the service and clears user and session data. |
| `ServiceController.SignedOut` | `service/signed-out` | Unknown | Shows a confirmation that the user is signed out. |
| `SharedCertificatesController.CheckQualification` | `sharing/{sharingLinkCode}/check-code` | No | Shows the qualification sharing link details and verifies if the link is valid. |
| `SharedCertificatesController.CheckQualificationExpired` | `/certificates/expired` | No | Informs the user that the qualification sharing link has expired or is invalid. |
| `SharedCertificatesController.DownloadSharedCertificateFrameworkPdf` | `shared/{sharingLinkCode}/framework/download` | No | Allows the user to download a shared certificate (framework) as a PDF. |
| `SharedCertificatesController.DownloadSharedCertificateStandardPdf` | `shared/{sharingLinkCode}/standard/download` | No | Allows the user to download a shared certificate (standard) as a PDF. |
| `SharedCertificatesController.SharedCertificateFramework` | `shared/{sharingLinkCode}/framework` | No | Displays the shared certificate for a framework qualification. |
| `SharedCertificatesController.SharedCertificateStandard` | `shared/{sharingLinkCode}/standard` | No | Displays the shared certificate for a standard qualification. |

## Form fields

Field definitions only: no values a user enters are recorded.

### `AuthoriseController.EnterYourUln`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Uln` | text | What is your unique learner number? | — | required; must be exactly 10 digits; numbers only | — |

### `AuthoriseController.KnowYear`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `KnowYear` | radios | Do you know the year you completed your apprenticeship? | — | required | Yes, No |
| `YearCompleted` | text | Year you completed your apprenticeship, for example 2017 | — | required when 'KnowYear' is true; must be 4 digits; numbers only; no earlier than 2012; no later than current year | — |

### `AuthoriseController.KnowYourUln`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `KnowUln` | radios | Do you know your unique learner number? | — | required | Yes, No, I'll answer more questions |
| `Uln` | text | Unique learner number | — | required when 'KnowUln' is true; must be exactly 10 digits; numbers only | — |

### `AuthoriseController.SelectCourse`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SelectedCourseCode` | radios | Select your course | — | required | — |

### `AuthoriseController.SelectProvider`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SelectedProviderName` | radios | Who was your training provider? | — | required unless 'SelectedProviderUnknown' is true | — |

### `CertificateSharingController.CertificateSharingLink`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `secureWebLink` | text | — | — | — | — |
| `EmailAddress` | email | Share by email | — | — | — |

### `CertificatesController.AddAddress`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Organisation` | text | Organisation (optional) | — | optional; at most 200 characters; must not contain HTML tags | — |
| `AddressLine1` | text | Address line 1 | — | required; at most 200 characters; must not contain HTML tags | — |
| `AddressLine2` | text | Address line 2 (optional) | — | optional; at most 200 characters; must not contain HTML tags | — |
| `TownOrCity` | text | Town or city | — | required; at most 200 characters; must not contain HTML tags | — |
| `County` | text | County (optional) | — | optional; at most 200 characters; must not contain HTML tags | — |
| `Postcode` | text | Postcode | — | required; must match full UK postcode format; must not contain HTML tags; must match an existing postcode | — |

### `CertificatesController.SelectAddress`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SearchTerm` | text | Select the address that you’d like us to send your certificate to | — | must not contain HTML tags; required, at least 3 characters; must match a valid location; must match a location name if selected | — |

### `HomeController.Cookies`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `ConsentAnalyticsCookie` | radios | Do you want to accept analytics cookies? | — | — | Yes, No |

