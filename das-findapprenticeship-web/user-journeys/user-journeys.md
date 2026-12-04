# User journeys: SkillsFundingAgency/das-findapprenticeship-web

Generated from `main/src`: 83 pages, 222 transitions, 12 journeys. 🔒 means sign-in is required. Dotted arrows return to a hub.

## Find and Apply for an Apprenticeship

A user searches for vacancies, views details, and completes an application for an apprenticeship.

```mermaid
flowchart LR
  p0["ServiceStartDefault"] -->|"after successful validation and search"| p1["SearchResults"]
  p1["SearchResults"] --> p2["Vacancies"]
  p2["Vacancies"] --> p3["Apply 🔒"]
```

## Complete and Submit an Apprenticeship Application

A user completes all required sections of an application and submits it for consideration.

Complete the sections in any order, returning to the hub.

```mermaid
flowchart LR
  p0["Apply 🔒"] --> p1["Qualifications 🔒"]
  p1["Qualifications 🔒"] -.-> p0["Apply 🔒"]
  p0["Apply 🔒"] --> p2["TrainingCourses 🔒"]
  p2["TrainingCourses 🔒"] -.->|"after marking section as complete or choosing not to add courses"| p0["Apply 🔒"]
  p0["Apply 🔒"] --> p3["Jobs 🔒"]
  p3["Jobs 🔒"] -.-> p0["Apply 🔒"]
  p0["Apply 🔒"] --> p4["VolunteeringAndWorkExperience 🔒"]
  p4["VolunteeringAndWorkExperience 🔒"] -.->|"after saving form and user does not want to add volunteering/work experience"| p0["Apply 🔒"]
  p0["Apply 🔒"] --> p5["SkillsAndStrengths 🔒"]
  p5["SkillsAndStrengths 🔒"] -.-> p0["Apply 🔒"]
  p0["Apply 🔒"] --> p6["WhatInterestsYou 🔒"]
  p6["WhatInterestsYou 🔒"] -.-> p0["Apply 🔒"]
  p0["Apply 🔒"] --> p7["AddAdditionalQuestion 🔒"]
  p7["AddAdditionalQuestion 🔒"] -.-> p0["Apply 🔒"]
  p0["Apply 🔒"] --> p8["InterviewAdjustments 🔒"]
  p8["InterviewAdjustments 🔒"] -.-> p0["Apply 🔒"]
  p0["Apply 🔒"] --> p9["DisabilityConfident 🔒"]
  p9["DisabilityConfident 🔒"] -.-> p0["Apply 🔒"]
  p0["Apply 🔒"] --> p10["AddEmploymentLocations 🔒"]
  p10["AddEmploymentLocations 🔒"] -.-> p0["Apply 🔒"]
  p0["Apply 🔒"] --> p11["Preview 🔒"]
  p11["Preview 🔒"] -->|"after successfully submitting the application"| p12["ApplicationSubmitted 🔒"]
```

## Manage Apprenticeship Applications

A user views, deletes, or withdraws existing apprenticeship applications.

Complete the sections in any order, returning to the hub.

```mermaid
flowchart LR
  p0["ViewApplications 🔒"] --> p1["DeleteApplication 🔒"]
  p1["DeleteApplication 🔒"] -.-> p0["ViewApplications 🔒"]
  p0["ViewApplications 🔒"] --> p2["WithdrawApplication 🔒"]
  p2["WithdrawApplication 🔒"] -.-> p0["ViewApplications 🔒"]
  p0["ViewApplications 🔒"] --> p3["ViewApplication 🔒"]
  p3["ViewApplication 🔒"] -.-> p0["ViewApplications 🔒"]
```

## Manage Account Settings

A user views and updates their personal details and account preferences.

Complete the sections in any order, returning to the hub.

```mermaid
flowchart LR
  p0["Settings 🔒"] --> p1["UserName 🔒"]
  p0["Settings 🔒"] --> p2["DateOfBirth 🔒"]
  p0["Settings 🔒"] --> p3["PostcodeAddress 🔒"]
  p0["Settings 🔒"] --> p4["EnterAddressManually 🔒"]
  p0["Settings 🔒"] --> p5["PhoneNumber 🔒"]
  p0["Settings 🔒"] --> p6["Email 🔒"]
  p0["Settings 🔒"] --> p7["EditEqualityQuestions 🔒"]
  p0["Settings 🔒"] --> p8["NotificationPreferences 🔒"]
  p0["Settings 🔒"] --> p9["ConfirmAccountDelete 🔒"]
  p9["ConfirmAccountDelete 🔒"] -.-> p0["Settings 🔒"]
  p0["Settings 🔒"] --> p10["SavedSearches 🔒"]
  p10["SavedSearches 🔒"] -.-> p0["Settings 🔒"]
```

## Delete Your Account

A user initiates and completes the account deletion process.

```mermaid
flowchart LR
  p0["Settings 🔒"] --> p1["ConfirmAccountDelete 🔒"]
  p1["ConfirmAccountDelete 🔒"] --> p2["AccountDeleteWithDrawApplication 🔒"]
  p2["AccountDeleteWithDrawApplication 🔒"] --> p3["AccountDelete 🔒"]
```

## Browse Apprenticeship Vacancies by Interests

A user browses apprenticeship opportunities filtered by their selected interests.

```mermaid
flowchart LR
  p0["BrowseByInterests"] -->|"after selecting at least one job category"| p1["Location"]
  p1["Location"] -->|"after valid location selection"| p2["SearchResults"]
```

## Submit an Apprenticeship Application

A user completes and submits an apprenticeship application online.

```mermaid
flowchart LR
  p0["Vacancies"] --> p1["Apply 🔒"]
  p1["Apply 🔒"] --> p2["Preview 🔒"]
  p2["Preview 🔒"] -->|"after successfully submitting the application"| p3["ApplicationSubmitted 🔒"]
```

## Complete Optional Equality and Diversity Questions After Application

A user answers optional equality and diversity questions after applying.

```mermaid
flowchart LR
  p0["ApplicationSubmitted 🔒"] -->|"when 'AnswerEqualityQuestions' is true"| p1["EqualityFlowGender 🔒"]
  p1["EqualityFlowGender 🔒"] -->|"if IsEdit is false"| p2["EqualityFlowEthnicGroup 🔒"]
```

## Search and Save an Apprenticeship Vacancy

A signed-in user searches for apprenticeships and saves a vacancy.

```mermaid
flowchart LR
  p0["SearchResults"] -->|"after submitting save vacancy form"| p1["SaveVacancyFromSearchResultsPage 🔒"]
  p1["SaveVacancyFromSearchResultsPage 🔒"] --> p0["SearchResults"]
```

## Apply for an Apprenticeship from Saved Vacancy

A user applies for an apprenticeship starting from their saved vacancies.

```mermaid
flowchart LR
  p0["SavedVacancies 🔒"] --> p1["Vacancies"]
  p1["Vacancies"] --> p2["Apply 🔒"]
```

## Manage Multiple Applications

A user reviews their apprenticeship applications and deletes an application.

```mermaid
flowchart LR
  p0["ViewApplications 🔒"] --> p1["DeleteApplication 🔒"]
  p1["DeleteApplication 🔒"] --> p0["ViewApplications 🔒"]
```

## Edit Profile Settings

A user navigates to their settings and updates their name or contact details.

Complete the sections in any order, returning to the hub.

```mermaid
flowchart LR
  p0["Settings 🔒"] --> p1["UserName 🔒"]
  p0["Settings 🔒"] --> p2["DateOfBirth 🔒"]
  p0["Settings 🔒"] --> p3["PostcodeAddress 🔒"]
  p0["Settings 🔒"] --> p4["EnterAddressManually 🔒"]
  p0["Settings 🔒"] --> p5["PhoneNumber 🔒"]
  p0["Settings 🔒"] --> p6["Email 🔒"]
  p0["Settings 🔒"] --> p7["NotificationPreferences 🔒"]
```

## Pages

| Page | Route | Sign-in | Purpose |
| --- | --- | --- | --- |
| `AccountDelete` | `account-delete` | Yes | Enables the user to request deletion of their account. |
| `AccountDeleteWithDrawApplication` | `account-deletion-withdraw-applications` | Yes | Lets the user withdraw applications before account deletion. |
| `AccountUnavailable` | `account-unavailable` | Yes | Tells the user their account is unavailable. |
| `Applications.DeleteApplication` | `applications/{applicationId}/delete`, `applications/{applicationId:guid}/delete` | Yes | Lets the user confirm and delete an apprenticeship application. |
| `Applications.ViewApplication` | `applications/{applicationId}/view` | Yes | Displays information about a specific apprenticeship application. |
| `Applications.ViewApplications` | `applications` | Yes | Shows a list of the user's apprenticeship applications. |
| `Applications.WithdrawApplication` | `applications/{applicationId:guid}/withdraw`, `applications/{applicationId}/withdraw` | Yes | Lets the user withdraw an apprenticeship application. |
| `Apply` | `applications/{applicationId}` | Yes | Displays an overview of the apprenticeship application, including section navigation and completion status. |
| `ApplyApprenticeship.AddAdditionalQuestion` | `apply/{applicationId}/additional-question/{additionalQuestion}/{additionalQuestionId}` | Yes | Lets the user answer an additional question required for their apprenticeship application. |
| `ApplyApprenticeship.AddEmploymentLocations` | `apply/{applicationId:guid}/employmentLocations` | Yes | Lets the applicant select the employment locations they want to apply for. |
| `ApplyApprenticeship.AddJob` | `apply/{applicationId}/jobs/add` | Yes | Lets the applicant add details about a past or current job to their application. |
| `ApplyApprenticeship.AddQualification` | `apply/{applicationId}/qualifications/{qualificationReferenceId}/modify` | Yes | Lets the user add or modify details for a specific qualification. |
| `ApplyApprenticeship.AddQualificationSelectType` | `apply/{applicationId}/qualifications/add/select-type` | Yes | Lets the user select the type of qualification they want to add. |
| `ApplyApprenticeship.AddTrainingCourse` | `apply/{applicationId}/trainingcourses/add` | Yes | Lets the applicant add a training course to their application. |
| `ApplyApprenticeship.AddVolunteeringAndWorkExperience` | `apply/{applicationId}/volunteering-and-work-experience/add` | Yes | Lets the applicant add a volunteering or work experience entry to their application. |
| `ApplyApprenticeship.ApplicationSubmitted` | `applications/{applicationId}/application-submitted` | Yes | Lets the user confirm if they want to answer equality questions after submitting their apprenticeship application. |
| `ApplyApprenticeship.DeleteJob` | `apply/{applicationId}/jobs/{jobId}/delete` | Yes | Lets the applicant confirm deletion of a job from their application. |
| `ApplyApprenticeship.DeleteQualifications` | `apply/{applicationId}/qualifications/delete/{qualificationReferenceId}` | Yes | Lets the user confirm the deletion of a qualification. |
| `ApplyApprenticeship.DeleteTrainingCourse` | `apply/{applicationId}/trainingcourses/{trainingCourseId}/delete` | Yes | Lets the applicant delete a training course from their application. |
| `ApplyApprenticeship.DeleteVolunteeringOrWorkExperience` | `apply/{applicationId}/volunteering-and-work-experience/{volunteeringWorkExperienceId}/delete` | Yes | Lets the applicant delete a volunteering or work experience entry from their application. |
| `ApplyApprenticeship.DisabilityConfident` | `apply/{applicationId}/disability-confident` | Yes | Lets the user indicate if they want to apply under the Disability Confident scheme. |
| `ApplyApprenticeship.DisabilityConfidentConfirmation` | `apply/{applicationId}/disability-confident/confirm` | Yes | Lets the user confirm completion of the Disability Confident section in their application. |
| `ApplyApprenticeship.EditJob` | `apply/{applicationId}/jobs/{jobId}` | Yes | Lets the applicant edit the details of a past or current job on their application. |
| `ApplyApprenticeship.EditTrainingCourse` | `apply/{applicationId}/trainingcourses/{trainingCourseId}` | Yes | Lets the applicant edit details of a previously added training course. |
| `ApplyApprenticeship.EditVolunteeringAndWorkExperience` | `apply/{applicationId}/volunteering-and-work-experience/{volunteeringWorkExperienceId}` | Yes | Lets the applicant edit a volunteering or work experience entry in their application. |
| `ApplyApprenticeship.EmploymentLocationsSummary` | `apply/{applicationId:guid}/employmentLocations/summary` | Yes | Allows the applicant to confirm if they have completed the employment locations section. |
| `ApplyApprenticeship.EqualityQuestions.EditEqualityQuestions` | `equality-questions/edit` | Yes | Starts an edit flow for equality questions, loading answers for editing. |
| `ApplyApprenticeship.EqualityQuestions.EqualityFlowEthnicGroup` | `equality-questions/ethnic-group` | Yes | Lets the applicant select their ethnic group. |
| `ApplyApprenticeship.EqualityQuestions.EqualityFlowEthnicSubGroupAsian` | `equality-questions/ethnic-group/asian` | Yes | Lets the applicant select their Asian or Asian British ethnic sub-group, or describe their background. |
| `ApplyApprenticeship.EqualityQuestions.EqualityFlowEthnicSubGroupBlack` | `equality-questions/ethnic-group/black` | Yes | Lets the applicant specify which Black, African, Caribbean or Black British background best describes them. |
| `ApplyApprenticeship.EqualityQuestions.EqualityFlowEthnicSubGroupMixed` | `equality-questions/ethnic-group/mixed` | Yes | Lets the applicant specify which mixed or multiple ethnic groups background best describes them. |
| `ApplyApprenticeship.EqualityQuestions.EqualityFlowEthnicSubGroupOther` | `equality-questions/ethnic-group/other` | Yes | Lets the applicant specify which other ethnic group background best describes them. |
| `ApplyApprenticeship.EqualityQuestions.EqualityFlowEthnicSubGroupWhite` | `equality-questions/ethnic-group/white` | Yes | Lets the applicant specify which White background best describes them. |
| `ApplyApprenticeship.EqualityQuestions.EqualityFlowGender` | `equality-questions/gender` | Yes | Lets the applicant specify their sex and whether their gender identity matches their sex at birth. |
| `ApplyApprenticeship.EqualityQuestions.EqualityFlowSummary` | `equality-questions/summary` | Yes | Shows a summary of the applicant's equality questions answers. |
| `ApplyApprenticeship.InterviewAdjustments` | `apply/{applicationId}/interview-adjustments` | Yes | Lets the user request support or adjustments for an interview. |
| `ApplyApprenticeship.InterviewAdjustmentsSummary` | `apply/{applicationId}/interview-adjustments/summary` | Yes | Lets the user confirm if they have completed the interview adjustments section. |
| `ApplyApprenticeship.Jobs` | `apply/{applicationId}/jobs` | Yes | Shows the applicant's work history and asks if they want to add jobs or mark the section as complete. |
| `ApplyApprenticeship.Preview` | `applications/{applicationId}/preview` | Yes | Allows the applicant to review and submit their completed application. |
| `ApplyApprenticeship.Qualifications` | `apply/{applicationId}/qualifications` | Yes | Lets the user review qualifications and choose to add more or mark the section as complete. |
| `ApplyApprenticeship.SkillsAndStrengths` | `apply/{applicationId}/skillsandstrengths/` | Yes | Lets the applicant describe their skills and strengths and mark the section as complete. |
| `ApplyApprenticeship.TrainingCourses` | `apply/{applicationId}/training-courses/` | Yes | Lets the applicant view and manage their list of training courses in the application. |
| `ApplyApprenticeship.VolunteeringAndWorkExperience` | `apply/{applicationId}/volunteering-and-work-experience` | Yes | Asks the applicant if they want to add volunteering or work experience to their application. |
| `ApplyApprenticeship.VolunteeringAndWorkExperienceSummary` | `apply/{applicationId}/volunteering-and-work-experience/summary` | Yes | Shows a summary of volunteering and work experience entries, lets the applicant confirm completion. |
| `ApplyApprenticeship.WhatInterestsYou` | `apply/{applicationId}/what-interests-you` | Yes | Lets the applicant describe their interest in the apprenticeship and mark the section as complete. |
| `BrowseByInterests` | `browse-by-interests` | Unknown | Lets the user choose job categories of interest to browse relevant apprenticeships. |
| `ConfirmAccountDelete` | `confirm-account-deletion` | Yes | Lets the user confirm they want to delete their account. |
| `ConfirmAccountDetails` | `create-account/check-answers` | Yes | Lets the user check and confirm their account details during account creation. |
| `ConfirmDeleteSavedSearch` | `saved-searches/{savedSearchId}/delete` | Yes | Lets the user confirm deletion of a saved search. |
| `Cookies` | `Cookies` | No | Allows the user to configure their consent for functional and analytics cookies. |
| `CreateAccount` | `create-account` | Yes | Starts the process of creating a new user account. |
| `DateOfBirth` | `date-of-birth` | Yes | Lets the user view or update their date of birth. |
| `DeleteSavedSearch` | `saved-searches/{savedSearchId}/delete` | Yes | Deletes a saved search after the user confirms. |
| `DeleteSavedVacancy` | `saved-vacancies/{vacancyReference}/delete` | Yes | Deletes a saved vacancy for the user. |
| `DeleteSavedVacancyFromDetailsPage` | `vacancy/delete/{vacancyId}` | Yes | Removes a saved vacancy from the user's list. |
| `DeleteSavedVacancyFromSearchResultsPage` | `search-results/delete/{vacancyId}` | Yes | Allows the user to delete a saved apprenticeship vacancy from their search results. |
| `Email` | `email` | Yes | Displays or manages the user's email address. |
| `EnterAddressManually` | `enter-address` | Yes | Allows the user to manually enter their address. |
| `FinishAccountSetup` | `finish-account-setup` | Yes | Informs the user how to complete setting up their account. |
| `GetHelp` | `get-help` | No | Provides help or support information to the user. |
| `GetSavedSearchesUnsubscribe` | `saved-searches/unsubscribe` | Unknown | Shows confirmation for unsubscribing from a saved search. |
| `Location` | `location` | Unknown | Lets the user select their search location or choose a national search for apprenticeship vacancies. |
| `Locations.LocationsBySearch` | — | Unknown | Returns location search results as data. |
| `MapSearchResults` | `map-search-results` | Unknown | Shows apprenticeship search results on a map. |
| `NotificationPreferences` | `notification-preferences` | Yes | Lets the user choose whether to get reminders about unfinished applications. |
| `PhoneNumber` | `phone-number` | Yes | Lets the user enter their telephone number. |
| `PostSavedSearchesUnsubscribe` | `saved-searches/unsubscribe` | Unknown | Handles the user's request to unsubscribe from a saved search. |
| `PostcodeAddress` | `postcode-address` | Yes | Lets the user enter their UK postcode to find their address. |
| `SaveSearch` | `apprenticeships/save-search` | Yes | Lets the user save their apprenticeship search criteria. |
| `SaveVacancyFromDetailsPage` | `vacancy/save/{vacancyId}` | Yes | Lets the user save a vacancy to their account from its details page. |
| `SaveVacancyFromSearchResultsPage` | `search-results/save/{vacancyId}` | Yes | Lets the user save an apprenticeship vacancy from the search results. |
| `SavedSearches` | `saved-searches` | Yes | Shows the user's list of saved searches. |
| `SavedVacancies` | `saved-vacancies` | Yes | Displays the user's saved vacancies and allows sorting. |
| `SearchResults` | `apprenticeships` | Unknown | Displays the list of apprenticeship vacancies based on the user's search criteria. |
| `SelectAddress` | `select-address` | Yes | Lets the user select their address from a list after entering a postcode. |
| `ServiceStartDefault` | — | Unknown | Lets the user start an apprenticeship search by entering basic search information. |
| `Settings` | `settings` | Yes | Displays and allows changes to the user's account settings. |
| `SignIn` | `signin` | Yes | Signs the user into their account. |
| `SignOut` | `signout` | Unknown | Signs the user out of their account. |
| `TermsAndConditions` | `terms-and-conditions` | No | Displays the service's terms and conditions to the user. |
| `UnsubscribeSavedSearchComplete` | `saved-searches/unsubscribe-complete` | Unknown | Shows completion message for unsubscribing from a saved search. |
| `UserName` | `user-name` | Yes | Lets the user enter their first and last name. |
| `Vacancies` | `apprenticeship/{vacancyReference}` | Unknown | Shows details about a specific apprenticeship vacancy and allows actions such as applying or saving. |

## Form fields

Field definitions only: no values a user enters are recorded.

### `AccountDelete`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Email` | text | Your email address | — | required; must match the user's account email address | — |

### `Applications.WithdrawApplication`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `WithdrawApplication` | radios | Do you want to withdraw this application? | — | — | Yes, No |

### `ApplyApprenticeship.AddAdditionalQuestion`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `AdditionalQuestionAnswer` | textarea | — | — | required; at most 300 words; must use valid free text characters | — |
| `IsSectionCompleted` | radios | Have you completed this section? | — | required | Yes, I’ve completed this section, No, I’ll come back to it later (saves your answer) |

### `ApplyApprenticeship.AddEmploymentLocations`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SelectedAddressIds` | checkboxes | Where do you want to apply for? | — | required; must select at least one address | — |

### `ApplyApprenticeship.AddJob`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `JobTitle` | text | Job title | — | required; must use valid free text characters | — |
| `EmployerName` | text | Company | — | required; must use valid free text characters | — |
| `JobDescription` | textarea | Responsibilities | — | required; at most 100 words; must use valid free text characters | — |
| `IsCurrentRole` | radios | Is this your current job? | — | required | Yes, No |

### `ApplyApprenticeship.AddQualification`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `subjects[0][name]` | select | — | — | required; must contain valid free text characters | — |
| `subjects[0][level]` | select | — | — | required when level must be shown; must not be 'select'; must contain valid free text characters | Select a level |
| `subjects[0][AdditionalInformation]` | text | — | — | required when should display additional information; at most 500 characters; must contain valid free text characters | — |
| `subjects[0][grade]` | text | — | — | required in some cases; must contain valid free text characters | — |
| `subjects[0][IsPredicted]` | checkboxes | — | — | — | Predicted grade |

### `ApplyApprenticeship.AddQualificationSelectType`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `QualificationReferenceId` | radios | — | — | required | — |

### `ApplyApprenticeship.AddTrainingCourse`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `CourseName` | text | Course name | — | Required; must be valid free text characters. | — |
| `YearAchieved` | text | Year | — | Required; must be a 4-digit year; must not be in the future. | — |

### `ApplyApprenticeship.AddVolunteeringAndWorkExperience`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `CompanyName` | text | Company or organisation | — | required; must use valid free text characters | — |
| `Description` | textarea | What you did | — | required; must use valid free text characters; at most 100 words | — |
| `IsCurrentRole` | radios | Are you still doing this volunteering or work experience? | — | required | Yes, No |

### `ApplyApprenticeship.ApplicationSubmitted`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `AnswerEqualityQuestions` | radios | Do you want to answer the equality questions? | — | required | Yes, answer the equality questions (4 questions), No, don't answer the equality questions |

### `ApplyApprenticeship.DisabilityConfident`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `ApplyUnderDisabilityConfidentScheme` | radios | Do you want to apply under the Disability Confident scheme? | — | required | Yes, No |

### `ApplyApprenticeship.DisabilityConfidentConfirmation`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `IsSectionCompleted` | radios | Have you completed this section? | — | required | Yes, I've completed this section, No, I'll come back to it later |

### `ApplyApprenticeship.EditJob`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `JobTitle` | text | Job title | — | required; must use valid free text characters | — |
| `EmployerName` | text | Company | — | required; must use valid free text characters | — |
| `JobDescription` | textarea | Responsibilities | — | required; at most 100 words; must use valid free text characters | — |
| `IsCurrentRole` | radios | Is this your current job? | — | required | Yes, No |

### `ApplyApprenticeship.EditTrainingCourse`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `CourseName` | text | Course name | — | Required; must be valid free text characters. | — |
| `YearAchieved` | text | Year | — | Required; must be a 4-digit year; must not be in the future. | — |

### `ApplyApprenticeship.EditVolunteeringAndWorkExperience`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `CompanyName` | text | Company or organisation | — | required; must use valid free text characters | — |
| `Description` | textarea | What you did | — | required; must use valid free text characters; at most 100 words | — |
| `IsCurrentRole` | radios | Are you still doing this volunteering or work experience? | — | required | Yes, No |

### `ApplyApprenticeship.EmploymentLocationsSummary`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `IsSectionCompleted` | radios | Have you completed this section? | — | required; must select if section is completed | Yes, I've completed this section, No, I'll come back to it later |

### `ApplyApprenticeship.EqualityQuestions.EqualityFlowEthnicGroup`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `EthnicGroup` | radios | Select your ethnic group | — | required; must select an ethnic group | White, Mixed or multiple ethnic groups, Asian or Asian British, Black, African, Caribbean or Black British, Other ethnic group, Prefer not to say |

### `ApplyApprenticeship.EqualityQuestions.EqualityFlowEthnicSubGroupAsian`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `EthnicSubGroup` | radios | Which of the following best describes your Asian or Asian British background? | — | required; must select an Asian or Asian British background | Indian, Pakistani, Bangladeshi, Chinese, Any other Asian background, Prefer not to say |
| `OtherEthnicSubGroupAnswer` | text | How would you describe your background? (optional) | — | must use valid free text characters | — |

### `ApplyApprenticeship.EqualityQuestions.EqualityFlowEthnicSubGroupBlack`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `EthnicSubGroup` | radios | Which of the following best describes your Black, African, Caribbean or Black British background? | — | required; must not be null or empty | African, Caribbean, Any other Black, African or Caribbean background, Prefer not to say |
| `OtherEthnicSubGroupAnswer` | text | How would you describe your background? (optional) | — | must use valid free-text characters | — |

### `ApplyApprenticeship.EqualityQuestions.EqualityFlowEthnicSubGroupMixed`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `EthnicSubGroup` | radios | Which of the following best describes your mixed or multiple ethnic groups background? | — | required; must not be null or empty | White and Black Caribbean, White and Black African, White and Asian, Any other mixed or multiple ethnic background, Prefer not to say |
| `OtherEthnicSubGroupAnswer` | text | How would you describe your background? (optional) | — | must use valid free-text characters | — |

### `ApplyApprenticeship.EqualityQuestions.EqualityFlowEthnicSubGroupOther`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `EthnicSubGroup` | radios | Which of the following best describes your background? | — | required; must not be null or empty | Arab, Any other ethnic group, Prefer not to say |
| `OtherEthnicSubGroupAnswer` | text | How would you describe your background? (optional) | — | must use valid free-text characters | — |

### `ApplyApprenticeship.EqualityQuestions.EqualityFlowEthnicSubGroupWhite`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `EthnicSubGroup` | radios | Which of the following best describes your White background? | — | required; must not be null or empty | English, Welsh, Scottish, Northern Irish or British, Irish, Gypsy or Irish Traveller, Any other White background, Prefer not to say |
| `OtherEthnicSubGroupAnswer` | text | How would you describe your background? (optional) | — | must use valid free-text characters | — |

### `ApplyApprenticeship.EqualityQuestions.EqualityFlowGender`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Sex` | radios | What is your sex? | — | required; must not be null or empty | Female, Male, Prefer not to say |
| `IsGenderIdentifySameSexAtBirth` | radios | Is the gender you identify with the same as your sex registered at birth? | — | required; must not be null or empty | Yes, No, Prefer not to say |

### `ApplyApprenticeship.InterviewAdjustments`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `DoYouWantInterviewAdjustments` | radios | Do you want to request support at an interview? | — | required | Yes, No, I don't need support or I'll discuss it if I get an interview |
| `InterviewAdjustmentsDescription` | textarea | Interview support request | — | required when 'DoYouWantInterviewAdjustments' is true; at most 500 words; must contain valid free text characters | — |

### `ApplyApprenticeship.InterviewAdjustmentsSummary`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `IsSectionCompleted` | radios | Have you completed this section? | — | required | Yes, I've completed this section, No, I'll come back to it later |

### `ApplyApprenticeship.Jobs`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `IsSectionCompleted` | radios | Have you completed this section? | — | required when jobs are present | Yes, I’ve completed this section, No, I’ll come back to it later |
| `DoYouWantToAddAnyJobs` | radios | Do you want to add any jobs? | — | required when no jobs are present | Yes, No |

### `ApplyApprenticeship.Preview`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `IsConsentProvided` | checkboxes | Submit your application | — | — | I understand that I won't be able to make any changes after I submit my application |

### `ApplyApprenticeship.Qualifications`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `IsSectionCompleted` | radios | Have you completed this section? | — | required when qualifications are shown | Yes, I’ve completed this section, No, I’ll come back to it later |
| `DoYouWantToAddAnyQualifications` | radios | Do you want to add any qualifications? | — | required when qualifications are not shown | Yes, No |

### `ApplyApprenticeship.SkillsAndStrengths`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SkillsAndStrengths` | textarea | Your skills and strengths | — | Required when 'IsSectionComplete' is true; must be valid free text characters; at most 300 words. | — |
| `IsSectionComplete` | radios | Have you completed this section? | — | Required unless auto-save is used. | Yes, I've completed this section, No, I'll come back to it later (saves your answer) |

### `ApplyApprenticeship.TrainingCourses`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `IsSectionComplete` | radios | Have you completed this section? | — | Required when any training course is achieved. | Yes, I've completed this section, No, I'll come back to it later |
| `DoYouWantToAddAnyTrainingCourses` | radios | Do you want to add any training courses? | — | Required when no training course is achieved. | Yes, No |

### `ApplyApprenticeship.VolunteeringAndWorkExperience`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `DoYouWantToAddAnyVolunteeringOrWorkExperience` | radios | Do you want to add any volunteering or work experience? | — | required | Yes, No |

### `ApplyApprenticeship.VolunteeringAndWorkExperienceSummary`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `IsSectionCompleted` | radios | Have you completed this section? | — | required | Yes, I’ve completed this section, No, I’ll come back to it later |

### `ApplyApprenticeship.WhatInterestsYou`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `AnswerText` | textarea | Your interest in this apprenticeship | — | required when IsSectionCompleted is true; must be 300 words or less; must use valid free text characters | — |
| `IsSectionCompleted` | radios | Have you completed this section? | — | required unless autosave is true | Yes, I’ve completed this section, No, I’ll come back to it later (saves your answer) |

### `BrowseByInterests`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SelectedRouteIds` | checkboxes | — | — | required; must select at least one job category | — |

### `Cookies`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `ConsentFunctionalCookie` | radios | Do you want to accept functional cookies? | — | — | Yes, No |
| `ConsentAnalyticsCookie` | radios | Do you want to accept analytics cookies? | — | — | Yes, No |

### `EnterAddressManually`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `AddressLine1` | text | Address line 1 | Yes | required | — |
| `AddressLine2` | text | Address line 2 (optional) | — | — | — |
| `TownOrCity` | text | Town or city | — | — | — |
| `County` | text | County (optional) | — | — | — |
| `Postcode` | text | Postcode | Yes | required | — |

### `Location`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `NationalSearch` | radios | Question 2 of 2 Where would you like to search? | — | required; must select a search location | Enter a city or postcode, Search across all of England |
| `SearchTerm` | text | City or postcode | — | — | — |
| `Distance` | select | Within | — | — | 2 miles, 5 miles, 10 miles, 15 miles, 20 miles, 30 miles, 40 miles |

### `NotificationPreferences`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `UnfinishedApplicationReminders` | radios | Do you want to get reminders about unfinished applications? | — | required | Yes, No |

### `PhoneNumber`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `PhoneNumber` | text | Telephone number | — | required; must match telephone number format | — |

### `PostcodeAddress`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Postcode` | text | UK postcode | — | required; at most 10 characters; must contain only letters, numbers, and spaces | — |

### `SavedVacancies`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SortOrder` | select | — | — | — | — |

### `SearchResults`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SearchTerm` | text | What | — | — | — |
| `location` | text | Where | — | — | — |
| `distance` | select | — | — | — | 2 miles, 5 miles, 10 miles, 15 miles, 20 miles, 30 miles, 40 miles, across England |
| `ExcludeNational` | checkboxes | Hide companies recruiting nationally | — | — | Hide companies recruiting nationally |
| `DisabilityConfident` | checkboxes | Only show Disability Confident companies | — | — | Only show Disability Confident companies |
| `sort` | select | — | — | — | Distance, New, Closing soon, Wage, Start date |
| `QueryStringParameterName` | checkboxes | — | — | — | — |

### `SelectAddress`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SelectedAddress` | select | Select an address from the list | — | required; must not be 'choose' | Select address |

### `ServiceStartDefault`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `WhatSearchTerm` | text | What | — | — | — |
| `WhereSearchTerm` | text | Where | — | — | — |

### `UserName`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `FirstName` | text | First name | — | required; must use valid free text characters | — |
| `LastName` | text | Last name | — | required; must use valid free text characters | — |

### `Vacancies`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `directions-postcode` | text | Postcode | — | — | — |
| `directions-location` | select | Select location | — | — | — |
| `directions-travelMode` | select | Select a method of travelling | — | — | Car, Cycling, Walking, Public transport |

