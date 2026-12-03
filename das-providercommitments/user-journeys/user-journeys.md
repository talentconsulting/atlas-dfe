# User journeys: SkillsFundingAgency/das-providercommitments

Generated from `master/src`: 115 pages, 146 transitions, 6 journeys. 🔒 means sign-in is required. Dotted arrows return to a hub.

## Choose How Many Learners to Add

The provider selects how many apprentices to add and proceeds based on the choice.

```mermaid
flowchart LR
  p0["SelectDraftApprenticeshipsEntryMethod 🔒"] -->|"when 'HowManyLearners' is selected"| p1["SelectHowManyLearnersToAdd 🔒"]
  p1["SelectHowManyLearnersToAdd 🔒"] -->|"when 'Single' is selected"| p2["BeforeYouContinue 🔒"]
```

## Manual Addition of Apprentice to Cohort (Full Path)

The provider manually adds apprentices to a cohort including pre-checks and cohort journey selection.

```mermaid
flowchart LR
  p0["SelectDraftApprenticeshipsEntryMethod 🔒"] -->|"when 'ILR' is selected"| p1["BeforeYouContinue 🔒"]
  p1["BeforeYouContinue 🔒"] -->|"after saving the form"| p2["SelectAddDraftApprenticeshipJourney 🔒"]
```

## Change Employer for an Apprentice

The provider begins a change of employer process for an apprentice and provides required details.

```mermaid
flowchart LR
  p0["ApprenticeDetail 🔒"] --> p1["ChangeEmployer 🔒"]
  p1["ChangeEmployer 🔒"] -->|"otherwise"| p2["ChangeEmployerDetails 🔒"]
```

## Edit Standard Option of an Apprenticeship

The provider chooses to edit an apprenticeship, selects an option to change, and can cancel an in-progress change.

```mermaid
flowchart LR
  p0["ApprenticeDetail 🔒"] --> p1["ChangeOption 🔒"]
  p1["ChangeOption 🔒"] --> p2["CancelInProgressChangeOfCircumstance 🔒"]
```

## Acknowledge Declined and Invalid ILR Changes

The provider reviews and acknowledges declined or invalid ILR changes for an apprentice.

```mermaid
flowchart LR
  p0["ApprenticeDetail 🔒"] --> p1["DeclinedChanges 🔒"]
  p1["DeclinedChanges 🔒"] --> p0["ApprenticeDetail 🔒"]
```

## Handle Data Lock or ILR Mismatch

The provider addresses and confirms resolution of a data lock or ILR mismatch for an apprentice.

```mermaid
flowchart LR
  p0["UpdateDateLock 🔒"] -->|"if SubmitStatusViewModel is 'Confirm'"| p1["UpdateDataLockConfirm 🔒"]
  p1["UpdateDataLockConfirm 🔒"] -->|"after saving data lock confirm"| p2["ApprenticeDetail 🔒"]
```

## Pages

| Page | Route | Sign-in | Purpose |
| --- | --- | --- | --- |
| `Apprentice.ChangeHistory` | `{providerId}/apprentices/{apprenticeshipHashedId}/change-history` | Yes | Shows the history of changes for a specific apprentice. |
| `Apprentice.ChangeOption` | `{providerId}/apprentices/{apprenticeshipHashedId}/edit/change-option` | Yes | Lets the user select change options for an apprenticeship. |
| `Apprentice.ConfirmEditApprenticeship` | `{providerId}/apprentices/{apprenticeshipHashedId}/edit/confirm` | Yes | Lets the provider confirm that they want to make the changes to the apprenticeship record. |
| `Apprentice.DeclinedChanges` | `{providerId}/apprentices/{apprenticeshipHashedId}/declined-changes` | Yes | Shows details when changes to the apprenticeship were declined. |
| `Apprentice.EditApprenticeship` | `{providerId}/apprentices/{apprenticeshipHashedId}/edit` | Yes | Allows the user to edit details of an apprenticeship. |
| `Apprentice.EditApprenticeshipCourse` | `{providerId}/apprentices/{apprenticeshipHashedId}/edit/select-course` | Yes | Lets the user select a course for the apprenticeship. |
| `Apprentice.GetAllChangeHistory` | `{providerId}/apprentices/change-history` | Yes | Displays the complete change history for all apprentices. |
| `Apprentice.InvalidIlrChanges` | `{providerId}/apprentices/{apprenticeshipHashedId}/invalid-ilr-changes` | Yes | Shows information about invalid ILR changes for an apprenticeship. |
| `Apprentice.ResendEmailInvitation` | `{providerId}/apprentices/{apprenticeshipHashedId}/details/resend-email-invitation` | Yes | Resends an email invitation to the apprentice. |
| `Apprentice.ReviewApprenticeshipUpdates` | `{providerId}/apprentices/{apprenticeshipHashedId}/changes/review` | Yes | Allows the user to review apprenticeship updates before approval. |
| `Apprentice.SelectDeliveryModelForEdit` | `{providerId}/apprentices/{apprenticeshipHashedId}/edit/select-delivery-model` | Yes | Lets the user select the apprenticeship's delivery model during editing. |
| `Apprentice.SetCourseForEdit` | `{providerId}/apprentices/{apprenticeshipHashedId}/edit/select-course` | Yes | — |
| `Apprentice.SetDeliveryModelForEdit` | `{providerId}/apprentices/{DraftApprenticeshipHashedId}/edit/select-delivery-model` | Yes | — |
| `Apprentice.ViewApprenticeshipUpdates` | `{providerId}/apprentices/{apprenticeshipHashedId}/changes/view` | Yes | Shows the updates made to an apprenticeship and allows undoing them. |
| `ApprenticeConfirm` | `{providerId}/apprentices/{apprenticeshipHashedId}/change-employer/confirm` | Yes | Lets the user confirm the change of employer for an apprenticeship. |
| `ApprenticeConfirmEmployer` | `{providerId}/apprentices/{apprenticeshipHashedId}/change-employer/confirm-employer` | Yes | Lets the provider confirm if this is the new employer they'd like to move the learner record to. |
| `ApprenticeDelete` | `{providerId}/unapproved/{cohortReference}/apprentices/{DraftApprenticeshipHashedId}/Delete` | Yes | Lets the user confirm the removal of the apprentice record. |
| `ApprenticeDetail` | `{providerId}/apprentices/{apprenticeshipHashedId}` | Yes | Shows the details of an individual apprentice. |
| `ApprenticeEmail` | `{providerId}/unapproved/{cohortReference}/apprentices/{DraftApprenticeshipHashedId}/email` | Yes | Lets the provider enter or update the apprentice’s email address. |
| `ApprenticePrice` | `{providerId}/apprentices/{apprenticeshipHashedId}/change-employer/price` | Yes | Lets the user enter or update the apprenticeship price (and employment price if applicable) for a change of employer. |
| `ApprenticeReviewApprenticeshipUpdates` | `{providerId}/apprentices/{apprenticeshipHashedId}/changes/review` | Yes | Enables the provider to review, approve, reject, or undo requested changes to an apprenticeship. |
| `ApprenticeSelectDeliveryModel` | `{providerId}/apprentices/{apprenticeshipHashedId}/change-employer/select-delivery-model` | Yes | Lets the user select the delivery model for the apprenticeship. |
| `ApprenticeSelectEmployer` | `{providerId}/apprentices/{apprenticeshipHashedId}/change-employer/select-employer` | Yes | Lets the user search for and select an employer for the apprenticeship. |
| `ApprenticeSent` | `{providerId}/apprentices/{apprenticeshipHashedId}/change-employer/sent` | Yes | Shows that a change of employer request has been sent for the apprentice. |
| `ApprenticeTrainingDates` | `{providerId}/apprentices/{apprenticeshipHashedId}/change-employer/training-dates` | Yes | Lets the user enter or update the training and employment dates for a change of employer. |
| `ApprenticeViewApprenticeshipUpdates` | `{providerId}/apprentices/{apprenticeshipHashedId}/changes/view` | Yes | Lets the provider view updates that have been made and optionally undo them. |
| `ApprenticesIndex` | `{providerId}/apprentices` | Yes | Lets the provider search, filter and view learners and apprentices. |
| `CancelInProgressChangeOfCircumstance` | `{providerId}/apprentices/{apprenticeshipHashedId}/cancel-change-of-circumstance` | Yes | Lets the provider cancel an in-progress change of circumstance for an apprentice. |
| `ChangeEmployer` | `{providerId}/apprentices/{apprenticeshipHashedId}/change-employer` | Yes | Starts the process of changing an apprentice's employer. |
| `ChangeEmployerDetails` | `{providerId}/apprentices/{apprenticeshipHashedId}/change-employer/change-employer-details` | Yes | Displays the details required for the change of employer request. |
| `ChangeEmployerInform` | `{providerId}/apprentices/{apprenticeshipHashedId}/change-employer/inform` | Yes | Informs the provider about important details or restrictions of changing the apprentice's employer. |
| `ChangeEmployerOverlapAlert` | `{providerId}/apprentices/{apprenticeshipHashedId}/change-employer/overlap-alert` | Yes | Alerts the provider about overlapping training dates for the apprentice during a change of employer. |
| `ChangeOption` | `{providerId}/apprentices/{apprenticeshipHashedId}/edit/change-option` | Yes | Lets the user select an option change for the apprenticeship. |
| `ChangeVersion` | `{providerId}/apprentices/{apprenticeshipHashedId}/edit/change-version` | Yes | Lets the provider select a version to change for an apprentice's course. |
| `ChooseCohort` | `{providerId}/unapproved/choose-cohort` | Yes | Lets the provider select a cohort to work with when adding or reviewing apprenticeships. |
| `Cohort.Acknowledgement` | `{providerId}/unapproved/{cohortReference}/Acknowledgement` | Yes | Shows acknowledgement information for actions taken on a cohort. |
| `Cohort.AddNewDraftApprenticeship` | `{providerId}/unapproved/add-apprentice` | Yes | Starts the process for adding a new draft apprenticeship to a cohort. |
| `Cohort.BeforeYouContinue` | `{providerId}/unapproved/add/before-you-continue` | Yes | Shows information or steps to complete before continuing to add apprentices. |
| `Cohort.BeforeYouContinueMultiSelect` | `{providerId}/unapproved/add/before-you-continue-multi-select` | Yes | Shows information or steps to complete before continuing with adding multiple apprentices. |
| `Cohort.ConfirmEmployer` | `{providerId}/unapproved/add/confirm-employer` | Yes | Lets the provider confirm the selected employer for adding learner details. |
| `Cohort.Delete` | `{providerId}/unapproved/{cohortReference}/details/delete` | Yes | Allows the user to confirm the removal of the entire cohort and all its learners. |
| `Cohort.Details` | `{providerId}/unapproved/{cohortReference}` | Yes | Shows the details of a cohort and lets the user select actions such as approval or sending. |
| `Cohort.FileUploadAmendedFile` | `{providerId}/unapproved/add/file-upload/amended-file` | Yes | Allows the user to confirm uploading an amended file. |
| `Cohort.FileUploadDiscard` | `{providerId}/unapproved/add/file-upload/discard-file` | Yes | Allows the user to confirm discarding an uploaded file. |
| `Cohort.FileUploadInform` | `{providerId}/unapproved/add/file-upload/inform` | Yes | Informs the provider about the file upload process for adding apprentices via bulk upload. |
| `Cohort.FileUploadReview` | `{providerId}/unapproved/add/file-upload/review` | Yes | Lets the provider review the file upload and choose what to do with it before processing apprentices. |
| `Cohort.FileUploadReviewApprentices` | `{providerId}/unapproved/add/file-upload/review-cohort` | Yes | Lets the provider review the apprentices in the uploaded file before proceeding. |
| `Cohort.FileUploadReviewDelete` | `{providerId}/unapproved/add/file-upload/review-delete` | Yes | Lets the provider review and confirm deletion of uploaded cohort files. |
| `Cohort.FileUploadStart` | `{providerId}/unapproved/add/file-upload/start` | Yes | Lets the provider start uploading a CSV file to add apprentices in bulk. |
| `Cohort.NoDeclaredStandards` | `{providerId}/unapproved/NoDeclaredStandards` | Yes | Informs the provider that there are no declared standards for the cohort. |
| `Cohort.SelectAddDraftApprenticeshipJourney` | `{providerId}/unapproved/add/select-journey` | Yes | Lets the provider choose whether to create a new cohort or add to an existing one. |
| `Cohort.SelectCourse` | `{providerId}/unapproved/add/select-course` | Yes | Lets the provider select the apprenticeship training course for the cohort. |
| `Cohort.SelectDeliveryModel` | `{providerId}/unapproved/add/select-delivery-model` | Yes | Lets the user select the delivery model for the apprenticeship cohort. |
| `Cohort.SelectDraftApprenticeshipsEntryMethod` | `{providerId}/unapproved/add/entry-method` | Yes | Lets the provider choose how to enter apprentice details. |
| `Cohort.SelectHowManyLearnersToAdd` | `{providerId}/unapproved/add/how-many-learners` | Yes | Lets the provider specify how many apprentices to add. |
| `Cohort.SelectHowToAddApprentice` | `{providerId}/unapproved/add/select-how` | Yes | Lets the provider choose how to add apprentice details. |
| `Cohort.SetDeliveryModel` | `{providerId}/unapproved/add/select-delivery-model` | Yes | Allows the provider to select a delivery model for apprenticeships being added. |
| `CohortAddApprenticeship` | `{providerId}/unapproved/add/apprenticeship` | Yes | Enables adding apprenticeship details to a cohort. |
| `CohortDraft` | `{providerId}/unapproved/draft` | Yes | Shows cohort drafts that have not yet been approved or finalized. |
| `CohortReview` | `{providerId}/unapproved/review` | Yes | Lets the provider review cohorts and their details. |
| `CohortWithEmployer` | `{providerId}/unapproved/with-employer` | Yes | Displays cohorts associated with a specific employer. |
| `CohortWithTransferSender` | `{providerId}/unapproved/with-transfer-sender` | Yes | Shows cohort records that are with a transfer sender for the provider. |
| `ConfirmRestart` | `{providerId}/apprentices/{apprenticeshipHashedId}/datalock/confirmrestart` | Yes | Lets the user confirm if they want to ask the employer to make changes to fix the mismatch. |
| `CreateCohortAndAddFirstApprenticeship` | `{providerId}/unapproved/add/apprenticeship` | Yes | Lets the provider add a new draft apprenticeship to a cohort. |
| `Dashboard` | `{providerId}/dashboard` | Yes | Shows the provider's dashboard for managing apprenticeships. |
| `DeclinedChanges` | `{providerId}/apprentices/{apprenticeshipHashedId}/declined-changes` | Yes | Shows declined changes for an apprentice and allows acknowledgement or deletion of alerts. |
| `DownloadApprentices` | `{providerId}/apprentices/download` | Yes | Lets the provider download a file of apprentices. |
| `DraftApprenticeship.AddAnotherSelectMethod` | `{providerId}/unapproved/{cohortReference}/apprentices/add/select-how` | Yes | Lets the provider choose how to add learner details when adding another apprentice to a cohort. |
| `DraftApprenticeship.AddDraftApprenticeship` | `{providerId}/unapproved/{cohortReference}/apprentices/add/details` | Yes | Lets the provider add details for a new draft apprenticeship. |
| `DraftApprenticeship.AddEmail` | `{providerId}/unapproved/{cohortReference}/apprentices/{DraftApprenticeshipHashedId}/email` | Yes | Lets the provider add or update the apprentice's email address. |
| `DraftApprenticeship.AddNewDraftApprenticeship` | `{providerId}/unapproved/{cohortReference}/apprentices/add` | Yes | Starts the process to add a new draft apprenticeship to the cohort. |
| `DraftApprenticeship.EditDraftApprenticeship` | `{providerId}/unapproved/{cohortReference}/apprentices/{DraftApprenticeshipHashedId}/edit` | Yes | Lets the provider edit the details of an existing draft apprenticeship. |
| `DraftApprenticeship.EditDraftApprenticeshipCourse` | `{providerId}/unapproved/{cohortReference}/apprentices/{DraftApprenticeshipHashedId}/edit/select-course` | Yes | Lets the provider edit the training course for a draft apprenticeship. |
| `DraftApprenticeship.GetReservationId` | `{providerId}/unapproved/{cohortReference}/apprentices/add/reservation` | Yes | Redirects the provider to reserve funding for adding a new apprenticeship. |
| `DraftApprenticeship.PostSelectOptions` | `{providerId}/unapproved/{cohortReference}/apprentices/{DraftApprenticeshipHashedId}/select-options` | Yes | Processes the selected option for an apprenticeship standard. |
| `DraftApprenticeship.RecognisePriorLearningData` | `{providerId}/unapproved/{cohortReference}/apprentices/{DraftApprenticeshipHashedId}/recognise-prior-learning-data` | Yes | Allows the provider to enter prior learning data for an apprentice. |
| `DraftApprenticeship.RecognisePriorLearningSummary` | `{providerId}/unapproved/{cohortReference}/apprentices/{DraftApprenticeshipHashedId}/recognise-prior-learning-summary` | Yes | Shows a summary of the prior learning data entered. |
| `DraftApprenticeship.SelectDeliveryModel` | `{providerId}/unapproved/{cohortReference}/apprentices/add/select-delivery-model` | Yes | Lets the provider select the delivery model for the apprenticeship. |
| `DraftApprenticeship.SelectDeliveryModelForEdit` | `{providerId}/unapproved/{cohortReference}/apprentices/{DraftApprenticeshipHashedId}/edit/select-delivery-model` | Yes | Lets the provider select or edit the delivery model for the apprenticeship. |
| `DraftApprenticeship.SelectOptions` | `{providerId}/unapproved/{cohortReference}/apprentices/{DraftApprenticeshipHashedId}/select-options` | Yes | Lets the user select a standard option for the apprenticeship, if available. |
| `DraftApprenticeship.SetDeliveryModel` | `{providerId}/unapproved/{cohortReference}/apprentices/add/select-delivery-model` | Yes | Processes the selected delivery model for the apprenticeship. |
| `DraftApprenticeship.SetDeliveryModelForEdit` | `{providerId}/unapproved/{cohortReference}/apprentices/{DraftApprenticeshipHashedId}/edit/select-delivery-model` | Yes | Processes the selected delivery model when editing a draft apprenticeship. |
| `DraftApprenticeship.SetReference` | `{providerId}/unapproved/{cohortReference}/apprentices/{DraftApprenticeshipHashedId}/reference` | Yes | Lets the provider set or update a reference for the apprenticeship. |
| `DraftApprenticeship.ViewDraftApprenticeship` | `{providerId}/unapproved/{cohortReference}/apprentices/{DraftApprenticeshipHashedId}` | Yes | Shows details of an apprentice draft record. |
| `DraftApprenticeshipAddAnother` | `{providerId}/unapproved/{cohortReference}/apprentices/add/details` | Yes | Starts the process to add a new apprentice to the unapproved cohort. |
| `DraftApprenticeshipEdit` | `{providerId}/unapproved/{cohortReference}/apprentices/{DraftApprenticeshipHashedId}/edit` | Yes | Lets the provider edit all details of a draft apprenticeship. |
| `EditApprenticeship` | `{providerId}/apprentices/{apprenticeshipHashedId}/edit` | Yes | Lets the provider edit details for an apprenticeship record. |
| `InvalidIlrChanges` | `{providerId}/apprentices/{apprenticeshipHashedId}/invalid-ilr-changes` | Yes | Shows invalid ILR changes for an apprentice and allows acknowledgement or deletion of alerts. |
| `Learner.LearnerSelectedForNewCohort` | `{providerId}/unapproved/add/learners/select/{learnerDataId}` | Yes | Redirects after a learner is selected to add to a new cohort. |
| `Learner.LearnerToBeAddedToCohort` | `{providerId}/unapproved/add-another/learners/select/{learnerDataId}` | Yes | Redirects after a learner is selected to be added to an existing cohort. |
| `Learner.SelectMultipleLearnerRecords` | `{providerId}/unapproved/add/learners/select-multiple` | Yes | Lets the provider select multiple learners to add to a cohort. |
| `NewCohortSelectEmployer` | `{providerId}/unapproved/add/select-employer` | Yes | Lets the provider search for and select an employer to add apprentices for. |
| `NewCohortSelectEmployerRedirect` | `{providerId}/unapproved/add/select-employer-redirect` | Yes | Redirects the user after selecting an employer, to begin learner selection for a new cohort. |
| `ProviderAccountIndex` | — | Yes | Redirects the user to their cohort page after sign-in. |
| `ProviderSignOut` | `signout` | Yes | Signs the user out of the application. |
| `RecognisePriorLearning` | `{providerId}/unapproved/{cohortReference}/apprentices/{DraftApprenticeshipHashedId}/recognise-prior-learning` | Yes | Lets the user indicate if the apprentice has prior learning to be recognised. |
| `RecognisePriorLearningData` | `{providerId}/unapproved/{cohortReference}/apprentices/{DraftApprenticeshipHashedId}/recognise-prior-learning-data` | Yes | Collects details and adjustments due to prior learning for the apprenticeship. |
| `RecognisePriorLearningDataRemove` | `{providerId}/unapproved/{cohortReference}/apprentices/{DraftApprenticeshipHashedId}/recognise-prior-learning-data-remove` | Yes | Removes any prior learning data previously entered for the apprentice. |
| `RequestRestart` | `{providerId}/apprentices/{apprenticeshipHashedId}/datalock/requestrestart` | Yes | Lets the user choose how they want to fix a data lock mismatch for an apprentice. |
| `SelectCourse` | `{providerId}/unapproved/{cohortReference}/apprentices/add/select-course` | Yes | Lets the user select an apprenticeship training course for the new apprentice. |
| `SelectLearnerRecord` | `{providerId}/unapproved/add/learners/select` | Yes | Lets the provider search and select a single learner to add to a cohort. |
| `SelectMultipleChangeEmployer` | `{providerId}/unapproved/add/change-employer` | Yes | Lets the provider search by employer for changing employer in a multi-select action. |
| `SelectMultipleChangeEmployerRedirect` | `{providerId}/unapproved/add/change-employer-redirect` | Yes | Redirects after changing employer selection in a multi-select action. |
| `SelectMultipleLearnerRecords` | `{providerId}/unapproved/add/learners/select-multiple` | Yes | Lets the user search and select multiple learner records using filters. |
| `SelectMultipleLearnerRecordsAdd` | `{providerId}/unapproved/add/learners/select-multiple-add` | Yes | Handles adding a selection in the multiple learner records page. |
| `SelectMultipleLearnerRecordsFilter` | `{providerId}/unapproved/add/learners/select-multiple-filter` | Yes | Handles filtering in the multiple learner records page. |
| `SelectMultipleLearnerRecordsRemove` | `{providerId}/unapproved/add/learners/select-multiple-remove` | Yes | Handles removing a learner from the selection in the multiple learner records page. |
| `SelectMultipleLearnerRecordsRemoveAll` | `{providerId}/unapproved/add/learners/select-multiple-remove-all` | Yes | Handles removing all selected learners in the multiple learner records page. |
| `SelectMultipleLearnerRecordsSort` | `{providerId}/unapproved/add/learners/select-multiple-sort` | Yes | Handles sorting the learners in the multiple learner records page. |
| `SuccessSaveDraft` | `{providerId}/unapproved/add/file-upload/success-save-draft` | Yes | Shows confirmation when apprenticeships uploaded by file have been saved as drafts. |
| `SuccessSendToEmployer` | `{providerId}/unapproved/add/file-upload/success` | Yes | Shows confirmation when apprenticeships uploaded by file have been sent to the employer. |
| `UpdateDataLockConfirm` | `{providerId}/apprentices/{apprenticeshipHashedId}/datalock/confirm` | Yes | Lets the provider confirm a data lock fix request for an apprentice. |
| `UpdateDateLock` | `{providerId}/apprentices/{apprenticeshipHashedId}/datalock` | Yes | Lets the user confirm how to fix a data lock date mismatch for the apprenticeship. |
| `setReference` | `{providerId}/unapproved/{cohortReference}/apprentices/{DraftApprenticeshipHashedId}/reference` | Yes | Lets the user set a reference value for the apprentice draft record. |
| `signed-out` | `~/signed-out` | No | Shows the signed-out page or redirects after sign out. |

## Form fields

Field definitions only: no values a user enters are recorded.

### `Apprentice.ConfirmEditApprenticeship`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `ConfirmChanges` | radios | Do you want to make these changes? | — | required | Yes, change these details, No, don't change these details |

### `Apprentice.EditApprenticeshipCourse`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `CourseCode` | select | Apprenticeship training course | — | — | — |

### `Apprentice.SelectDeliveryModelForEdit`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `DeliveryModel` | radios | Select delivery model | — | — | — |

### `ApprenticeConfirmEmployer`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Confirm` | radios | Is this the new employer you'd like to move the learner record to? | — | required; cannot change to Flexi-Job Agency employer for Portable Flexi-Job delivery model | Yes, confirm, No, choose a different employer |

### `ApprenticeDelete`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `DeleteConfirmed` | radios | Are you sure you want to remove the record for? | — | required; must be confirmed to proceed with deletion | Yes, remove the record, No, don't remove this learner |

### `ApprenticeEmail`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Email` | text | Email address | — | — | — |

### `ApprenticePrice`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `EmploymentPrice` | text | — | — | required when delivery model is 'PortableFlexiJob'; must be at least 1; must not exceed Price; at most the value of Price | — |
| `Price` | text | — | — | required; must be at least 1; at most 100000 | — |

### `ApprenticeReviewApprenticeshipUpdates`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `ApproveAddStandardToTraining` | radios | Would you like to? | — | required when the course code is invalid; must be selected | Add this standard to your standard training venues, Reject these changes |
| `ApproveChanges` | radios | Are you happy to approve these changes? | — | required when the course code is valid; must be selected | Yes, approve these changes, No, reject these changes |
| `UndoChanges` | radios | Do you want to undo these changes? | — | — | Yes, undo these changes, No, keep these changes |

### `ApprenticeSelectDeliveryModel`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `DeliveryModel` | radios | Select delivery model | — | required | — |

### `ApprenticeSelectEmployer`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `searchTerm` | text | Search by employer name, account name or agreement ID | — | — | — |

### `ApprenticeViewApprenticeshipUpdates`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `UndoChanges` | radios | Do you want to undo these changes? | — | required; must be selected | Yes, undo these changes, No, keep these changes |

### `ApprenticesIndex`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `searchTerm` | text | Search by learner name or unique learner number (ULN) | — | — | — |
| `selectedEmployer` | select | Employer | — | — | — |
| `selectedCourse` | select | Training course | — | — | — |
| `selectedStatus` | select | Learner confirmation | — | — | — |
| `selectedStartDate` | select | Planned start date | — | — | — |
| `selectedEndDate` | select | Planned end date | — | — | — |
| `selectedAlert` | select | Alert | — | — | — |
| `selectedApprenticeConfirmation` | select | — | — | — | — |
| `selectedDeliveryModel` | select | Training delivery model | — | — | — |

### `ChangeOption`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SelectedOption` | radios | — | — | required; must not be the same as the current option | Confirm option at a later date |

### `ChangeVersion`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SelectedVersion` | radios | — | — | — | — |

### `Cohort.ConfirmEmployer`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Confirm` | radios | Is this the employer you'd like to add learner details for? | — | required | Yes, use, No, choose a different employer |

### `Cohort.Delete`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Confirm` | radios | Are you sure you want to remove this entire cohort and all the learners in it? | — | required | Yes, remove cohort, No, don't remove cohort |

### `Cohort.Details`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `RplVerified` | checkboxes | — | — | required and true when 'ShowRplConfirmation' is true and selection is 'Send' or 'Approve' | I confirm I’ve checked RPL for each apprentice and added details where needed |
| `selection` | radios | — | — | required | — |
| `approvemessage` | textarea | — | — | — | — |
| `sendmessage` | textarea | — | — | — | — |

### `Cohort.FileUploadAmendedFile`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Confirm` | radios | Are you sure you want to upload an amended file? | — | required | Yes, No |

### `Cohort.FileUploadDiscard`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `FileDiscardConfirmed` | radios | — | — | required | Yes, No |

### `Cohort.FileUploadReview`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SelectedOption` | radios | — | — | required; must be selected | — |

### `Cohort.SelectAddDraftApprenticeshipJourney`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Selection` | radios | Do you want to create a new cohort? | — | required; must be selected | Yes, create a new cohort, No, add to an existing cohort |

### `Cohort.SelectCourse`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `CourseCode` | select | Apprenticeship training course | — | required; must not be empty | — |

### `Cohort.SelectDeliveryModel`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `DeliveryModel` | radios | Select delivery model | — | required | — |

### `Cohort.SelectDraftApprenticeshipsEntryMethod`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Selection` | radios | How do you want to add learner details? | — | required; must be selected | Choose details from ILR (individual learner record), Add 1 or more learners from ILR (individual learner record), Upload a CSV file, Manually add details |

### `Cohort.SelectHowManyLearnersToAdd`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Selection` | radios | How many learners would you like to add? | — | — | 1 learner at a time, 2 or more learners at once |

### `Cohort.SelectHowToAddApprentice`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Selection` | radios | How do you want to add learner details? | — | required; must be selected | Choose details from ILR (individual learner record), Manually add details |

### `ConfirmRestart`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SendRequestToEmployer` | radios | Do you want to ask the employer to make these changes? | — | required | Yes, request this change, No, leave for now |

### `DeclinedChanges`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `deleteAlertField` | radios | Do you want to delete this alert? (Model.RequestSets.Count > 1) { } | — | — | Yes, delete the alert, No, keep the alert |

### `DraftApprenticeship.AddAnotherSelectMethod`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Selection` | radios | How do you want to add learner details? | — | required | Choose details from ILR (Individual learner record), Manually add details |

### `DraftApprenticeship.EditDraftApprenticeshipCourse`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `CourseCode` | select | Apprenticeship training course | — | required | — |

### `DraftApprenticeship.SelectDeliveryModelForEdit`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `DeliveryModel` | radios | Select delivery model | — | required | — |

### `DraftApprenticeship.SelectOptions`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SelectedOption` | radios | Select a standard option from the list | — | required | Confirm option at a later date |

### `DraftApprenticeship.SetReference`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Reference` | text | Reference | — | — | — |

### `DraftApprenticeshipEdit`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Uln` | text | Unique learner number | — | — | — |
| `FirstName` | text | First name | — | — | — |
| `LastName` | text | Last name | — | — | — |
| `Email` | text | Email address | — | — | — |
| `BirthDay` | number | Day | — | — | — |
| `BirthMonth` | number | Month | — | — | — |
| `BirthYear` | number | Year | — | — | — |
| `StartMonth` | number | Month | — | — | — |
| `StartYear` | number | Year | — | — | — |
| `EndMonth` | number | Month | — | — | — |
| `EndYear` | number | Year | — | — | — |
| `EmploymentEndMonth` | number | Month | — | — | — |
| `EmploymentEndYear` | number | Year | — | — | — |
| `Cost` | text | Total agreed apprenticeship price (excluding VAT) | — | — | — |
| `EmploymentPrice` | text | Agreed training price for this period of employment (excluding VAT) | — | — | — |
| `Reference` | text | Reference (optional) | — | — | — |

### `EditApprenticeship`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `FirstName` | text | — | — | — | — |
| `LastName` | text | — | — | — | — |
| `Email` | text | Email address | — | — | — |
| `BirthDay` | number | — | — | — | — |
| `BirthMonth` | number | — | — | — | — |
| `BirthYear` | number | — | — | — | — |
| `StartMonth` | number | — | — | — | — |
| `StartYear` | number | — | — | — | — |
| `EndMonth` | number | — | — | — | — |
| `EndYear` | number | — | — | — | — |
| `EmploymentEndMonth` | number | Month | — | — | — |
| `EmploymentEndYear` | number | Year | — | — | — |
| `EmploymentPrice` | number | Agreed training price for this period of employment (excluding VAT) | — | — | — |
| `Cost` | number | — | — | — | — |
| `ProviderReference` | text | — | — | — | — |

### `InvalidIlrChanges`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `deleteAlertField` | radios | Do you want to delete this alert? (Model.RequestSets.Count > 1) { } | — | — | Yes, delete the alert, No, keep the alert |

### `NewCohortSelectEmployer`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `searchTerm` | text | Search by employer name, account name or agreement ID | — | — | — |

### `RecognisePriorLearning`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `IsTherePriorLearning` | radios | Recognition of prior learning (RPL) | — | — | Yes, No |

### `RecognisePriorLearningData`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `TrainingTotalHours` | text | Total off-the-job training time for this apprenticeship standard | — | — | — |
| `DurationReducedByHours` | text | Off-the-job training time reduction due to prior learning | — | — | — |
| `IsDurationReducedByRpl` | radios | Have you reduced the actual apprenticeship duration due to RPL? | — | — | Yes, No |
| `DurationReducedBy` | text | — | — | — | — |
| `PriceReduced` | text | Price reduction due to prior learning | — | — | — |

### `RequestRestart`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SubmitStatusViewModel` | radios | How do you want to fix the mismatch? | — | required | Ask the employer to fix the mismatch, I'll update the ILR later |

### `SelectCourse`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `CourseCode` | select | Apprenticeship training course | — | required | — |

### `SelectLearnerRecord`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `searchTerm` | text | Search name or ULN of learner | — | — | — |
| `FilterModel.StartMonth` | select | — | — | — | — |
| `FilterModel.StartYear` | select | — | — | — | — |
| `FilterModel.CourseCode` | select | — | — | — | — |
| `FilterModel.LearningType` | select | — | — | — | — |
| `OnlyShowLearnersLinkedToEmployer` | checkboxes | — | — | — | true |

### `SelectMultipleChangeEmployer`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `searchTerm` | text | Search by employer name, account name or agreement ID | — | — | — |

### `SelectMultipleLearnerRecords`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `searchTerm` | text | Search name or ULN of learner | — | — | — |
| `FilterModel.StartMonth` | select | — | — | — | — |
| `FilterModel.StartYear` | select | — | — | — | — |
| `FilterModel.CourseCode` | select | — | — | — | — |
| `FilterModel.LearningType` | select | — | — | — | — |
| `OnlyShowLearnersLinkedToEmployer` | checkboxes | — | — | — | true |

### `UpdateDataLockConfirm`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SubmitStatusViewModel` | radios | Do you want to request? | — | — | Yes, request, No, leave for now |

### `UpdateDateLock`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SubmitStatusViewModel` | radios | How do you want to fix the mismatch? | — | required | Request these details are updated to match the ILR, Leave for now |

