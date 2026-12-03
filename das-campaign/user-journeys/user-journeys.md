# User journeys: SkillsFundingAgency/das-campaign

Generated from `master/src`: 24 pages, 3 transitions, 0 journeys. 🔒 means sign-in is required. Dotted arrows return to a hub.

## Pages

| Page | Route | Sign-in | Purpose |
| --- | --- | --- | --- |
| `Announcements.Announcement` | `/employers/announcements/{slug}` | Unknown | Displays a specific employer announcement in detail. |
| `Announcements.Index` | `/employers/announcements` | Unknown | Shows a list of employer announcements for users to browse. |
| `Article.EmployerProfiles` | `/apprentices/employer-profiles` | Unknown | Displays employer profiles for apprentices to view. |
| `Article.GetArticleAsync` | `/{hub}/{slug}` | Unknown | Displays a CMS article or landing page matching the given hub and slug. |
| `Article.TheRoadToAQualityApprenticeship` | `/employers/the-road-to-a-quality-apprenticeship` | Unknown | Presents information about achieving a quality apprenticeship for employers. |
| `Employer.ApprenticeshipBenefitsAndFunding` | `/employers/understanding-apprenticeship-benefits-and-funding` | Unknown | Allows employers to explore apprenticeship benefits and funding options by entering organisation and apprenticeship details. |
| `Employer.FindApprenticeshipTraining` | `/employers/find-apprenticeship-training` | Unknown | Redirects employers to an external service to find apprenticeship training. |
| `Fat.Apprenticeship` | `/employers/find-apprenticeships/apprenticeship` | Unknown | Redirects users to detailed information about a specific apprenticeship on an external site. |
| `Fat.Search` | `/employers/find-apprenticeships` | Unknown | Redirects users to search for apprenticeships on an external site. |
| `FundingAnApprenticeship.Index` | `employers/funding-an-apprenticeship` | Unknown | Lets employers specify whether their annual pay bill exceeds £3 million to aid in funding information. |
| `Home.Accessibility` | `accessibility` | Unknown | Displays accessibility information for the website. |
| `Home.CookieDetails` | `cookie-details` | Unknown | Shows details about the cookies used by the website. |
| `Home.Cookies` | `cookies` | Unknown | Allows the user to set their cookie preferences for website usage measurement, communications, and marketing. |
| `Home.Index` | `/` | Unknown | Displays the home page of the website. |
| `Home.Privacy` | `privacy` | Unknown | Displays the privacy policy for the website. |
| `Home.Sitemap` | `sitemap` | Unknown | Displays the sitemap of the website. |
| `Hub.GetHubAsync` | `/{hub}` | Unknown | Shows a content hub page based on the hub identifier provided in the URL. |
| `RegisterInterest.Index` | `register-interest` | Unknown | Allows users to register their interest by providing company information and personal details. |
| `RegisterInterest.PreviousThankYouUrl` | `register-interest/employers/thank-you-for-signing-up` | Unknown | Redirects from an old thank-you URL to the current thank-you page for signing up. |
| `RegisterInterest.PreviousUrl` | `register-interest` | Unknown | Redirects from an old registration interest URL to the current registration page. |
| `RegisterInterest.ThankYouForRegistering` | `register-interest` | Unknown | Shows a thank you confirmation after registering interest. |
| `TrainingProvider.Details` | `/trainingprovider/details` | Unknown | Redirects to detailed information about a selected training provider on an external site. |
| `TrainingProvider.Search` | `/trainingprovider/search` | Unknown | Redirects to search for training providers, optionally filtered by apprenticeship or location, on an external site. |
| `TrainingProvider.ValidatePostcode` | `/trainingprovider/validate-postcode` | Unknown | Redirects to the apprenticeship training provider base site, validating postcode. |

## Form fields

Field definitions only: no values a user enters are recorded.

### `Employer.ApprenticeshipBenefitsAndFunding`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `PayBillGreaterThanThreeMillion` | radios | What is your annual pay bill? | Yes | required | — |
| `StandardUid` | select | What course do you want your apprentice to take? | Yes | required | — |
| `NumberOfRoles` | text | How many roles do you have available for this apprenticeship? | — | — | — |

### `FundingAnApprenticeship.Index`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `LevyStatus` | radios | As an employer, is your pay bill more than £3 million per year? | Yes | required | Yes, No, Not sure |

### `Home.Cookies`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `cookies-usage` | radios | Do you want to accept cookies that measure website use? | — | — | Yes, No |
| `cookies-campaigns` | radios | Do you want to accept cookies that help with our communications and marketing? | — | — | Yes, No |

### `RegisterInterest.Index`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SizeOfYourCompany` | radios | Your company size | Yes | required | Less than 10 employees, Between 10 and 49 employees, Between 50 and 249 employees, Over 250 employees |
| `Industry` | select | Your industry | Yes | required | — |
| `Location` | select | Your region | Yes | required | — |
| `FirstName` | text | First name | — | — | — |
| `LastName` | text | Last name | — | — | — |
| `Email` | text | Email address | — | — | — |
| `IncludeInUR` | checkboxes | I am happy to take part in research that'll help improve the Apprenticeship Service. | — | — | I am happy to take part in research that'll help improve the Apprenticeship Service. |

