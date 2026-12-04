# User journeys: SkillsFundingAgency/das-admin-roatp-web

Generated from `main/src`: 45 pages, 103 transitions, 11 journeys. 🔒 means sign-in is required. Dotted arrows return to a hub.

## Add a New Provider

Add a new provider by entering their UKPRN, organisation type, provider route, and other onboarding details.

```mermaid
flowchart LR
  p0["Home 🔒"] --> p1["AddProvider"]
  p1["AddProvider"] -->|"when the UKPRN is valid and found in UKRLP, but does not already exist as a provider"| p2["ProviderDetails"]
  p2["ProviderDetails"] --> p3["SelectProviderType"]
  p3["SelectProviderType"] -->|"when selected provider type is not 'Supporting'"| p4["SelectOfferApprenticeships"]
  p4["SelectOfferApprenticeships"] -->|"otherwise, after saving selection"| p5["SelectOfferApprenticeshipUnits"]
  p5["SelectOfferApprenticeshipUnits"] -->|"otherwise, after saving selection"| p6["SelectOrganisationType"]
  p6["SelectOrganisationType"] --> p7["ProviderDetailsSummary"]
  p7["ProviderDetailsSummary"] -->|"after successful validation and submission"| p8["AddProviderConfirmation"]
```

## Set or Change Provider Type and Delivery Options

Change a provider's type, delivery route, and options such as apprenticeships and apprenticeship units.

```mermaid
flowchart LR
  p0["ProviderSummary 🔒"] --> p1["ProviderTypeUpdate 🔒"]
  p1["ProviderTypeUpdate 🔒"] -->|"if current type is 'Supporting' and new type is 'Main' or 'Employer'"| p2["ApprenticeshipsUpdate"]
  p2["ApprenticeshipsUpdate"] -->|"when session indicates course types change and user selects to offer apprenticeships"| p3["ApprenticeshipUnitsUpdate 🔒"]
```

## Restrict Provider to Approved Courses

Restrict a provider so they can only deliver approved and allowed courses.

```mermaid
flowchart LR
  p0["ProviderSummary 🔒"] --> p1["RestrictProvider 🔒"]
  p1["RestrictProvider 🔒"] -->|"after confirming provider details"| p2["ConfirmRestrictProvider 🔒"]
```

## Add Course Restriction for Provider

Select a course to restrict for a provider and confirm the restriction, including setting a last start date if needed.

```mermaid
flowchart LR
  p0["ProviderRestrictedApprenticeships 🔒"] --> p1["ProviderRestrictedCourseSearch 🔒"]
  p1["ProviderRestrictedCourseSearch 🔒"] -->|"when the provider does not have the course"| p2["ConfirmProviderRestrictedCourse 🔒"]
```

## View and Manage Restricted Courses

Find restricted courses, view details, and manage provider access restrictions.

Complete the sections in any order, returning to the hub.

```mermaid
flowchart LR
  p0["Home 🔒"] --> p1["RestrictedCourses 🔒"]
  p1["RestrictedCourses 🔒"] --> p2["RestrictedCourseDetails 🔒"]
  p1["RestrictedCourses 🔒"] --> p3["UnrestrictedCourseSearch 🔒"]
```

## Add a Provider to a Restricted Course

Select a provider for a restricted course and confirm the addition.

```mermaid
flowchart LR
  p0["RestrictedCourseDetails 🔒"] --> p1["AddProviderToRestrictedCourse 🔒"]
  p1["AddProviderToRestrictedCourse 🔒"] -->|"after submitting a valid provider selection"| p2["ConfirmAddProviderToRestrictedCourse 🔒"]
```

## Restrict a Course for All Providers

Restrict a course from being delivered by all providers via confirmation.

```mermaid
flowchart LR
  p0["UnrestrictedCourseSearch 🔒"] -->|"after selecting a course"| p1["UnrestrictedCourseDetails 🔒"]
  p1["UnrestrictedCourseDetails 🔒"] -->|"after saving the form"| p2["RestrictCourseConfirm 🔒"]
```

## Manage Provider

Search, select, and manage a registered training provider's status, courses, and details.

Complete the sections in any order, returning to the hub.

```mermaid
flowchart LR
  p0["Home 🔒"] --> p1["SelectProvider 🔒"]
  p1["SelectProvider 🔒"] -->|"after successful provider selection"| p2["ProviderSummary 🔒"]
  p2["ProviderSummary 🔒"] --> p3["ProviderStatusUpdate 🔒"]
  p3["ProviderStatusUpdate 🔒"] -.->|"if patching organisation status fails"| p2["ProviderSummary 🔒"]
  p2["ProviderSummary 🔒"] --> p4["ProviderTypeUpdate 🔒"]
  p4["ProviderTypeUpdate 🔒"] -.->|"after saving the provider type"| p2["ProviderSummary 🔒"]
  p2["ProviderSummary 🔒"] --> p5["OrganisationTypeUpdate"]
  p5["OrganisationTypeUpdate"] -.->|"after saving the organisation type"| p2["ProviderSummary 🔒"]
  p2["ProviderSummary 🔒"] --> p6["ApprenticeshipsUpdate"]
  p6["ApprenticeshipsUpdate"] -.->|"after saving the form when provider already offers apprenticeships or after updating course types"| p2["ProviderSummary 🔒"]
  p2["ProviderSummary 🔒"] --> p7["ApprenticeshipUnitsUpdate 🔒"]
  p7["ApprenticeshipUnitsUpdate 🔒"] -.->|"after saving the form"| p2["ProviderSummary 🔒"]
  p2["ProviderSummary 🔒"] --> p8["ProviderRestrictedApprenticeships 🔒"]
  p8["ProviderRestrictedApprenticeships 🔒"] -.-> p2["ProviderSummary 🔒"]
  p2["ProviderSummary 🔒"] --> p9["ProviderAllowedCourses 🔒"]
  p9["ProviderAllowedCourses 🔒"] -.-> p2["ProviderSummary 🔒"]
  p2["ProviderSummary 🔒"] --> p10["RestrictProvider 🔒"]
  p10["RestrictProvider 🔒"] -.-> p2["ProviderSummary 🔒"]
```

## Add Restricted Course to Provider

Add a course restriction for a provider, including setting a last start date.

```mermaid
flowchart LR
  p0["ProviderRestrictedApprenticeships 🔒"] --> p1["ProviderRestrictedCourseSearch 🔒"]
  p1["ProviderRestrictedCourseSearch 🔒"] -->|"when the provider does not have the course"| p2["ConfirmProviderRestrictedCourse 🔒"]
```

## Change or Remove Restriction for Provider's Course

Change the last start date or remove a restriction from a specific course for a provider.

```mermaid
flowchart LR
  p0["RestrictedCourseChangeRestriction 🔒"] -->|"if option AddOrChange is selected"| p1["ChangeRestrictedCourseLastStartDate 🔒"]
  p1["ChangeRestrictedCourseLastStartDate 🔒"] -->|"after saving the form"| p2["ProviderRestrictedApprenticeships 🔒"]
```

## Add Allowed Course with Last Start Date

Add an allowed course for a provider and then set its last start date.

```mermaid
flowchart LR
  p0["ProviderAllowedCourses 🔒"] --> p1["AddAllowedCourse 🔒"]
  p1["AddAllowedCourse 🔒"] -->|"after successfully adding a course"| p0["ProviderAllowedCourses 🔒"]
```

## Pages

| Page | Route | Sign-in | Purpose |
| --- | --- | --- | --- |
| `Account.SignedOut` | `SignedOut` | Unknown | Shows the signed out screen after logging out. |
| `AddAllowedCourse` | `providers/{ukprn}/{routeLearningType}/allowed-courses/add` | Yes | Lets the user add a course to the allowed list for a provider. |
| `AddAllowedCourseLastStartDate` | `providers/{ukprn}/{routeLearningType}/allowed-courses/{larsCode}/set-last-date-start` | Yes | Lets the user set the last possible start date for an allowed course. |
| `AddProvider` | `providers/new/select` | Unknown | Allows the user to enter a UKPRN to add a new provider. |
| `AddProviderConfirmation` | `providers/new/provider-details-summary/providers/new/provider-added` | Unknown | Confirms that the provider has been added. |
| `AddProviderToRestrictedCourse` | `restricted-courses/{larsCode}/providers/add` | Yes | Lets the user select a provider to add to a restricted training course. |
| `AddRestrictedCourseLastStartDate` | `providers/{ukprn}/restricted-courses/add/set-last-start-date` | Yes | Lets the user set the last start date for a new restricted course. |
| `ApprenticeshipUnitsUpdate` | `providers/{ukprn}/apprenticeship-units` | Yes | Lets the user indicate if the provider offers apprenticeship units. |
| `ApprenticeshipsUpdate` | `providers/{ukprn}/apprenticeships` | Unknown | Lets the user specify if the provider offers apprenticeships. |
| `ChangeAllowedCourseLastStartDate` | `providers/{ukprn}/{routeLearningType}/allowed-courses/{larsCode}/change` | Yes | Lets the user choose what to change about the last start date of an allowed course. |
| `ChangeCourseRestriction` | `restricted-courses/{larsCode}/providers/{ukprn}/change-restriction` | Yes | Lets the user choose what aspect of the provider's course restriction to change. |
| `ChangeRestrictedCourseLastStartDate` | `providers/{ukprn}/restricted-courses/{larsCode}/change-restriction/set-last-start-date` | Yes | Lets the user change the last start date for a restricted course. |
| `ConfirmAddProviderToRestrictedCourse` | `restricted-courses/{larsCode}/providers/confirm-add` | Yes | Lets the user confirm adding the selected provider to the restricted course. |
| `ConfirmProviderRestrictedCourse` | `providers/{ukprn}/restricted-courses/add/confirm` | Yes | Lets the user confirm that a course should be added to the restricted apprenticeships list. |
| `ConfirmRestrictProvider` | `providers/{ukprn}/restrict/confirm` | Yes | Lets the admin confirm restricting the provider to only deliver approved courses. |
| `Dashboard` | `/dashboard` | Unknown | Redirects to an external dashboard. |
| `EditAllowedCourseLastStartDate` | `providers/{ukprn}/{routeLearningType}/allowed-courses/{larsCode}/set-last-date-starts` | Yes | Lets the user update the last start date for an allowed course for a restricted provider. |
| `Home` | — | Yes | Lets the user manage training providers and view the dashboard. |
| `OrganisationTypeUpdate` | `providers/{ukprn}/type` | Unknown | Lets the administrator choose the type of organisation for a provider. |
| `ProviderAllowedCourses` | `providers/{ukprn}/{routeLearningType}/allowed-courses` | Yes | Shows all allowed courses for a provider, with possible filters. |
| `ProviderDetails` | `providers/new/details` | Unknown | Displays the details of the provider being added. |
| `ProviderDetailsSummary` | `providers/new/provider-details-summary` | Unknown | Shows a summary of provider details for review and submission. |
| `ProviderNotFoundInUkrlp` | `providers/new/not-found` | Unknown | Informs the user that the entered provider UKPRN was not found in UKRLP. |
| `ProviderRemovalReasonUpdate` | `providers/{ukprn}/removal-reason` | Yes | Lets the user select a reason for removing a training provider. |
| `ProviderRestrictedApprenticeships` | `providers/{ukprn}/restricted-courses` | Yes | Shows the provider's list of restricted apprenticeships and lets the admin filter or add restrictions. |
| `ProviderRestrictedCourseSearch` | `providers/{ukprn}/restricted-courses/add` | Yes | Lets the admin select a course to restrict for the provider. |
| `ProviderStatusUpdate` | `providers/{ukprn}/status` | Yes | Lets the administrator update the status for a provider. |
| `ProviderStatusUpdateConfirmed` | `providers/{ukprn}/status/confirmed` | Yes | Shows confirmation that the provider's status update was successful. |
| `ProviderSummary` | `providers/{ukprn}` | Yes | Shows summary information and management options for a provider. |
| `ProviderTypeUpdate` | `providers/{ukprn}/route` | Yes | Lets the administrator update which provider route the organisation is using. |
| `RegisteredProviders.Index` | — | Unknown | Lets the administrator search for registered providers by name or UKPRN. |
| `RemoveAllowedCourseLastStartDate` | `providers/{ukprn}/{routeLearningType}/allowed-courses/{larsCode}/remove-last-date-starts` | Yes | Lets the user remove the last start date for an allowed course. |
| `RemoveRestrictedCourseRestriction` | `providers/{ukprn}/restricted-courses/{larsCode}/change-restriction/remove-restriction` | Yes | Lets the admin remove a restriction from a specific course for the provider. |
| `RestrictCourseConfirm` | `restricted-courses/add/{larsCode}/confirm` | Yes | Lets the user confirm restricting the course for all providers. |
| `RestrictProvider` | `providers/{ukprn}/restrict` | Yes | Lets the admin view provider details and proceed to restrict the provider. |
| `RestrictedCourseChangeRestriction` | `providers/{ukprn}/restricted-courses/{larsCode}/change-restriction` | Yes | Lets the admin choose how to change a restriction on a specific course for the provider. |
| `RestrictedCourseDetails` | `restricted-courses/{larsCode}` | Yes | Shows details for a restricted course, including allowed providers and options to manage them. |
| `RestrictedCourses` | `restricted-courses` | Yes | Shows a list of all restricted courses, with options to filter and view their details. |
| `SelectOfferApprenticeshipUnits` | `providers/new/offer-apprenticeship-units` | Unknown | Lets the user indicate if the provider offers apprenticeship units. |
| `SelectOfferApprenticeships` | `providers/new/offer-apprenticeships` | Unknown | Lets the user indicate if the provider offers apprenticeships. |
| `SelectOrganisationType` | `providers/new/organisation-type` | Unknown | Lets the user choose the type of organisation for the provider they are adding. |
| `SelectProvider` | `providers` | Yes | Lets the user search for and select a training provider. |
| `SelectProviderType` | `providers/new/provider-type` | Unknown | Lets the user select the provider route type. |
| `UnrestrictedCourseDetails` | `unrestricted-courses/{larsCode}` | Yes | Shows details of an unrestricted course and allows restricting the course. |
| `UnrestrictedCourseSearch` | `unrestricted-courses/search` | Yes | Lets the user search for and select an unrestricted course. |

## Form fields

Field definitions only: no values a user enters are recorded.

### `AddAllowedCourse`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SelectedLarsCode` | select | Start typing in the box and its name will appear | — | unknown; no explicit validation rules in the supplied files | — |

### `AddAllowedCourseLastStartDate`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Day` | text | — | — | unknown; no explicit validation rules in the supplied files | — |
| `Month` | text | Month | — | unknown; no explicit validation rules in the supplied files | — |
| `Year` | text | Year | — | unknown; no explicit validation rules in the supplied files | — |

### `AddProvider`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Ukprn` | text | — | — | required; must not already exist as a provider; must correspond to an entry in UKRLP | — |

### `AddProviderToRestrictedCourse`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SelectedUkprn` | select | Start typing the provider’s legal name or UKPRN | — | required; must match a known provider for the specified course | — |

### `AddRestrictedCourseLastStartDate`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Day` | text | — | — | — | — |
| `Month` | text | Month | — | — | — |
| `Year` | text | Year | — | — | — |

### `ApprenticeshipUnitsUpdate`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `ApprenticeshipUnitsSelectionId` | radios | Do they offer apprenticeship units? | — | required; must be 'Yes' if provider does not offer apprenticeships | — |

### `ApprenticeshipsUpdate`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `IsApprenticeshipsOffered` | radios | Do they offer apprenticeships? | — | required | — |

### `ChangeAllowedCourseLastStartDate`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `nameof(Model.SelectedOption)` | radios | What would you like to change? | — | unknown; no explicit validation rules in the supplied files | — |

### `ChangeCourseRestriction`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `nameof(Model.SelectedOption)` | radios | What would you like to change? | — | required; must be a valid option | — |

### `ChangeRestrictedCourseLastStartDate`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Day` | text | — | — | — | — |
| `Month` | text | Month | — | — | — |
| `Year` | text | Year | — | — | — |

### `EditAllowedCourseLastStartDate`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Day` | text | — | — | — | — |
| `Month` | text | Month | — | — | — |
| `Year` | text | Year | — | — | — |

### `OrganisationTypeUpdate`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `OrganisationTypeId` | radios | Choose the type of organisation for | — | — | — |

### `ProviderAllowedCourses`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `For` | text | — | — | — | — |

### `ProviderRemovalReasonUpdate`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `RemovalReasonId` | radios | Why do you want to remove this provider? | — | required | — |

### `ProviderRestrictedApprenticeships`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `For` | text | — | — | — | — |

### `ProviderRestrictedCourseSearch`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SelectedLarsCode` | select | Start typing in the box and its name will appear | — | — | — |

### `ProviderStatusUpdate`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `OrganisationStatus` | radios | Update the status for this provider | — | — | — |

### `ProviderTypeUpdate`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `ProviderTypeId` | radios | What provider route are they using? | — | — | — |

### `RestrictedCourseChangeRestriction`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `nameof(Model.SelectedOption)` | radios | What would you like to change? | — | — | — |

### `RestrictedCourseDetails`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `For` | text | — | — | — | — |

### `RestrictedCourses`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `For` | text | — | — | — | — |

### `SelectOfferApprenticeshipUnits`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `IsApprenticeshipUnitsOffered` | radios | Do they offer apprenticeship units? | — | null | — |

### `SelectOfferApprenticeships`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `IsApprenticeshipsOffered` | radios | Do they offer apprenticeships? | — | null | — |

### `SelectOrganisationType`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `OrganisationTypeId` | radios | Choose the type of organisation for | — | required | — |

### `SelectProvider`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SearchTerm` | text | Search Result:, | — | required | — |

### `SelectProviderType`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SelectedProviderTypeId` | radios | What provider route are they using? | — | required | — |

### `UnrestrictedCourseSearch`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SelectedLarsCode` | select | Start typing in the box and its name will appear | — | unknown; no explicit validation rules in the supplied files | — |

