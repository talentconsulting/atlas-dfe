# User journeys: SkillsFundingAgency/das-admin-roatp-web

Generated from `main/src`: 45 pages, 103 transitions, 9 journeys. 🔒 means sign-in is required. Dotted arrows return to a hub.

## Add a New Training Provider

Guides the user through adding a new training provider, including UKPRN lookup, entering details, specifying organisation and provision types, and confirming the addition.

```mermaid
flowchart LR
  p0["AddProvider"] -->|"when the provider is found in UKRLP and not already existing"| p1["ProviderDetails"]
  p1["ProviderDetails"] --> p2["SelectProviderType"]
  p2["SelectProviderType"] -->|"when Supporting provider type is selected"| p3["SelectOrganisationType"]
  p3["SelectOrganisationType"] -->|"after saving the form"| p4["ProviderDetailsSummary"]
  p4["ProviderDetailsSummary"] --> p5["AddProviderConfirmation"]
```

## Manage an Existing Provider

Lets the user search for a provider and manage provider details, course permissions, restrictions, and settings from the provider summary page.

Complete the sections in any order, returning to the hub.

```mermaid
flowchart LR
  p0["SelectProvider 🔒"] -->|"after submitting a valid search"| p1["ProviderSummary 🔒"]
  p1["ProviderSummary 🔒"] --> p2["ProviderStatusUpdate 🔒"]
  p2["ProviderStatusUpdate 🔒"] -.->|"if provider patch fails"| p1["ProviderSummary 🔒"]
  p1["ProviderSummary 🔒"] --> p3["ProviderTypeUpdate 🔒"]
  p3["ProviderTypeUpdate 🔒"] -.->|"after saving the form unless going from Supporting to Main or Employer"| p1["ProviderSummary 🔒"]
  p1["ProviderSummary 🔒"] --> p4["OrganisationTypeUpdate"]
  p4["OrganisationTypeUpdate"] -.->|"after saving the form"| p1["ProviderSummary 🔒"]
  p1["ProviderSummary 🔒"] --> p5["ApprenticeshipsUpdate"]
  p5["ApprenticeshipsUpdate"] -.->|"after saving the form"| p1["ProviderSummary 🔒"]
  p1["ProviderSummary 🔒"] --> p6["ApprenticeshipUnitsUpdate 🔒"]
  p6["ApprenticeshipUnitsUpdate 🔒"] -.->|"after saving or updating course types"| p1["ProviderSummary 🔒"]
  p1["ProviderSummary 🔒"] --> p7["ProviderRestrictedApprenticeships 🔒"]
  p7["ProviderRestrictedApprenticeships 🔒"] -.-> p1["ProviderSummary 🔒"]
  p1["ProviderSummary 🔒"] --> p8["ProviderAllowedCourses 🔒"]
  p8["ProviderAllowedCourses 🔒"] -.-> p1["ProviderSummary 🔒"]
  p1["ProviderSummary 🔒"] --> p9["RestrictProvider 🔒"]
  p9["RestrictProvider 🔒"] -.-> p1["ProviderSummary 🔒"]
```

## Add a Restricted Course to a Provider

Allows the user to restrict a provider from delivering a course, including course selection and restriction confirmation.

```mermaid
flowchart LR
  p0["ProviderRestrictedApprenticeships 🔒"] --> p1["ProviderRestrictedCourseSearch 🔒"]
  p1["ProviderRestrictedCourseSearch 🔒"] -->|"if provider does not already have the selected course"| p2["ConfirmProviderRestrictedCourse 🔒"]
```

## View and Amend Restricted Courses

Lets the user see all restricted courses, inspect details, and manage provider access.

Complete the sections in any order, returning to the hub.

```mermaid
flowchart LR
  p0["RestrictedCourses 🔒"] --> p1["RestrictedCourseDetails 🔒"]
  p0["RestrictedCourses 🔒"] --> p2["UnrestrictedCourseSearch 🔒"]
```

## Change Start Date Restriction for a Provider’s Allowed Course

Allows the admin to update the last allowed start date for a course that the provider can deliver.

```mermaid
flowchart LR
  p0["ChangeAllowedCourseLastStartDate 🔒"] -->|"if the user selects 'Change'"| p1["EditAllowedCourseLastStartDate 🔒"]
  p1["EditAllowedCourseLastStartDate 🔒"] -->|"after saving the updated last start date"| p2["ProviderAllowedCourses 🔒"]
```

## Remove a Start Date Restriction from an Allowed Course

Lets administrators remove the last allowed start date restriction from a provider's allowed course.

```mermaid
flowchart LR
  p0["ChangeAllowedCourseLastStartDate 🔒"] -->|"if the user does not select 'Change'"| p1["RemoveAllowedCourseLastStartDate 🔒"]
  p1["RemoveAllowedCourseLastStartDate 🔒"] -->|"after removing the last start date"| p2["ProviderAllowedCourses 🔒"]
```

## Restrict a Course from All Providers

Allows an admin to make a course restricted globally for delivery.

```mermaid
flowchart LR
  p0["UnrestrictedCourseDetails 🔒"] -->|"after saving the form"| p1["RestrictCourseConfirm 🔒"]
  p1["RestrictCourseConfirm 🔒"] -->|"after confirming and saving the restriction"| p2["RestrictedCourseDetails 🔒"]
```

## Change or Remove a Restriction for a Provider’s Course

Lets the admin choose how to change or remove restrictions for a specific provider's course.

```mermaid
flowchart LR
  p0["RestrictedCourseChangeRestriction 🔒"] -->|"if 'AddOrChange' option is selected"| p1["ChangeRestrictedCourseLastStartDate 🔒"]
  p1["ChangeRestrictedCourseLastStartDate 🔒"] -->|"after updating the last start date restriction"| p2["ProviderRestrictedApprenticeships 🔒"]
```

## Remove a Course Restriction from a Provider

Allows the admin to remove a specific course restriction from a provider.

```mermaid
flowchart LR
  p0["RestrictedCourseChangeRestriction 🔒"] -->|"if 'RemoveRestriction' option is selected"| p1["RemoveRestrictedCourseRestriction 🔒"]
  p1["RemoveRestrictedCourseRestriction 🔒"] -->|"after successfully removing the restriction"| p2["ProviderRestrictedApprenticeships 🔒"]
```

## Pages

| Page | Route | Sign-in | Purpose |
| --- | --- | --- | --- |
| `Account.SignedOut` | `SignedOut` | Unknown | Lets the user know they have been signed out. |
| `AddAllowedCourse` | `providers/{ukprn}/{routeLearningType}/allowed-courses/add` | Yes | Lets the user add an allowed course for a provider. |
| `AddAllowedCourseLastStartDate` | `providers/{ukprn}/{routeLearningType}/allowed-courses/{larsCode}/set-last-date-start` | Yes | Allows the user to set a last allowed start date for an allowed course. |
| `AddProvider` | `providers/new/select` | Unknown | Lets the user enter a UKPRN to add a new training provider. |
| `AddProviderConfirmation` | `providers/new/provider-details-summary/providers/new/provider-added` | Unknown | Confirms to the user that the provider has been added. |
| `AddProviderToRestrictedCourse` | `restricted-courses/{larsCode}/providers/add` | Yes | Lets the user select a provider to add to a restricted course. |
| `AddRestrictedCourseLastStartDate` | `providers/{ukprn}/restricted-courses/add/set-last-start-date` | Yes | Allows the administrator to add a last start date restriction when making a course restricted for a provider. |
| `ApprenticeshipUnitsUpdate` | `providers/{ukprn}/apprenticeship-units` | Yes | Lets the user specify if the provider offers apprenticeship units. |
| `ApprenticeshipsUpdate` | `providers/{ukprn}/apprenticeships` | Unknown | Lets the user specify if the provider offers apprenticeships. |
| `ChangeAllowedCourseLastStartDate` | `providers/{ukprn}/{routeLearningType}/allowed-courses/{larsCode}/change` | Yes | Enables the user to choose how to change the last start date for an allowed course. |
| `ChangeCourseRestriction` | `restricted-courses/{larsCode}/providers/{ukprn}/change-restriction` | Yes | Lets the user choose how to change an individual provider's course restriction. |
| `ChangeRestrictedCourseLastStartDate` | `providers/{ukprn}/restricted-courses/{larsCode}/change-restriction/set-last-start-date` | Yes | Allows the administrator to update the last start date restriction on a restricted course for a provider. |
| `ConfirmAddProviderToRestrictedCourse` | `restricted-courses/{larsCode}/providers/confirm-add` | Yes | Allows the user to confirm adding a provider to a restricted course. |
| `ConfirmProviderRestrictedCourse` | `providers/{ukprn}/restricted-courses/add/confirm` | Yes | Lets the administrator confirm adding a course to the list of restricted apprenticeships for a provider. |
| `ConfirmRestrictProvider` | `providers/{ukprn}/restrict/confirm` | Yes | Allows the admin to confirm restricting a training provider to delivering only approved courses. |
| `Dashboard` | `/dashboard` | Unknown | Redirects the user to the admin dashboard. |
| `EditAllowedCourseLastStartDate` | `providers/{ukprn}/{routeLearningType}/allowed-courses/{larsCode}/set-last-date-starts` | Yes | Allows the administrator to change the last date that new starts are allowed for a specific restricted course of a provider. |
| `Home` | — | Yes | Provides the main administration starting point to search for or add providers, or manage restricted courses. |
| `OrganisationTypeUpdate` | `providers/{ukprn}/type` | Unknown | Lets the user select the type of organisation for the provider. |
| `ProviderAllowedCourses` | `providers/{ukprn}/{routeLearningType}/allowed-courses` | Yes | Displays the list of allowed courses for a provider on a learning route, and allows filtering and navigation. |
| `ProviderDetails` | `providers/new/details` | Unknown | Displays information about the provider being added. |
| `ProviderDetailsSummary` | `providers/new/provider-details-summary` | Unknown | Shows a summary of the new provider's details before submission. |
| `ProviderNotFoundInUkrlp` | `providers/new/not-found` | Unknown | Tells the user that the provider was not found in UKRLP. |
| `ProviderRemovalReasonUpdate` | `providers/{ukprn}/removal-reason` | Yes | Lets the admin select the reason for removing a training provider. |
| `ProviderRestrictedApprenticeships` | `providers/{ukprn}/restricted-courses` | Yes | Shows the list of apprenticeships a provider is restricted from delivering, with filtering and pagination. |
| `ProviderRestrictedCourseSearch` | `providers/{ukprn}/restricted-courses/add` | Yes | Lets the admin search for and select a course to add to the provider's restricted list. |
| `ProviderStatusUpdate` | `providers/{ukprn}/status` | Yes | Lets the user update the status for this provider. |
| `ProviderStatusUpdateConfirmed` | `providers/{ukprn}/status/confirmed` | Yes | Shows the confirmation after a provider's status has been updated. |
| `ProviderSummary` | `providers/{ukprn}` | Yes | Displays a summary and management options for a provider. |
| `ProviderTypeUpdate` | `providers/{ukprn}/route` | Yes | Lets the user change the provider route type for the selected provider. |
| `RegisteredProviders.Index` | — | Unknown | Returns a list of registered providers matching a search query. |
| `RemoveAllowedCourseLastStartDate` | `providers/{ukprn}/{routeLearningType}/allowed-courses/{larsCode}/remove-last-date-starts` | Yes | Lets the administrator remove the last start date restriction from a course allowed for a provider. |
| `RemoveRestrictedCourseRestriction` | `providers/{ukprn}/restricted-courses/{larsCode}/change-restriction/remove-restriction` | Yes | Allows the admin to remove a specific course restriction from a provider. |
| `RestrictCourseConfirm` | `restricted-courses/add/{larsCode}/confirm` | Yes | Lets the user confirm making a course restricted. |
| `RestrictProvider` | `providers/{ukprn}/restrict` | Yes | Allows the admin to initiate restricting a provider's courses. |
| `RestrictedCourseChangeRestriction` | `providers/{ukprn}/restricted-courses/{larsCode}/change-restriction` | Yes | Lets the admin choose how to change a restriction for a specific course (e.g., add/change/remove start date or remove restriction). |
| `RestrictedCourseDetails` | `restricted-courses/{larsCode}` | Yes | Displays detailed information about a restricted course and its providers. |
| `RestrictedCourses` | `restricted-courses` | Yes | Shows a list of all restricted courses. |
| `SelectOfferApprenticeshipUnits` | `providers/new/offer-apprenticeship-units` | Unknown | Allows the user to specify if the provider offers apprenticeship units. |
| `SelectOfferApprenticeships` | `providers/new/offer-apprenticeships` | Unknown | Allows the user to specify if the provider offers apprenticeships. |
| `SelectOrganisationType` | `providers/new/organisation-type` | Unknown | Lets the user choose the type of organisation for a new training provider. |
| `SelectProvider` | `providers` | Yes | Lets the admin find and select a training provider by searching. |
| `SelectProviderType` | `providers/new/provider-type` | Unknown | Lets the user choose the provider route for the new training provider. |
| `UnrestrictedCourseDetails` | `unrestricted-courses/{larsCode}` | Yes | Shows details of a course which is currently unrestricted. |
| `UnrestrictedCourseSearch` | `unrestricted-courses/search` | Yes | Allows the user to search for an unrestricted course. |

## Form fields

Field definitions only: no values a user enters are recorded.

### `AddAllowedCourse`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SelectedLarsCode` | select | Start typing in the box and its name will appear | — | — | — |

### `AddAllowedCourseLastStartDate`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Day` | text | — | — | — | — |
| `Month` | text | Month | — | — | — |
| `Year` | text | Year | — | — | — |

### `AddProvider`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Ukprn` | text | — | — | required; must be a valid integer; must not already exist | — |

### `AddProviderToRestrictedCourse`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SelectedUkprn` | select | Start typing the provider’s legal name or UKPRN | — | required; must match a provider in the restricted course list | — |

### `AddRestrictedCourseLastStartDate`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Day` | text | — | — | — | — |
| `Month` | text | Month | — | — | — |
| `Year` | text | Year | — | — | — |

### `ApprenticeshipUnitsUpdate`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `ApprenticeshipUnitsSelectionId` | radios | Do they offer apprenticeship units? | — | required; must be true if provider does not offer apprenticeships | — |

### `ApprenticeshipsUpdate`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `IsApprenticeshipsOffered` | radios | Do they offer apprenticeships? | — | required | — |

### `ChangeAllowedCourseLastStartDate`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `nameof(Model.SelectedOption)` | radios | What would you like to change? | — | — | — |

### `ChangeCourseRestriction`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `nameof(Model.SelectedOption)` | radios | What would you like to change? | — | required | — |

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
| `SelectedLarsCode` | select | Start typing in the box and its name will appear | — | required; must correspond to a valid course from available options | — |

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
| `nameof(Model.SelectedOption)` | radios | What would you like to change? | — | required; must select one of the available options | — |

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
| `IsApprenticeshipUnitsOffered` | radios | Do they offer apprenticeship units? | — | — | — |

### `SelectOfferApprenticeships`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `IsApprenticeshipsOffered` | radios | Do they offer apprenticeships? | — | — | — |

### `SelectOrganisationType`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `OrganisationTypeId` | radios | Choose the type of organisation for | — | required; must be a valid organisation type | — |

### `SelectProvider`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SearchTerm` | text | Search Result:, | — | required | — |

### `SelectProviderType`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SelectedProviderTypeId` | radios | What provider route are they using? | — | required; must be a valid provider type | — |

### `UnrestrictedCourseSearch`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SelectedLarsCode` | select | Start typing in the box and its name will appear | — | — | — |

