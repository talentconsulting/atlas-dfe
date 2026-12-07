# User journeys: SkillsFundingAgency/das-findapprenticeship-web

Generated from `main/src`: 83 pages, 222 transitions, 10 journeys. 🔒 means sign-in is required. Dotted arrows return to a hub.

## Search for Apprenticeship Vacancies

A user searches for apprenticeship opportunities using search filters or by interests, and views the results or vacancy details.

```mermaid
flowchart LR
  p0["ServiceStartDefault"] -->|"after successful location search"| p1["SearchResults"]
  p1["SearchResults"] --> p2["Vacancies"]
```

## Apply for an Apprenticeship

A user completes and submits an apprenticeship application, including all required sections.

Complete the sections in any order, returning to the hub.

```mermaid
flowchart LR
  p0["ViewApplications 🔒"] --> p1["Apply 🔒"]
  p1["Apply 🔒"] --> p2["Qualifications 🔒"]
  p2["Qualifications 🔒"] -.-> p1["Apply 🔒"]
  p1["Apply 🔒"] --> p3["TrainingCourses 🔒"]
  p3["TrainingCourses 🔒"] -.->|"after marking section complete or selecting not to add any training courses"| p1["Apply 🔒"]
  p1["Apply 🔒"] --> p4["Jobs 🔒"]
  p4["Jobs 🔒"] -.-> p1["Apply 🔒"]
  p1["Apply 🔒"] --> p5["VolunteeringAndWorkExperience 🔒"]
  p5["VolunteeringAndWorkExperience 🔒"] -.->|"when user does not want to add any volunteering or work experience"| p1["Apply 🔒"]
  p1["Apply 🔒"] --> p6["SkillsAndStrengths 🔒"]
  p6["SkillsAndStrengths 🔒"] -.-> p1["Apply 🔒"]
  p1["Apply 🔒"] --> p7["WhatInterestsYou 🔒"]
  p7["WhatInterestsYou 🔒"] -.-> p1["Apply 🔒"]
  p1["Apply 🔒"] --> p8["AddAdditionalQuestion 🔒"]
  p8["AddAdditionalQuestion 🔒"] -.-> p1["Apply 🔒"]
  p1["Apply 🔒"] --> p9["InterviewAdjustments 🔒"]
  p9["InterviewAdjustments 🔒"] -.-> p1["Apply 🔒"]
  p1["Apply 🔒"] --> p10["DisabilityConfident 🔒"]
  p10["DisabilityConfident 🔒"] -.-> p1["Apply 🔒"]
  p1["Apply 🔒"] --> p11["AddEmploymentLocations 🔒"]
  p11["AddEmploymentLocations 🔒"] -.-> p1["Apply 🔒"]
  p1["Apply 🔒"] --> p12["Preview 🔒"]
  p12["Preview 🔒"] -->|"after submitting the application"| p13["ApplicationSubmitted 🔒"]
```

## Answer Equality Questions After Application

After submitting an application, the user is offered to answer equality questions as part of the process.

```mermaid
flowchart LR
  p0["ApplicationSubmitted 🔒"] -->|"if the user chooses to answer equality questions"| p1["EqualityFlowGender 🔒"]
  p1["EqualityFlowGender 🔒"] -->|"if editing the answers (when IsEdit is true)"| p2["EqualityFlowSummary 🔒"]
```

## Manage Account Settings and Preferences

A signed-in user manages their settings, notifications, contact information, and begins the account deletion process if desired.

Complete the sections in any order, returning to the hub.

```mermaid
flowchart LR
  p0["Settings 🔒"] --> p1["SavedSearches 🔒"]
  p1["SavedSearches 🔒"] -.-> p0["Settings 🔒"]
  p0["Settings 🔒"] --> p2["UserName 🔒"]
  p0["Settings 🔒"] --> p3["DateOfBirth 🔒"]
  p0["Settings 🔒"] --> p4["PostcodeAddress 🔒"]
  p0["Settings 🔒"] --> p5["EnterAddressManually 🔒"]
  p0["Settings 🔒"] --> p6["PhoneNumber 🔒"]
  p0["Settings 🔒"] --> p7["Email 🔒"]
  p0["Settings 🔒"] --> p8["EditEqualityQuestions 🔒"]
  p0["Settings 🔒"] --> p9["NotificationPreferences 🔒"]
  p0["Settings 🔒"] --> p10["ConfirmAccountDelete 🔒"]
  p10["ConfirmAccountDelete 🔒"] -.-> p0["Settings 🔒"]
```

## Delete User Account

A user proceeds through confirmation and withdrawal of applications to delete their account.

```mermaid
flowchart LR
  p0["Settings 🔒"] --> p1["ConfirmAccountDelete 🔒"]
  p1["ConfirmAccountDelete 🔒"] --> p2["AccountDeleteWithDrawApplication 🔒"]
  p2["AccountDeleteWithDrawApplication 🔒"] --> p3["AccountDelete 🔒"]
```

## Delete an Apprenticeship Application

A signed-in user deletes one of their apprenticeship applications.

```mermaid
flowchart LR
  p0["ViewApplications 🔒"] --> p1["DeleteApplication 🔒"]
  p1["DeleteApplication 🔒"] --> p0["ViewApplications 🔒"]
```

## Withdraw an Apprenticeship Application

A user withdraws a submitted apprenticeship application.

```mermaid
flowchart LR
  p0["ViewApplications 🔒"] --> p1["WithdrawApplication 🔒"]
  p1["WithdrawApplication 🔒"] --> p0["ViewApplications 🔒"]
```

## Search and Save Apprenticeships

A user browses, searches, and saves an apprenticeship vacancy for later viewing.

```mermaid
flowchart LR
  p0["ServiceStartDefault"] -->|"after successful location search"| p1["SearchResults"]
  p1["SearchResults"] -->|"after submitting save vacancy"| p2["SaveVacancyFromSearchResultsPage 🔒"]
  p2["SaveVacancyFromSearchResultsPage 🔒"] --> p1["SearchResults"]
```

## Manage Saved Apprenticeship Vacancies

A user deletes apprenticeship vacancies from their saved vacancies list.

```mermaid
flowchart LR
  p0["SavedVacancies 🔒"] --> p1["DeleteSavedVacancy 🔒"]
  p1["DeleteSavedVacancy 🔒"] -->|"after deleting a saved vacancy"| p0["SavedVacancies 🔒"]
```

## Manage Saved Searches

A user deletes an apprenticeship saved search from their saved searches list.

```mermaid
flowchart LR
  p0["SavedSearches 🔒"] --> p1["ConfirmDeleteSavedSearch 🔒"]
  p1["ConfirmDeleteSavedSearch 🔒"] --> p0["SavedSearches 🔒"]
```

## Pages

| Page | Route | Sign-in | Purpose |
| --- | --- | --- | --- |
| `AccountDelete` | `account-delete` | Yes | Lets the user delete their account by confirming their email address. |
| `AccountDeleteWithDrawApplication` | `account-deletion-withdraw-applications` | Yes | Lets the user withdraw applications before account deletion. |
| `AccountUnavailable` | `account-unavailable` | Yes | Tells the user their account is unavailable. |
| `Applications.DeleteApplication` | `applications/{applicationId}/delete`, `applications/{applicationId:guid}/delete` | Yes | Lets the user confirm and delete an apprenticeship application. |
| `Applications.ViewApplication` | `applications/{applicationId}/view` | Yes | Shows the details of a specific apprenticeship application. |
| `Applications.ViewApplications` | `applications` | Yes | Shows a list of all apprenticeship applications for the candidate. |
| `Applications.WithdrawApplication` | `applications/{applicationId:guid}/withdraw`, `applications/{applicationId}/withdraw` | Yes | Lets the user indicate if they want to withdraw an apprenticeship application. |
| `Apply` | `applications/{applicationId}` | Yes | Shows a summary of the apprenticeship application and provides access to individual sections. |
| `ApplyApprenticeship.AddAdditionalQuestion` | `apply/{applicationId}/additional-question/{additionalQuestion}/{additionalQuestionId}` | Yes | Lets the user answer an additional question as part of their apprenticeship application. |
| `ApplyApprenticeship.AddEmploymentLocations` | `apply/{applicationId:guid}/employmentLocations` | Yes | Lets the applicant select where they want to apply for employment locations. |
| `ApplyApprenticeship.AddJob` | `apply/{applicationId}/jobs/add` | Yes | Allows the applicant to add a job to their work history. |
| `ApplyApprenticeship.AddQualification` | `apply/{applicationId}/qualifications/{qualificationReferenceId}/modify` | Yes | Allows the user to enter or modify details for a specific qualification. |
| `ApplyApprenticeship.AddQualificationSelectType` | `apply/{applicationId}/qualifications/add/select-type` | Yes | Lets the user select the type of qualification they want to add. |
| `ApplyApprenticeship.AddTrainingCourse` | `apply/{applicationId}/trainingcourses/add` | Yes | Lets the applicant add a new training course to their application. |
| `ApplyApprenticeship.AddVolunteeringAndWorkExperience` | `apply/{applicationId}/volunteering-and-work-experience/add` | Yes | Allows the candidate to add details about volunteering or work experience to their application. |
| `ApplyApprenticeship.ApplicationSubmitted` | `applications/{applicationId}/application-submitted` | Yes | Lets the user confirm if they want to answer equality questions after submitting their application. |
| `ApplyApprenticeship.DeleteJob` | `apply/{applicationId}/jobs/{jobId}/delete` | Yes | Lets the applicant confirm the deletion of a job from their work history. |
| `ApplyApprenticeship.DeleteQualifications` | `apply/{applicationId}/qualifications/delete/{qualificationReferenceId}` | Yes | Lets the user delete a selected qualification. |
| `ApplyApprenticeship.DeleteTrainingCourse` | `apply/{applicationId}/trainingcourses/{trainingCourseId}/delete` | Yes | Lets the applicant confirm deletion of a training course from their application. |
| `ApplyApprenticeship.DeleteVolunteeringOrWorkExperience` | `apply/{applicationId}/volunteering-and-work-experience/{volunteeringWorkExperienceId}/delete` | Yes | Lets the applicant confirm deletion of a volunteering or work experience item from their application. |
| `ApplyApprenticeship.DisabilityConfident` | `apply/{applicationId}/disability-confident` | Yes | Lets the user indicate if they want to apply under the Disability Confident scheme. |
| `ApplyApprenticeship.DisabilityConfidentConfirmation` | `apply/{applicationId}/disability-confident/confirm` | Yes | Lets the user confirm completion of the Disability Confident scheme section. |
| `ApplyApprenticeship.EditJob` | `apply/{applicationId}/jobs/{jobId}` | Yes | Allows the applicant to edit the details of a job in their work history. |
| `ApplyApprenticeship.EditTrainingCourse` | `apply/{applicationId}/trainingcourses/{trainingCourseId}` | Yes | Lets the applicant edit an existing training course in their application. |
| `ApplyApprenticeship.EditVolunteeringAndWorkExperience` | `apply/{applicationId}/volunteering-and-work-experience/{volunteeringWorkExperienceId}` | Yes | Enables the candidate to edit existing volunteering or work experience information in their application. |
| `ApplyApprenticeship.EmploymentLocationsSummary` | `apply/{applicationId:guid}/employmentLocations/summary` | Yes | Lets the applicant review their selected employment locations and confirm if the section is completed. |
| `ApplyApprenticeship.EqualityQuestions.EditEqualityQuestions` | `equality-questions/edit` | Yes | Begins editing the applicant's equality questions answers. |
| `ApplyApprenticeship.EqualityQuestions.EqualityFlowEthnicGroup` | `equality-questions/ethnic-group` | Yes | Lets the applicant select their ethnic group for equality monitoring purposes. |
| `ApplyApprenticeship.EqualityQuestions.EqualityFlowEthnicSubGroupAsian` | `equality-questions/ethnic-group/asian` | Yes | Lets the applicant specify which Asian or Asian British background best describes them, or provide another answer. |
| `ApplyApprenticeship.EqualityQuestions.EqualityFlowEthnicSubGroupBlack` | `equality-questions/ethnic-group/black` | Yes | Lets the applicant specify their Black, African, Caribbean or Black British ethnic background. |
| `ApplyApprenticeship.EqualityQuestions.EqualityFlowEthnicSubGroupMixed` | `equality-questions/ethnic-group/mixed` | Yes | Lets the applicant specify their mixed or multiple ethnic groups background. |
| `ApplyApprenticeship.EqualityQuestions.EqualityFlowEthnicSubGroupOther` | `equality-questions/ethnic-group/other` | Yes | Lets the applicant specify their ethnic background if not listed elsewhere. |
| `ApplyApprenticeship.EqualityQuestions.EqualityFlowEthnicSubGroupWhite` | `equality-questions/ethnic-group/white` | Yes | Lets the applicant specify their White ethnic background. |
| `ApplyApprenticeship.EqualityQuestions.EqualityFlowGender` | `equality-questions/gender` | Yes | Lets the applicant specify their sex and whether their gender identity matches the sex registered at birth. |
| `ApplyApprenticeship.EqualityQuestions.EqualityFlowSummary` | `equality-questions/summary` | Yes | Shows a summary of the applicant's equality questions answers. |
| `ApplyApprenticeship.InterviewAdjustments` | `apply/{applicationId}/interview-adjustments` | Yes | Allows the user to request support at an interview and provide details for that support. |
| `ApplyApprenticeship.InterviewAdjustmentsSummary` | `apply/{applicationId}/interview-adjustments/summary` | Yes | Lets the user confirm and mark the completion status of their interview support request section. |
| `ApplyApprenticeship.Jobs` | `apply/{applicationId}/jobs` | Yes | Lets applicants manage their work history section, decide if they want to add jobs, and mark the section complete. |
| `ApplyApprenticeship.Preview` | `applications/{applicationId}/preview` | Yes | Allows the applicant to review their completed application and provide consent to submit it. |
| `ApplyApprenticeship.Qualifications` | `apply/{applicationId}/qualifications` | Yes | Lets the user review their qualifications section, decide to add qualifications, or mark the section as completed. |
| `ApplyApprenticeship.SkillsAndStrengths` | `apply/{applicationId}/skillsandstrengths/` | Yes | Lets the applicant describe their skills and strengths, and mark the section complete. |
| `ApplyApprenticeship.TrainingCourses` | `apply/{applicationId}/training-courses/` | Yes | Displays the applicant's training courses and lets them mark the section complete or add more courses. |
| `ApplyApprenticeship.VolunteeringAndWorkExperience` | `apply/{applicationId}/volunteering-and-work-experience` | Yes | Lets the candidate choose whether to add volunteering or work experience to their application. |
| `ApplyApprenticeship.VolunteeringAndWorkExperienceSummary` | `apply/{applicationId}/volunteering-and-work-experience/summary` | Yes | Shows a summary of all volunteering and work experience entries for the application and lets the candidate mark the section as completed. |
| `ApplyApprenticeship.WhatInterestsYou` | `apply/{applicationId}/what-interests-you` | Yes | Lets the applicant describe their interest in the apprenticeship and mark the section as complete. |
| `BrowseByInterests` | `browse-by-interests` | Unknown | Lets the user choose job categories by interests for their apprenticeship search. |
| `ConfirmAccountDelete` | `confirm-account-deletion` | Yes | Lets the user confirm they want to delete their account. |
| `ConfirmAccountDetails` | `create-account/check-answers` | Yes | Lets the user review and confirm their account details before finishing setup. |
| `ConfirmDeleteSavedSearch` | `saved-searches/{savedSearchId}/delete` | Yes | Lets the user review and confirm the deletion of a saved search. |
| `Cookies` | `Cookies` | No | Lets the user manage their cookie preferences for functional and analytics cookies. |
| `CreateAccount` | `create-account` | Yes | Introduces the user to the account creation process for Find an apprenticeship. |
| `DateOfBirth` | `date-of-birth` | Yes | Lets the user view or edit their date of birth. |
| `DeleteSavedSearch` | `saved-searches/{savedSearchId}/delete` | Yes | Deletes a selected saved search for the user. |
| `DeleteSavedVacancy` | `saved-vacancies/{vacancyReference}/delete` | Yes | Deletes a saved vacancy for the user. |
| `DeleteSavedVacancyFromDetailsPage` | `vacancy/delete/{vacancyId}` | Yes | Removes a saved apprenticeship vacancy from the user's saved list. |
| `DeleteSavedVacancyFromSearchResultsPage` | `search-results/delete/{vacancyId}` | Yes | Lets the user delete a saved apprenticeship vacancy from their search results. |
| `Email` | `email` | Yes | Displays or edits the user's email address. |
| `EnterAddressManually` | `enter-address` | Yes | Allows the user to manually enter their address details. |
| `FinishAccountSetup` | `finish-account-setup` | Yes | Informs the user that their account setup is finished. |
| `GetHelp` | `get-help` | No | Provides users with access to help and support information. |
| `GetSavedSearchesUnsubscribe` | `saved-searches/unsubscribe` | Unknown | Lets the user view the unsubscribe confirmation for a saved search. |
| `Location` | `location` | Unknown | Lets the user specify the location for their apprenticeship search. |
| `Locations.LocationsBySearch` | — | Unknown | Returns a list of locations based on a user's search term. |
| `MapSearchResults` | `map-search-results` | Unknown | Shows apprenticeship vacancies on a map based on search criteria. |
| `NotificationPreferences` | `notification-preferences` | Yes | Lets the user choose if they want reminders about unfinished applications. |
| `PhoneNumber` | `phone-number` | Yes | Lets the user enter a telephone number. |
| `PostSavedSearchesUnsubscribe` | `saved-searches/unsubscribe` | Unknown | Processes the unsubscribe action for a saved search. |
| `PostcodeAddress` | `postcode-address` | Yes | Lets the user enter a UK postcode to search for their address. |
| `SaveSearch` | `apprenticeships/save-search` | Yes | Lets the user save their current apprenticeship search criteria. |
| `SaveVacancyFromDetailsPage` | `vacancy/save/{vacancyId}` | Yes | Saves an apprenticeship vacancy to the user's saved vacancies. |
| `SaveVacancyFromSearchResultsPage` | `search-results/save/{vacancyId}` | Yes | Lets the user save an apprenticeship vacancy from search results. |
| `SavedSearches` | `saved-searches` | Yes | Shows the user's list of saved searches. |
| `SavedVacancies` | `saved-vacancies` | Yes | Shows the user's list of saved vacancies and lets them sort the list. |
| `SearchResults` | `apprenticeships` | Unknown | Displays apprenticeship vacancy search results with filters and sorting. |
| `SelectAddress` | `select-address` | Yes | Lets the user select an address from a list found by their postcode. |
| `ServiceStartDefault` | — | Unknown | Welcomes the user and allows them to start searching for apprenticeships. |
| `Settings` | `settings` | Yes | Shows and allows editing of the user's account settings and preferences. |
| `SignIn` | `signin` | Yes | Lets the user sign in to their account. |
| `SignOut` | `signout` | Unknown | Signs the user out of their account. |
| `TermsAndConditions` | `terms-and-conditions` | No | Displays the terms and conditions for the service. |
| `UnsubscribeSavedSearchComplete` | `saved-searches/unsubscribe-complete` | Unknown | Shows confirmation that a saved search has been unsubscribed. |
| `UserName` | `user-name` | Yes | Lets the user enter their first and last name. |
| `Vacancies` | `apprenticeship/{vacancyReference}` | Unknown | Displays details of a specific apprenticeship vacancy, including travel directions and options. |

## Form fields

Field definitions only: no values a user enters are recorded.

### `AccountDelete`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Email` | text | Your email address | — | required; must match the user's registered email address | — |

### `Applications.WithdrawApplication`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `WithdrawApplication` | radios | Do you want to withdraw this application? | — | — | Yes, No |

### `ApplyApprenticeship.AddAdditionalQuestion`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `AdditionalQuestionAnswer` | textarea | — | — | required before making section complete; at most 300 words; must contain only allowed free text characters | — |
| `IsSectionCompleted` | radios | Have you completed this section? | — | required | Yes, I’ve completed this section, No, I’ll come back to it later (saves your answer) |

### `ApplyApprenticeship.AddEmploymentLocations`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SelectedAddressIds` | checkboxes | Where do you want to apply for? | — | required; at least one address must be selected | — |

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
| `subjects[0][name]` | select | — | — | required unless deleted; must use valid free text characters; additional error messages/requirements depend on qualification type | — |
| `subjects[0][level]` | select | — | — | required when applicable; must use valid free text characters; must not be 'select' when required | Select a level |
| `subjects[0][AdditionalInformation]` | text | — | — | required when applicable; at most 500 characters; must use valid free text characters | — |
| `subjects[0][grade]` | text | — | — | required under certain conditions; must use valid free text characters | — |
| `subjects[0][IsPredicted]` | checkboxes | — | — | — | Predicted grade |

### `ApplyApprenticeship.AddQualificationSelectType`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `QualificationReferenceId` | radios | — | — | required; must not be empty | — |

### `ApplyApprenticeship.AddTrainingCourse`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `CourseName` | text | Course name | — | required; must be valid free text characters | — |
| `YearAchieved` | text | Year | — | required; must be a 4-digit year; must be a real year; must not be in the future | — |

### `ApplyApprenticeship.AddVolunteeringAndWorkExperience`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `CompanyName` | text | Company or organisation | — | required; must only contain valid free text characters | — |
| `Description` | textarea | What you did | — | required; must only contain valid free text characters; at most 100 words | — |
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
| `CourseName` | text | Course name | — | required; must be valid free text characters | — |
| `YearAchieved` | text | Year | — | required; must be a 4-digit year; must be a real year; must not be in the future | — |

### `ApplyApprenticeship.EditVolunteeringAndWorkExperience`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `CompanyName` | text | Company or organisation | — | required; must only contain valid free text characters | — |
| `Description` | textarea | What you did | — | required; must only contain valid free text characters; at most 100 words | — |
| `IsCurrentRole` | radios | Are you still doing this volunteering or work experience? | — | required | Yes, No |

### `ApplyApprenticeship.EmploymentLocationsSummary`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `IsSectionCompleted` | radios | Have you completed this section? | — | required; must be selected | Yes, I've completed this section, No, I'll come back to it later |

### `ApplyApprenticeship.EqualityQuestions.EqualityFlowEthnicGroup`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `EthnicGroup` | radios | Select your ethnic group | — | required; must select an option or 'Prefer not to say' | White, Mixed or multiple ethnic groups, Asian or Asian British, Black, African, Caribbean or Black British, Other ethnic group, Prefer not to say |

### `ApplyApprenticeship.EqualityQuestions.EqualityFlowEthnicSubGroupAsian`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `EthnicSubGroup` | radios | Which of the following best describes your Asian or Asian British background? | — | required; must select an option or 'Prefer not to say' | Indian, Pakistani, Bangladeshi, Chinese, Any other Asian background, Prefer not to say |
| `OtherEthnicSubGroupAnswer` | text | How would you describe your background? (optional) | — | must contain valid free text characters | — |

### `ApplyApprenticeship.EqualityQuestions.EqualityFlowEthnicSubGroupBlack`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `EthnicSubGroup` | radios | Which of the following best describes your Black, African, Caribbean or Black British background? | — | required; must not be empty or null | African, Caribbean, Any other Black, African or Caribbean background, Prefer not to say |
| `OtherEthnicSubGroupAnswer` | text | How would you describe your background? (optional) | — | must use only valid free text characters | — |

### `ApplyApprenticeship.EqualityQuestions.EqualityFlowEthnicSubGroupMixed`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `EthnicSubGroup` | radios | Which of the following best describes your mixed or multiple ethnic groups background? | — | required; must not be empty or null | White and Black Caribbean, White and Black African, White and Asian, Any other mixed or multiple ethnic background, Prefer not to say |
| `OtherEthnicSubGroupAnswer` | text | How would you describe your background? (optional) | — | must use only valid free text characters | — |

### `ApplyApprenticeship.EqualityQuestions.EqualityFlowEthnicSubGroupOther`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `EthnicSubGroup` | radios | Which of the following best describes your background? | — | required; must not be empty or null | Arab, Any other ethnic group, Prefer not to say |
| `OtherEthnicSubGroupAnswer` | text | How would you describe your background? (optional) | — | must use only valid free text characters | — |

### `ApplyApprenticeship.EqualityQuestions.EqualityFlowEthnicSubGroupWhite`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `EthnicSubGroup` | radios | Which of the following best describes your White background? | — | required; must not be empty or null | English, Welsh, Scottish, Northern Irish or British, Irish, Gypsy or Irish Traveller, Any other White background, Prefer not to say |
| `OtherEthnicSubGroupAnswer` | text | How would you describe your background? (optional) | — | must use only valid free text characters | — |

### `ApplyApprenticeship.EqualityQuestions.EqualityFlowGender`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Sex` | radios | What is your sex? | — | required; must not be empty or null | Female, Male, Prefer not to say |
| `IsGenderIdentifySameSexAtBirth` | radios | Is the gender you identify with the same as your sex registered at birth? | — | required; must not be empty or null | Yes, No, Prefer not to say |

### `ApplyApprenticeship.InterviewAdjustments`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `DoYouWantInterviewAdjustments` | radios | Do you want to request support at an interview? | — | required | Yes, No, I don't need support or I'll discuss it if I get an interview |
| `InterviewAdjustmentsDescription` | textarea | Interview support request | — | required if DoYouWantInterviewAdjustments is true; at most 500 words; must use valid free text characters | — |

### `ApplyApprenticeship.InterviewAdjustmentsSummary`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `IsSectionCompleted` | radios | Have you completed this section? | — | required | Yes, I've completed this section, No, I'll come back to it later |

### `ApplyApprenticeship.Jobs`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `IsSectionCompleted` | radios | Have you completed this section? | — | required when work history is shown | Yes, I’ve completed this section, No, I’ll come back to it later |
| `DoYouWantToAddAnyJobs` | radios | Do you want to add any jobs? | — | required when no work history is shown | Yes, No |

### `ApplyApprenticeship.Preview`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `IsConsentProvided` | checkboxes | Submit your application | — | — | I understand that I won't be able to make any changes after I submit my application |

### `ApplyApprenticeship.Qualifications`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `IsSectionCompleted` | radios | Have you completed this section? | — | required when ShowQualifications is true | Yes, I’ve completed this section, No, I’ll come back to it later |
| `DoYouWantToAddAnyQualifications` | radios | Do you want to add any qualifications? | — | required when ShowQualifications is false | Yes, No |

### `ApplyApprenticeship.SkillsAndStrengths`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SkillsAndStrengths` | textarea | Your skills and strengths | — | required if 'IsSectionComplete' is true; at most 300 words; must be valid free text characters | — |
| `IsSectionComplete` | radios | Have you completed this section? | — | required unless AutoSave is true | Yes, I've completed this section, No, I'll come back to it later (saves your answer) |

### `ApplyApprenticeship.TrainingCourses`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `IsSectionComplete` | radios | Have you completed this section? | — | required when training courses have been added | Yes, I've completed this section, No, I'll come back to it later |
| `DoYouWantToAddAnyTrainingCourses` | radios | Do you want to add any training courses? | — | required when no training courses have been added | Yes, No |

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
| `AnswerText` | textarea | Your interest in this apprenticeship | — | required if section is marked complete; at most 300 words; must use valid free text characters | — |
| `IsSectionCompleted` | radios | Have you completed this section? | — | required if not autosaving | Yes, I’ve completed this section, No, I’ll come back to it later (saves your answer) |

### `BrowseByInterests`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SelectedRouteIds` | checkboxes | — | — | required; at least one job category must be selected | — |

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
| `PhoneNumber` | text | Telephone number | — | required; must match UK phone number format | — |

### `PostcodeAddress`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Postcode` | text | UK postcode | — | required; at most 10 characters; must contain only letters, numbers and spaces; must be a full UK postcode | — |

### `SavedVacancies`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SortOrder` | select | — | — | — | — |

### `SearchResults`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SearchTerm` | text | What | — | — | — |
| `location` | text | Where | — | — | — |
| `distance` | select | — | — | must be one of 2, 5, 10, 15, 20, 30, 40; defaults to 10 if invalid | 2 miles, 5 miles, 10 miles, 15 miles, 20 miles, 30 miles, 40 miles, across England |
| `ExcludeNational` | checkboxes | Hide companies recruiting nationally | — | — | Hide companies recruiting nationally |
| `DisabilityConfident` | checkboxes | Only show Disability Confident companies | — | — | Only show Disability Confident companies |
| `sort` | select | — | — | — | Distance, New, Closing soon, Wage, Start date |
| `QueryStringParameterName` | checkboxes | — | — | — | — |

### `SelectAddress`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SelectedAddress` | select | Select an address from the list | — | required; must not equal 'choose' | Select address |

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

