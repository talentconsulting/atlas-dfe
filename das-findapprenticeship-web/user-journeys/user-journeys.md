# User journeys: SkillsFundingAgency/das-findapprenticeship-web

Generated from `main/src`: 84 pages, 223 transitions, 5 journeys. 🔒 means sign-in is required. Dotted arrows return to a hub.

## Search and Apply for an Apprenticeship

A user searches for apprenticeship vacancies and completes the full application process for a vacancy.

```mermaid
flowchart LR
  p0["ServiceStartDefault"] -->|"when search input is valid"| p1["SearchResults"]
  p1["SearchResults"] --> p2["Vacancies"]
  p2["Vacancies"] --> p3["Apply 🔒"]
  p3["Apply 🔒"] --> p4["Qualifications 🔒"]
  p4["Qualifications 🔒"] --> p3["Apply 🔒"]
  p3["Apply 🔒"] --> p5["TrainingCourses 🔒"]
  p5["TrainingCourses 🔒"] -->|"after saving section complete or declining to add training courses"| p3["Apply 🔒"]
  p3["Apply 🔒"] --> p6["Jobs 🔒"]
  p6["Jobs 🔒"] --> p3["Apply 🔒"]
  p3["Apply 🔒"] --> p7["VolunteeringAndWorkExperience 🔒"]
  p7["VolunteeringAndWorkExperience 🔒"] -->|"if the applicant does not want to add volunteering or work experience"| p3["Apply 🔒"]
  p3["Apply 🔒"] --> p8["SkillsAndStrengths 🔒"]
  p8["SkillsAndStrengths 🔒"] --> p3["Apply 🔒"]
  p3["Apply 🔒"] --> p9["WhatInterestsYou 🔒"]
  p9["WhatInterestsYou 🔒"] --> p3["Apply 🔒"]
  p3["Apply 🔒"] --> p10["AddAdditionalQuestion 🔒"]
  p10["AddAdditionalQuestion 🔒"] --> p3["Apply 🔒"]
  p3["Apply 🔒"] --> p11["InterviewAdjustments 🔒"]
  p11["InterviewAdjustments 🔒"] --> p12["InterviewAdjustmentsSummary 🔒"]
  p12["InterviewAdjustmentsSummary 🔒"] --> p3["Apply 🔒"]
  p3["Apply 🔒"] --> p13["DisabilityConfident 🔒"]
  p13["DisabilityConfident 🔒"] -->|"after saving Disability Confident scheme choice"| p14["DisabilityConfidentConfirmation 🔒"]
  p14["DisabilityConfidentConfirmation 🔒"] -->|"after confirming completion of the section"| p3["Apply 🔒"]
  p3["Apply 🔒"] --> p15["AddEmploymentLocations 🔒"]
  p15["AddEmploymentLocations 🔒"] -->|"after saving the form"| p16["EmploymentLocationsSummary 🔒"]
  p16["EmploymentLocationsSummary 🔒"] -->|"after section completion confirmation"| p3["Apply 🔒"]
  p3["Apply 🔒"] --> p17["Preview 🔒"]
  p17["Preview 🔒"] -->|"after submitting with valid consent"| p18["ApplicationSubmitted 🔒"]
```

## Manage and Update Existing Applications

A user views, deletes, or withdraws apprenticeship applications from their applications list.

Complete the sections in any order, returning to the hub.

```mermaid
flowchart LR
  p0["ViewApplications 🔒"] --> p1["ViewApplication 🔒"]
  p1["ViewApplication 🔒"] -.-> p0["ViewApplications 🔒"]
  p0["ViewApplications 🔒"] --> p2["DeleteApplication 🔒"]
  p2["DeleteApplication 🔒"] -.-> p0["ViewApplications 🔒"]
  p0["ViewApplications 🔒"] --> p3["WithdrawApplication 🔒"]
  p3["WithdrawApplication 🔒"] -.-> p0["ViewApplications 🔒"]
  p0["ViewApplications 🔒"] --> p4["Apply 🔒"]
  p4["Apply 🔒"] -.-> p0["ViewApplications 🔒"]
```

## Update Account Settings

A user manages their account information, notification settings, and personal details.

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

## Delete an Account

A user begins the account deletion process, optionally withdrawing applications before confirming deletion.

```mermaid
flowchart LR
  p0["Settings 🔒"] --> p1["ConfirmAccountDelete 🔒"]
  p1["ConfirmAccountDelete 🔒"] --> p2["AccountDeleteWithDrawApplication 🔒"]
  p2["AccountDeleteWithDrawApplication 🔒"] --> p3["AccountDelete 🔒"]
```

## Complete Equality Questions after Application

A user completes equality and diversity questions after submitting an application.

```mermaid
flowchart LR
  p0["ApplicationSubmitted 🔒"] -->|"if 'AnswerEqualityQuestions' is true"| p1["EqualityFlowGender 🔒"]
  p1["EqualityFlowGender 🔒"] -->|"after saving the form"| p2["EqualityFlowEthnicGroup 🔒"]
```

## Pages

| Page | Route | Sign-in | Purpose |
| --- | --- | --- | --- |
| `AccessibilityStatement` | `accessibility-statement` | No | Shows the accessibility statement for the website. |
| `AccountDelete` | `account-delete` | Yes | Lets the user request deletion of their account. |
| `AccountDeleteWithDrawApplication` | `account-deletion-withdraw-applications` | Yes | Optional step for users to withdraw applications before account deletion. |
| `AccountUnavailable` | `account-unavailable` | Yes | Informs the user their account is unavailable. |
| `Applications.DeleteApplication` | `applications/{applicationId}/delete`, `applications/{applicationId:guid}/delete` | Yes | Lets the user confirm and delete an apprenticeship application. |
| `Applications.ViewApplication` | `applications/{applicationId}/view` | Yes | Shows details of an individual apprenticeship application. |
| `Applications.ViewApplications` | `applications` | Yes | Displays a list of all the user's apprenticeship applications, with status and notifications. |
| `Applications.WithdrawApplication` | `applications/{applicationId:guid}/withdraw`, `applications/{applicationId}/withdraw` | Yes | Lets the user withdraw an apprenticeship application. |
| `Apply` | `applications/{applicationId}` | Yes | Shows an overview of the apprenticeship application, with links to all sections. |
| `ApplyApprenticeship.AddAdditionalQuestion` | `apply/{applicationId}/additional-question/{additionalQuestion}/{additionalQuestionId}` | Yes | Lets the user answer an additional question as part of their apprenticeship application and mark the section as complete. |
| `ApplyApprenticeship.AddEmploymentLocations` | `apply/{applicationId:guid}/employmentLocations` | Yes | Lets the user select the employment locations they want to apply for. |
| `ApplyApprenticeship.AddJob` | `apply/{applicationId}/jobs/add` | Yes | Lets the applicant add a job to their work history. |
| `ApplyApprenticeship.AddQualification` | `apply/{applicationId}/qualifications/{qualificationReferenceId}/modify` | Yes | Lets the applicant add details for a specific qualification. |
| `ApplyApprenticeship.AddQualificationSelectType` | `apply/{applicationId}/qualifications/add/select-type` | Yes | Lets the applicant select the type of qualification to add to their application. |
| `ApplyApprenticeship.AddTrainingCourse` | `apply/{applicationId}/trainingcourses/add` | Yes | Lets the applicant add a training course to their application. |
| `ApplyApprenticeship.AddVolunteeringAndWorkExperience` | `apply/{applicationId}/volunteering-and-work-experience/add` | Yes | Lets the applicant add details about a volunteering or work experience position. |
| `ApplyApprenticeship.ApplicationSubmitted` | `applications/{applicationId}/application-submitted` | Yes | Displays confirmation that an apprenticeship application was submitted and allows the user to decide if they wish to answer equality questions. |
| `ApplyApprenticeship.DeleteJob` | `apply/{applicationId}/jobs/{jobId}/delete` | Yes | Lets the applicant delete a job from their work history. |
| `ApplyApprenticeship.DeleteQualifications` | `apply/{applicationId}/qualifications/delete/{qualificationReferenceId}` | Yes | Lets the applicant delete a qualification from their application. |
| `ApplyApprenticeship.DeleteTrainingCourse` | `apply/{applicationId}/trainingcourses/{trainingCourseId}/delete` | Yes | Lets the applicant confirm deletion of a training course from their application. |
| `ApplyApprenticeship.DeleteVolunteeringOrWorkExperience` | `apply/{applicationId}/volunteering-and-work-experience/{volunteeringWorkExperienceId}/delete` | Yes | Lets the applicant confirm deletion of a volunteering or work experience entry. |
| `ApplyApprenticeship.DisabilityConfident` | `apply/{applicationId}/disability-confident` | Yes | Lets the user choose whether to apply under the Disability Confident scheme. |
| `ApplyApprenticeship.DisabilityConfidentConfirmation` | `apply/{applicationId}/disability-confident/confirm` | Yes | Lets the user confirm completion of the Disability Confident section of their application. |
| `ApplyApprenticeship.EditJob` | `apply/{applicationId}/jobs/{jobId}` | Yes | Lets the applicant edit an existing job in their work history. |
| `ApplyApprenticeship.EditTrainingCourse` | `apply/{applicationId}/trainingcourses/{trainingCourseId}` | Yes | Lets the applicant edit details of a training course in their application. |
| `ApplyApprenticeship.EditVolunteeringAndWorkExperience` | `apply/{applicationId}/volunteering-and-work-experience/{volunteeringWorkExperienceId}` | Yes | Lets the applicant edit their volunteering or work experience entry. |
| `ApplyApprenticeship.EmploymentLocationsSummary` | `apply/{applicationId:guid}/employmentLocations/summary` | Yes | Shows a summary of the employment locations selection and asks if the section is completed. |
| `ApplyApprenticeship.EqualityQuestions.EditEqualityQuestions` | `equality-questions/edit` | Yes | Starts the equality questions process by loading the user's previous answers. |
| `ApplyApprenticeship.EqualityQuestions.EqualityFlowEthnicGroup` | `equality-questions/ethnic-group` | Yes | Lets the user select their ethnic group. |
| `ApplyApprenticeship.EqualityQuestions.EqualityFlowEthnicSubGroupAsian` | `equality-questions/ethnic-group/asian` | Yes | Lets the user select which Asian or Asian British subgroup they belong to, or provide an optional description. |
| `ApplyApprenticeship.EqualityQuestions.EqualityFlowEthnicSubGroupBlack` | `equality-questions/ethnic-group/black` | Yes | Lets the applicant select their Black, African, Caribbean or Black British background. |
| `ApplyApprenticeship.EqualityQuestions.EqualityFlowEthnicSubGroupMixed` | `equality-questions/ethnic-group/mixed` | Yes | Lets the applicant select their mixed or multiple ethnic groups background. |
| `ApplyApprenticeship.EqualityQuestions.EqualityFlowEthnicSubGroupOther` | `equality-questions/ethnic-group/other` | Yes | Lets the applicant select their background if it does not fit the other listed categories. |
| `ApplyApprenticeship.EqualityQuestions.EqualityFlowEthnicSubGroupWhite` | `equality-questions/ethnic-group/white` | Yes | Lets the applicant select their White background. |
| `ApplyApprenticeship.EqualityQuestions.EqualityFlowGender` | `equality-questions/gender` | Yes | Lets the applicant state their sex and whether their gender identity matches their sex at birth. |
| `ApplyApprenticeship.EqualityQuestions.EqualityFlowSummary` | `equality-questions/summary` | Yes | Displays a summary of the equality questions answers for user confirmation. |
| `ApplyApprenticeship.InterviewAdjustments` | `apply/{applicationId}/interview-adjustments` | Yes | Lets the applicant request support for an interview and describe any required adjustments. |
| `ApplyApprenticeship.InterviewAdjustmentsSummary` | `apply/{applicationId}/interview-adjustments/summary` | Yes | Lets the applicant review their interview support request and confirm completion of the section. |
| `ApplyApprenticeship.Jobs` | `apply/{applicationId}/jobs` | Yes | Lets the applicant review and manage their work history, add jobs, and mark the section as complete. |
| `ApplyApprenticeship.Preview` | `applications/{applicationId}/preview` | Yes | Lets the applicant review their application and consent to submit it. |
| `ApplyApprenticeship.Qualifications` | `apply/{applicationId}/qualifications` | Yes | Lets the applicant view and manage their qualifications within the application. |
| `ApplyApprenticeship.SkillsAndStrengths` | `apply/{applicationId}/skillsandstrengths/` | Yes | Lets the applicant describe their skills and strengths and mark the section complete. |
| `ApplyApprenticeship.TrainingCourses` | `apply/{applicationId}/training-courses/` | Yes | Lets the applicant review their training courses and mark the section complete. |
| `ApplyApprenticeship.VolunteeringAndWorkExperience` | `apply/{applicationId}/volunteering-and-work-experience` | Yes | Asks if the applicant wants to add any volunteering or work experience. |
| `ApplyApprenticeship.VolunteeringAndWorkExperienceSummary` | `apply/{applicationId}/volunteering-and-work-experience/summary` | Yes | Shows a summary of the volunteering and work experience entries and lets the applicant mark the section as complete. |
| `ApplyApprenticeship.WhatInterestsYou` | `apply/{applicationId}/what-interests-you` | Yes | Lets the applicant explain their interest in the apprenticeship and mark the section as complete. |
| `BrowseByInterests` | `browse-by-interests` | Unknown | Lets the user select job categories of interest to browse apprenticeship vacancies. |
| `ConfirmAccountDelete` | `confirm-account-deletion` | Yes | Lets the user confirm deletion of their account. |
| `ConfirmAccountDetails` | `create-account/check-answers` | Yes | Lets the user check and confirm their account details during setup. |
| `ConfirmDeleteSavedSearch` | `saved-searches/{savedSearchId}/delete` | Yes | Allows the user to confirm deletion of a saved search. |
| `Cookies` | `Cookies` | No | Lets the user set their preferences for functional and analytics cookies. |
| `CreateAccount` | `create-account` | Yes | Starts the process to create a new user account. |
| `DateOfBirth` | `date-of-birth` | Yes | Lets the user view or edit their date of birth. |
| `DeleteSavedSearch` | `saved-searches/{savedSearchId}/delete` | Yes | Deletes a previously saved search after confirmation. |
| `DeleteSavedVacancy` | `saved-vacancies/{vacancyReference}/delete` | Yes | Deletes a saved vacancy for the user. |
| `DeleteSavedVacancyFromDetailsPage` | `vacancy/delete/{vacancyId}` | Yes | Deletes a saved apprenticeship vacancy from the user's account. |
| `DeleteSavedVacancyFromSearchResultsPage` | `search-results/delete/{vacancyId}` | Yes | Lets the user remove a saved vacancy from their search results. |
| `Email` | `email` | Yes | Displays the email address step of the account process. |
| `EnterAddressManually` | `enter-address` | Yes | Lets the user manually enter their address details. |
| `FinishAccountSetup` | `finish-account-setup` | Yes | Informs the user their account setup is complete or prompts for any final steps. |
| `GetHelp` | `get-help` | No | Provides help and support information to the user. |
| `GetSavedSearchesUnsubscribe` | `saved-searches/unsubscribe` | Unknown | Displays a page allowing the user to unsubscribe from a saved search. |
| `Location` | `location` | Unknown | Lets the user specify a location or choose a national search for apprenticeship vacancies. |
| `Locations.LocationsBySearch` | — | Unknown | Returns search results for locations as a JSON response. |
| `MapSearchResults` | `map-search-results` | Unknown | Shows apprenticeship vacancies in a map view based on search results. |
| `NotificationPreferences` | `notification-preferences` | Yes | Lets the user choose whether to receive reminders about unfinished applications. |
| `PhoneNumber` | `phone-number` | Yes | Allows the user to enter or update their telephone number. |
| `PostSavedSearchesUnsubscribe` | `saved-searches/unsubscribe` | Unknown | Processes the request to unsubscribe from a saved search. |
| `PostcodeAddress` | `postcode-address` | Yes | Lets the user enter their UK postcode to search for their address. |
| `SaveSearch` | `apprenticeships/save-search` | Yes | Lets the user save an apprenticeship search for later. |
| `SaveVacancyFromDetailsPage` | `vacancy/save/{vacancyId}` | Yes | Saves an apprenticeship vacancy to the user's account. |
| `SaveVacancyFromSearchResultsPage` | `search-results/save/{vacancyId}` | Yes | Lets the user save a vacancy from the search results. |
| `SavedSearches` | `saved-searches` | Yes | Shows the list of the user's saved searches. |
| `SavedVacancies` | `saved-vacancies` | Yes | Displays the list of saved vacancies and allows sorting. |
| `SearchResults` | `apprenticeships` | Unknown | Displays a list of apprenticeship vacancies based on search filters. |
| `SelectAddress` | `select-address` | Yes | Allows the user to select their address from a list of addresses found for a postcode. |
| `ServiceStartDefault` | — | Unknown | Lets the user start their search for apprenticeships or choose browsing options. |
| `Settings` | `settings` | Yes | Shows and allows editing of the user account settings. |
| `SignIn` | `signin` | Yes | Lets the user sign in to their account. |
| `SignOut` | `signout` | Unknown | Lets the user sign out of their account. |
| `TermsAndConditions` | `terms-and-conditions` | No | Displays the terms and conditions for using the site. |
| `UnsubscribeSavedSearchComplete` | `saved-searches/unsubscribe-complete` | Unknown | Shows confirmation that a saved search has been unsubscribed. |
| `UserName` | `user-name` | Yes | Allows the user to enter or update their first and last name. |
| `Vacancies` | `apprenticeship/{vacancyReference}` | Unknown | Shows details about a specific apprenticeship vacancy, including travel options and directions. |

## Form fields

Field definitions only: no values a user enters are recorded.

### `AccountDelete`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Email` | text | Your email address | — | required; must match the signed-in user's email address | — |

### `Applications.WithdrawApplication`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `WithdrawApplication` | radios | Do you want to withdraw this application? | — | required | Yes, No |

### `ApplyApprenticeship.AddAdditionalQuestion`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `AdditionalQuestionAnswer` | textarea | — | — | required; at most 300 words; must use valid free-text characters | — |
| `IsSectionCompleted` | radios | Have you completed this section? | — | required | Yes, I’ve completed this section, No, I’ll come back to it later (saves your answer) |

### `ApplyApprenticeship.AddEmploymentLocations`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SelectedAddressIds` | checkboxes | Where do you want to apply for? | — | required; at least one address must be selected | — |

### `ApplyApprenticeship.AddJob`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `JobTitle` | text | Job title | — | required; must contain only valid free-text characters | — |
| `EmployerName` | text | Company | — | required; must contain only valid free-text characters | — |
| `JobDescription` | textarea | Responsibilities | — | required; at most 100 words; must contain only valid free-text characters | — |
| `IsCurrentRole` | radios | Is this your current job? | — | required | Yes, No |

### `ApplyApprenticeship.AddQualification`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `subjects[0][name]` | select | — | — | required unless deleted; must be valid free text | — |
| `subjects[0][level]` | select | — | — | required in some cases; must be valid free text; must not be 'select' if shown | Select a level |
| `subjects[0][AdditionalInformation]` | text | — | — | required in some cases; at most 500 characters; must be valid free text | — |
| `subjects[0][grade]` | text | — | — | required in some cases; must be valid free text | — |
| `subjects[0][IsPredicted]` | checkboxes | — | — | — | Predicted grade |

### `ApplyApprenticeship.AddQualificationSelectType`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `QualificationReferenceId` | radios | — | — | required; must not be empty | — |

### `ApplyApprenticeship.AddTrainingCourse`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `CourseName` | text | Course name | — | required; must use valid free text characters | — |
| `YearAchieved` | text | Year | — | required; must be a 4-digit year; must be a real year; must not be in the future | — |

### `ApplyApprenticeship.AddVolunteeringAndWorkExperience`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `CompanyName` | text | Company or organisation | — | required; must contain valid free text characters | — |
| `Description` | textarea | What you did | — | required; must contain valid free text characters; at most 100 words | — |
| `IsCurrentRole` | radios | Are you still doing this volunteering or work experience? | — | required | Yes, No |

### `ApplyApprenticeship.ApplicationSubmitted`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `AnswerEqualityQuestions` | radios | Do you want to answer the equality questions? | — | required; must be selected | Yes, answer the equality questions (4 questions), No, don't answer the equality questions |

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
| `JobTitle` | text | Job title | — | required; must contain only valid free-text characters | — |
| `EmployerName` | text | Company | — | required; must contain only valid free-text characters | — |
| `JobDescription` | textarea | Responsibilities | — | required; at most 100 words; must contain only valid free-text characters | — |
| `IsCurrentRole` | radios | Is this your current job? | — | required | Yes, No |

### `ApplyApprenticeship.EditTrainingCourse`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `CourseName` | text | Course name | — | required; must use valid free text characters | — |
| `YearAchieved` | text | Year | — | required; must be a 4-digit year; must be a real year; must not be in the future | — |

### `ApplyApprenticeship.EditVolunteeringAndWorkExperience`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `CompanyName` | text | Company or organisation | — | required; must contain valid free text characters | — |
| `Description` | textarea | What you did | — | required; must contain valid free text characters; at most 100 words | — |
| `IsCurrentRole` | radios | Are you still doing this volunteering or work experience? | — | required | Yes, No |

### `ApplyApprenticeship.EmploymentLocationsSummary`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `IsSectionCompleted` | radios | Have you completed this section? | — | required; must be selected | Yes, I've completed this section, No, I'll come back to it later |

### `ApplyApprenticeship.EqualityQuestions.EqualityFlowEthnicGroup`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `EthnicGroup` | radios | Select your ethnic group | — | required; must select an ethnic group or 'Prefer not to say' | White, Mixed or multiple ethnic groups, Asian or Asian British, Black, African, Caribbean or Black British, Other ethnic group, Prefer not to say |

### `ApplyApprenticeship.EqualityQuestions.EqualityFlowEthnicSubGroupAsian`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `EthnicSubGroup` | radios | Which of the following best describes your Asian or Asian British background? | — | required; must select an Asian subgroup or 'Prefer not to say' | Indian, Pakistani, Bangladeshi, Chinese, Any other Asian background, Prefer not to say |
| `OtherEthnicSubGroupAnswer` | text | How would you describe your background? (optional) | — | must use valid free text characters | — |

### `ApplyApprenticeship.EqualityQuestions.EqualityFlowEthnicSubGroupBlack`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `EthnicSubGroup` | radios | Which of the following best describes your Black, African, Caribbean or Black British background? | — | required; must not be null or empty | African, Caribbean, Any other Black, African or Caribbean background, Prefer not to say |
| `OtherEthnicSubGroupAnswer` | text | How would you describe your background? (optional) | — | must use valid free text characters | — |

### `ApplyApprenticeship.EqualityQuestions.EqualityFlowEthnicSubGroupMixed`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `EthnicSubGroup` | radios | Which of the following best describes your mixed or multiple ethnic groups background? | — | required; must not be null or empty | White and Black Caribbean, White and Black African, White and Asian, Any other mixed or multiple ethnic background, Prefer not to say |
| `OtherEthnicSubGroupAnswer` | text | How would you describe your background? (optional) | — | must use valid free text characters | — |

### `ApplyApprenticeship.EqualityQuestions.EqualityFlowEthnicSubGroupOther`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `EthnicSubGroup` | radios | Which of the following best describes your background? | — | required; must not be null or empty | Arab, Any other ethnic group, Prefer not to say |
| `OtherEthnicSubGroupAnswer` | text | How would you describe your background? (optional) | — | must use valid free text characters | — |

### `ApplyApprenticeship.EqualityQuestions.EqualityFlowEthnicSubGroupWhite`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `EthnicSubGroup` | radios | Which of the following best describes your White background? | — | required; must not be null or empty | English, Welsh, Scottish, Northern Irish or British, Irish, Gypsy or Irish Traveller, Any other White background, Prefer not to say |
| `OtherEthnicSubGroupAnswer` | text | How would you describe your background? (optional) | — | must use valid free text characters | — |

### `ApplyApprenticeship.EqualityQuestions.EqualityFlowGender`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Sex` | radios | What is your sex? | — | required; must not be null or empty | Female, Male, Prefer not to say |
| `IsGenderIdentifySameSexAtBirth` | radios | Is the gender you identify with the same as your sex registered at birth? | — | required; must not be null or empty | Yes, No, Prefer not to say |

### `ApplyApprenticeship.InterviewAdjustments`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `DoYouWantInterviewAdjustments` | radios | Do you want to request support at an interview? | — | required | Yes, No, I don't need support or I'll discuss it if I get an interview |
| `InterviewAdjustmentsDescription` | textarea | Interview support request | — | required when requesting interview support; must be valid free text; at most 500 words | — |

### `ApplyApprenticeship.InterviewAdjustmentsSummary`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `IsSectionCompleted` | radios | Have you completed this section? | — | required | Yes, I've completed this section, No, I'll come back to it later |

### `ApplyApprenticeship.Jobs`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `IsSectionCompleted` | radios | Have you completed this section? | — | required when work history is present | Yes, I’ve completed this section, No, I’ll come back to it later |
| `DoYouWantToAddAnyJobs` | radios | Do you want to add any jobs? | — | required when work history is absent | Yes, No |

### `ApplyApprenticeship.Preview`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `IsConsentProvided` | checkboxes | Submit your application | — | — | I understand that I won't be able to make any changes after I submit my application |

### `ApplyApprenticeship.Qualifications`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `IsSectionCompleted` | radios | Have you completed this section? | — | required when showing qualifications | Yes, I’ve completed this section, No, I’ll come back to it later |
| `DoYouWantToAddAnyQualifications` | radios | Do you want to add any qualifications? | — | required when not showing qualifications | Yes, No |

### `ApplyApprenticeship.SkillsAndStrengths`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SkillsAndStrengths` | textarea | Your skills and strengths | — | required when section is marked complete; at most 300 words; must use valid free text characters | — |
| `IsSectionComplete` | radios | Have you completed this section? | — | required when auto-save is false | Yes, I've completed this section, No, I'll come back to it later (saves your answer) |

### `ApplyApprenticeship.TrainingCourses`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `IsSectionComplete` | radios | Have you completed this section? | — | required when training courses are present | Yes, I've completed this section, No, I'll come back to it later |
| `DoYouWantToAddAnyTrainingCourses` | radios | Do you want to add any training courses? | — | required when there are no training courses | Yes, No |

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
| `AnswerText` | textarea | Your interest in this apprenticeship | — | required when 'IsSectionCompleted' is true; must not be blank; at most 300 words; must contain only valid free-text characters | — |
| `IsSectionCompleted` | radios | Have you completed this section? | — | required unless autosave mode | Yes, I’ve completed this section, No, I’ll come back to it later (saves your answer) |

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
| `NationalSearch` | radios | Question 2 of 2 Where would you like to search? | — | required | Enter a city or postcode, Search across all of England |
| `SearchTerm` | text | City or postcode | — | — | — |
| `Distance` | select | Within | — | — | 2 miles, 5 miles, 10 miles, 15 miles, 20 miles, 30 miles, 40 miles |

### `NotificationPreferences`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `UnfinishedApplicationReminders` | radios | Do you want to get reminders about unfinished applications? | — | required (must select an option) | Yes, No |

### `PhoneNumber`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `PhoneNumber` | text | Telephone number | — | required; must match UK phone number format | — |

### `PostcodeAddress`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Postcode` | text | UK postcode | — | required; at most 10 characters; must only contain letters, numbers or spaces | — |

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
| `FirstName` | text | First name | — | required; must contain only valid free text characters | — |
| `LastName` | text | Last name | — | required; must contain only valid free text characters | — |

### `Vacancies`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `directions-postcode` | text | Postcode | — | — | — |
| `directions-location` | select | Select location | — | — | — |
| `directions-travelMode` | select | Select a method of travelling | — | — | Car, Cycling, Walking, Public transport |

