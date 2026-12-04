# User journeys: SkillsFundingAgency/das-campaign

Generated from `master/src`: 24 pages, 3 transitions, 0 journeys. 🔒 means sign-in is required. Dotted arrows return to a hub.

## Pages

| Page | Route | Sign-in | Purpose |
| --- | --- | --- | --- |
| `Announcements.Announcement` | `/employers/announcements/{slug}` | Unknown | Displays details of a specific employer announcement. |
| `Announcements.Index` | `/employers/announcements` | Unknown | Shows a list of employer announcements. |
| `Article.EmployerProfiles` | `/apprentices/employer-profiles` | Unknown | Displays employer profiles for apprentices. |
| `Article.GetArticleAsync` | `/{hub}/{slug}` | Unknown | Displays a campaign article or landing page based on the hub and slug. |
| `Article.TheRoadToAQualityApprenticeship` | `/employers/the-road-to-a-quality-apprenticeship` | Unknown | Presents information about the road to a quality apprenticeship for employers. |
| `Employer.ApprenticeshipBenefitsAndFunding` | `/employers/understanding-apprenticeship-benefits-and-funding` | Unknown | Lets employers explore apprenticeship benefits and funding options, and submit relevant information. |
| `Employer.FindApprenticeshipTraining` | `/employers/find-apprenticeship-training` | Unknown | Redirects employers to find apprenticeship training. |
| `Fat.Apprenticeship` | `/employers/find-apprenticeships/apprenticeship` | Unknown | Redirects to an apprenticeship course details page. |
| `Fat.Search` | `/employers/find-apprenticeships` | Unknown | Redirects to apprenticeship course search. |
| `FundingAnApprenticeship.Index` | `employers/funding-an-apprenticeship` | Unknown | Lets employers indicate whether their pay bill is more than £3 million per year. |
| `Home.Accessibility` | `accessibility` | Unknown | Displays accessibility information for the website. |
| `Home.CookieDetails` | `cookie-details` | Unknown | Shows detailed information about the cookies used on the website. |
| `Home.Cookies` | `cookies` | Unknown | Lets the user set preferences for cookies that measure website use and support marketing. |
| `Home.Index` | `/` | Unknown | Displays the homepage. |
| `Home.Privacy` | `privacy` | Unknown | Displays the website's privacy policy. |
| `Home.Sitemap` | `sitemap` | Unknown | Displays the sitemap with website navigation. |
| `Hub.GetHubAsync` | `/{hub}` | Unknown | Displays content for a specific hub as identified in the URL. |
| `RegisterInterest.Index` | `register-interest` | Unknown | Lets an employer register their interest by providing company size, industry, location, and personal details. |
| `RegisterInterest.PreviousThankYouUrl` | `register-interest/employers/thank-you-for-signing-up` | Unknown | Redirects to the thank you page after signing up. |
| `RegisterInterest.PreviousUrl` | `register-interest` | Unknown | Redirects to the main register interest page. |
| `RegisterInterest.ThankYouForRegistering` | `register-interest` | Unknown | Shows a thank you message after registration is completed. |
| `TrainingProvider.Details` | `/trainingprovider/details` | Unknown | Redirects to training provider details for an apprenticeship. |
| `TrainingProvider.Search` | `/trainingprovider/search` | Unknown | Redirects to training provider search for apprenticeships. |
| `TrainingProvider.ValidatePostcode` | `/trainingprovider/validate-postcode` | Unknown | Validates the postcode for training provider search; redirects to provider site. |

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

