# User journeys: SkillsFundingAgency/das-employercommitments-v2

Generated from `master/src`: 119 pages, 107 transitions, 5 journeys. 🔒 means sign-in is required. Dotted arrows return to a hub.

## Change Training Provider for an Apprentice

Employer starts the process to change an apprentice's training provider, enters the details, and submits the request.

```mermaid
flowchart LR
  p0["ChangeProviderInform 🔒"] --> p1["EnterNewTrainingProvider 🔒"]
  p1["EnterNewTrainingProvider 🔒"] -->|"when editing mode is active"| p2["ConfirmDetailsAndSendRequest 🔒"]
  p2["ConfirmDetailsAndSendRequest 🔒"] -->|"after submitting the request"| p3["ChangeProviderRequestedConfirmation 🔒"]
```

## Stop an Apprentice’s Training

Employer chooses to stop an apprenticeship, provides stop details, and confirms the stop status.

```mermaid
flowchart LR
  p0["WhyStopApprenticeship 🔒"] -->|"when reason is LeftEmployment, ChangeProvider, Withdrawn, or ProviderCorrectsApprenticeRecord"| p1["StopApprenticeship 🔒"]
  p1["StopApprenticeship 🔒"] -->|"after entering stop details"| p2["HasTheApprenticeBeenMadeRedundant 🔒"]
  p2["HasTheApprenticeBeenMadeRedundant 🔒"] -->|"after recording redundancy status"| p3["ConfirmStop 🔒"]
  p3["ConfirmStop 🔒"] -->|"if stopping the apprenticeship as part of Change of Provider journey"| p4["ApprenticeshipStoppedInform 🔒"]
```

## Review and Approve a Cohort

Employer reviews the details of an unapproved cohort and approves it, resulting in apprentices being added.

```mermaid
flowchart LR
  p0["Draft 🔒"] --> p1["CohortDetails 🔒"]
  p1["CohortDetails 🔒"] --> p2["ConfirmDelete 🔒"]
```

## Select Whose Details for Provider Change

Employer starts the provider change process and chooses who will enter the new course and price details.

```mermaid
flowchart LR
  p0["ChangeProviderInform 🔒"] --> p1["EnterNewTrainingProvider 🔒"]
  p1["EnterNewTrainingProvider 🔒"] -->|"when editing mode is not active"| p2["WhoWillEnterTheDetails 🔒"]
  p2["WhoWillEnterTheDetails 🔒"] -->|"when EmployerWillAdd is true"| p3["WhatIsTheNewStartDate 🔒"]
  p3["WhatIsTheNewStartDate 🔒"] -->|"if Edit is false"| p4["WhatIsTheNewEndDate 🔒"]
  p4["WhatIsTheNewEndDate 🔒"] -->|"if Edit is false"| p5["WhatIsTheNewPrice 🔒"]
  p5["WhatIsTheNewPrice 🔒"] --> p6["ConfirmDetailsAndSendRequest 🔒"]
  p6["ConfirmDetailsAndSendRequest 🔒"] -->|"after submitting the request"| p7["ChangeProviderRequestedConfirmation 🔒"]
```

## Reject Edit to Apprentice End Date

Employer is asked to confirm the end date; if not correct, proceeds to edit end date.

```mermaid
flowchart LR
  p0["ConfirmHasValidEndDateChanges 🔒"] -->|"if end date is not confirmed"| p1["ApprenticeEditEndDate 🔒"]
  p1["ApprenticeEditEndDate 🔒"] -->|"after saving the updated end date"| p2["ApprenticeDetail 🔒"]
```

## Pages

| Page | Route | Sign-in | Purpose |
| --- | --- | --- | --- |
| `Apprentice.ApprenticeshipApprovalRequestConfirmed` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/approvals/confirmed` | Yes | Shows confirmation that an apprenticeship approval request has been accepted. |
| `Apprentice.ApprenticeshipApprovalRequestConfirmedLegacy` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/approvals/{approvalRequestId:guid}/confirmed` | Yes | Redirects the user to the page confirming approval of an apprenticeship request. |
| `Apprentice.ApprenticeshipNeverStarted` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/details/apprenticeshipneverstarted` | Yes | Shows information when the apprenticeship has never started. |
| `Apprentice.ApprenticeshipNotEnded` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/details/apprenticeshipnotended` | Yes | Shows information when the apprenticeship has not ended. |
| `Apprentice.ApprenticeshipStoppedInform` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/change-provider/apprenticeshipStopped` | Yes | Informs the user that the apprenticeship has been stopped, typically after confirming. |
| `Apprentice.ChangeHistory` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/change-history` | Yes | Displays the change history for a specific apprentice. |
| `Apprentice.ChangeOption` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/change-option` | Yes | Lets the user select a new option for the apprenticeship. |
| `Apprentice.ChangePayments` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/payments` | Yes | Lets the employer confirm pausing or resuming payments to the training provider. |
| `Apprentice.ChangeStatus` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/details/changestatus` | Yes | Lets the user change the status of the apprenticeship. |
| `Apprentice.ChangeVersion` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/change-version` | Yes | Lets the user change the version of the apprenticeship. |
| `Apprentice.ConfirmEditApprenticeship` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/edit/confirm` | Yes | Lets the employer confirm if they want to make the proposed changes to the apprenticeship. |
| `Apprentice.ConfirmHasNotStop` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/details/confirmHasNotStop` | Yes | Asks the employer to confirm whether the apprenticeship has stopped or not. |
| `Apprentice.ConfirmHasNotStopChanges` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/details/confirmHasNotStop` | Yes | Lets the user confirm whether the apprenticeship should be stopped or not. |
| `Apprentice.ConfirmHasValidEndDate` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/details/confirmHasValidEndDate` | Yes | Asks the employer to confirm if the planned apprenticeship end date is correct. |
| `Apprentice.ConfirmHasValidEndDateChanges` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/details/confirmHasValidEndDate` | Yes | Lets the user confirm that the apprenticeship end date is valid. |
| `Apprentice.ConfirmStop` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/details/confirmStop` | Yes | Lets the employer confirm that they wish to stop the apprenticeship. |
| `Apprentice.ConfirmWhenApprenticeshipStopped` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/details/confirmWhenApprenticeshipStopped` | Yes | Allows the user to confirm if the provided apprenticeship stop date is correct. |
| `Apprentice.DataLockRequestChanges` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/changes/request` | Yes | Allows the user to approve or reject requested changes due to data lock. |
| `Apprentice.DataLockRequestRestart` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/changes/restart` | Yes | Allows the user to restart the apprenticeship after a data lock request. |
| `Apprentice.EditApprenticeship` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/edit` | Yes | Lets the user edit details of the apprenticeship. |
| `Apprentice.GetAllChangeHistory` | `{accountHashedId}/apprentices/change-history` | Yes | Displays the change history for all apprentices in the account. |
| `Apprentice.GetApprenticeshipApprovalRequest` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/approvals` | Yes | Lets the employer review and approve pending changes to an apprentice record. |
| `Apprentice.GetApprenticeshipApprovalRequestLegacy` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/approvals/{approvalRequestId:guid}` | Yes | Redirects the user to the current apprenticeship approval request page. |
| `Apprentice.HasTheApprenticeBeenMadeRedundant` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/details/madeRedundant` | Yes | Lets the user record whether the apprentice has been made redundant. |
| `Apprentice.PostApprenticeshipApprovalRequest` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/approvals` | Yes | Allows the user to approve or decline requested changes to an apprenticeship. |
| `Apprentice.ReconfirmHasNotStop` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/details/reconfirmHasNotStop` | Yes | Lets the user reconfirm that the apprenticeship has not stopped. |
| `Apprentice.ReconfirmHasNotStopChangesAsync` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/details/reconfirmHasNotStop` | Yes | Lets the user confirm that the apprenticeship has not been stopped. |
| `Apprentice.ResendEmailInvitation` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/details/resend-email-invitation` | Yes | Resends an email invitation to the apprentice. |
| `Apprentice.ReviewApprenticeshipUpdates` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/changes/review` | Yes | Allows the user to approve or undo submitted changes to the apprenticeship. |
| `Apprentice.SelectCourseForEdit` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/edit/select-course` | Yes | Lets the user select a training course for editing apprentice details. |
| `Apprentice.SelectDeliveryModelForEdit` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/edit/select-delivery-model` | Yes | Lets the user select the delivery model for an apprenticeship during editing. |
| `Apprentice.SetCourseForEdit` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/edit/select-course` | Yes | Updates the apprenticeship with the selected training course. |
| `Apprentice.SetDeliveryModelForEdit` | `{accountHashedId}/apprentices/{ApprenticeshipHashedId}/edit/select-delivery-model` | Yes | Updates the apprenticeship with the selected delivery model. |
| `Apprentice.StopApprenticeship` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/details/stop` | Yes | Starts the process to stop an apprenticeship. |
| `Apprentice.ViewApprenticeshipUpdates` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/changes/view` | Yes | Displays pending updates for the apprenticeship. |
| `Apprentice.ViewApprovalRequestAlerts` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/view-alerts` | Yes | Lets the employer view alerts related to approval requests for the apprentice. |
| `Apprentice.WhyStopApprenticeship` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/details/whystopapprenticeship` | Yes | Lets the user select a reason for stopping the apprenticeship. |
| `ApprenticeDetail` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/details` | Yes | Shows detailed information for a single apprentice. |
| `ApprenticeEditEndDate` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/details/editenddate` | Yes | Lets the user edit the planned end date for the apprenticeship training. |
| `ApprenticeViewUpdates` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/changes/view` | Yes | Lets the employer confirm if they want to undo changes made to an apprentice's record. |
| `ApprenticesDownload` | `{accountHashedId}/apprentices/download` | Yes | Lets the user download a file containing apprentice information. |
| `ApprenticesIndex` | `{accountHashedId}/apprentices` | Yes | Displays a list of apprentices and allows searching and filtering. |
| `ApprenticeshipNeverStarted` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/details/apprenticeshipneverstarted` | Yes | Lets the user indicate that an apprenticeship never started. |
| `CancelChangeOfProviderRequest` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/change-provider/cancel` | Yes | Allows the employer to cancel a pending request to change the apprentice's training provider. |
| `CancelInProgressChangeOfCircumstance` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/cancel-change-of-circumstance` | Yes | Cancels a change of circumstance for an apprenticeship. |
| `ChangeOption` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/change-option` | Yes | Allows the employer to select a new option for the apprentice’s course. |
| `ChangePayments` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/payments` | Yes | Lets the employer confirm pausing or resuming payments to the training provider. |
| `ChangeProviderInform` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/change-provider` | Yes | Informs the user about changing the training provider for an apprenticeship. |
| `ChangeProviderRequestedConfirmation` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/change-provider/change-provider-requested/{providerId}` | Yes | Shows confirmation that the request to change the training provider has been submitted. |
| `ChangeVersion` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/change-version` | Yes | Allows the employer to select a new version for the apprentice’s programme. |
| `Cohort.AddDraftApprenticeship` | `{accountHashedId}/unapproved/add/apprenticeship` | Yes | — |
| `Cohort.AddDraftApprenticeshipOrRoute` | `{accountHashedId}/unapproved/add/apprenticeship` | Yes | — |
| `Cohort.AgreementNotSigned` | `{accountHashedId}/unapproved` | Yes | — |
| `Cohort.Apprentice` | `{accountHashedId}/unapproved/add/apprentice` | Yes | — |
| `Cohort.Approved` | `{accountHashedId}/unapproved/{cohortReference}/approved` | Yes | — |
| `Cohort.Assign` | `{accountHashedId}/unapproved/add/assign` | Yes | Lets the employer choose who will add apprentices and optionally enter a message. |
| `Cohort.ConfirmDelete` | `{accountHashedId}/unapproved/{cohortReference}/delete` | Yes | Lets the employer confirm the deletion of a cohort. |
| `Cohort.ConfirmProvider` | `{accountHashedId}/unapproved/add/confirm-provider` | Yes | Lets the employer confirm if the selected training provider is the main provider. |
| `Cohort.Delete` | `{accountHashedId}/unapproved/{cohortReference}/delete` | Yes | — |
| `Cohort.Details` | `{accountHashedId}/unapproved/{cohortReference}` | Yes | — |
| `Cohort.Draft` | `{accountHashedId}/unapproved/draft` | Yes | — |
| `Cohort.Finished` | `{accountHashedId}/unapproved/add/finished` | Yes | — |
| `Cohort.Index` | `{accountHashedId}/unapproved/add` | Yes | — |
| `Cohort.SaveDraftApprenticeship` | `{accountHashedId}/unapproved` | Yes | — |
| `Cohort.SelectAcceptedLevyTransferConnection` | `{accountHashedId}/unapproved/add/select-funding/select-accepted-levy-connection` | Yes | Lets the employer select an accepted levy transfer connection for funding. |
| `Cohort.SelectCourse` | `{accountHashedId}/unapproved/add/select-course` | Yes | — |
| `Cohort.SelectDeliveryModel` | `{accountHashedId}/unapproved/add/select-delivery-model` | Yes | — |
| `Cohort.SelectDirectTransferConnection` | `{accountHashedId}/unapproved/add/select-funding/select-direct-connection` | Yes | Allows the user to select a direct transfer connection for funding apprenticeships. |
| `Cohort.SelectFunding` | `{accountHashedId}/unapproved/add/select-funding` | Yes | Lets the employer select a funding type for the apprenticeship. |
| `Cohort.SelectFundingType` | `{accountHashedId}/unapproved/add/select-funding` | Yes | Lets the employer select the funding type for adding apprentices to a cohort. |
| `Cohort.SelectLegalEntity` | `{accountHashedId}/unapproved/legalEntity/create` | Yes | Lets the employer select the legal entity that is named on the contract with the training provider. |
| `Cohort.SelectProvider` | `{accountHashedId}/unapproved/add/select-provider` | Yes | Allows the user to select a training provider to add apprenticeships. |
| `Cohort.Sent` | `{accountHashedId}/unapproved/{cohortReference}/sent` | Yes | Shows confirmation that a cohort has been sent to the training provider. |
| `Cohort.SetDeliveryModel` | `{accountHashedId}/unapproved/add/select-delivery-model` | Yes | Lets the employer select the delivery model for apprenticeships in a cohort. |
| `Cohort.SetReservation` | `{accountHashedId}/unapproved/add/set-reservation` | Yes | Lets the employer set a reservation for apprenticeships. |
| `Cohort.WithTrainingProvider` | `{accountHashedId}/unapproved/with-training-provider` | Yes | Shows cohorts with a training provider assigned. |
| `Cohort.WithTransferSender` | `{accountHashedId}/unapproved/with-transfer-sender` | Yes | Shows cohorts with a transfer sender assigned. |
| `CohortDetails` | `{accountHashedId}/unapproved/{cohortReference}` | Yes | Shows the cohort details and lets the employer choose an action such as approve, send, view employer agreement, or return to homepage. |
| `CohortReview` | `{accountHashedId}/unapproved` | Yes | Lets the employer review unapproved cohorts. |
| `ConfirmDetailsAndSendRequest` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/change-provider/confirm-details` | Yes | Lets the employer review and submit the request to change the training provider for the apprentice. |
| `DeleteDraftApprenticeship` | `{AccountHashedId}/unapproved/{cohortReference}/apprentices/{DraftApprenticeshipHashedId}/Delete` | Yes | Lets the user confirm whether to delete a draft apprenticeship record. |
| `Details` | `{AccountHashedId}/unapproved/{cohortReference}/apprentices/{DraftApprenticeshipHashedId}` | Yes | Shows the details of a specific draft apprenticeship. |
| `Details-View` | `{AccountHashedId}/unapproved/{cohortReference}/apprentices/{DraftApprenticeshipHashedId}/view` | Yes | Shows a read-only view of a specific draft apprenticeship. |
| `DraftApprenticeship.AddDraftApprenticeshipDetails` | `{AccountHashedId}/unapproved/{cohortReference}/apprentices/add-another` | Yes | Allows entry of details about a new draft apprenticeship. |
| `DraftApprenticeship.AddNewDraftApprenticeship` | `{AccountHashedId}/unapproved/{cohortReference}/apprentices/add` | Yes | Starts the process to add a new draft apprenticeship. |
| `DraftApprenticeship.DeleteDraftApprenticeship` | `{AccountHashedId}/unapproved/{cohortReference}/apprentices/{DraftApprenticeshipHashedId}/Delete` | Yes | Confirms deletion of a draft apprenticeship. |
| `DraftApprenticeship.EditDraftApprenticeship` | `{AccountHashedId}/unapproved/{cohortReference}/apprentices/{DraftApprenticeshipHashedId}` | Yes | Allows editing of an existing draft apprenticeship. |
| `DraftApprenticeship.SelectCourse` | `{AccountHashedId}/unapproved/{cohortReference}/apprentices/add/select-course` | Yes | Lets the user select a training course for a new draft apprenticeship. |
| `DraftApprenticeship.SelectCourseForEdit` | `{AccountHashedId}/unapproved/{cohortReference}/apprentices/{DraftApprenticeshipHashedId}/edit/select-course` | Yes | Lets the user select a new course while editing a draft apprenticeship. |
| `DraftApprenticeship.SelectDeliveryModel` | `{AccountHashedId}/unapproved/{cohortReference}/apprentices/add/select-delivery-model` | Yes | Lets the user select how the apprenticeship will be delivered. |
| `DraftApprenticeship.SelectDeliveryModelForEdit` | `{AccountHashedId}/unapproved/{cohortReference}/apprentices/{DraftApprenticeshipHashedId}/edit/select-delivery-model` | Yes | Lets the user select a new delivery model for an apprenticeship being edited. |
| `DraftApprenticeship.SelectOption` | `{AccountHashedId}/unapproved/{cohortReference}/apprentices/{DraftApprenticeshipHashedId}/select-option` | Yes | Lets the user select an option for a draft apprenticeship. |
| `DraftApprenticeship.SetCourseForEdit` | `{AccountHashedId}/unapproved/{cohortReference}/apprentices/{DraftApprenticeshipHashedId}/edit/select-course` | Yes | Processes the update of the course for an edited apprenticeship. |
| `DraftApprenticeship.SetDeliveryModel` | `{AccountHashedId}/unapproved/{cohortReference}/apprentices/add/select-delivery-model` | Yes | Processes the selection of the delivery model for a new apprenticeship. |
| `DraftApprenticeship.SetDeliveryModelForEdit` | `{AccountHashedId}/unapproved/{cohortReference}/apprentices/{DraftApprenticeshipHashedId}/edit/select-delivery-model` | Yes | Processes the selection of the delivery model for an edited apprenticeship. |
| `EditApprenticeship` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/edit` | Yes | Allows the employer to make changes to apprentice details. |
| `EditDraftApprenticeshipDisplay` | `{AccountHashedId}/unapproved/{cohortReference}/apprentices/{DraftApprenticeshipHashedId}/edit-display` | Yes | Allows the user to edit the details of a draft apprenticeship. |
| `EditStopDateOption` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/details/editstopdate` | Yes | Allows the user to specify a new apprenticeship stop date. |
| `EnterNewTrainingProvider` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/change-provider/select-provider` | Yes | Lets the user select a new training provider for the apprenticeship. |
| `HasTheApprenticeBeenMadeRedundant` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/details/madeRedundant` | Yes | Allows the employer to indicate if the apprentice has been made redundant. |
| `Home.Index` | `{accountHashedId}` | Yes | Displays the home or dashboard page for an employer account. |
| `Inform` | `{accountHashedId}/unapproved/Inform` | Yes | Informs the employer about adding apprenticeships. |
| `PaymentOrder.ProviderPaymentOrder` | `accounts/{accountHashedId}/apprentices/manage/paymentorder` | Yes | Lets the employer view and manage the payment order for provider payments. |
| `PaymentsPausedConfirmation` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/payments/paused` | Yes | Shows confirmation that payments to the training provider have been paused. |
| `PaymentsResumedConfirmation` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/payments/resumed` | Yes | Shows confirmation that payments to the training provider have been resumed. |
| `PostEditStopDate` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/details/editstopdate` | Yes | Updates the stop date for an apprenticeship. |
| `ProviderPaymentOrder` | `accounts/{accountHashedId}/apprentices/manage/paymentorder` | Yes | Lets the employer set the priority order of training providers for payments. |
| `SendRequestNewTrainingProvider` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/change-provider/send-request` | Yes | Lets the user confirm sending a request to change the training provider. |
| `TransferRequest.TransferConfirmation` | `{accountHashedId}/sender/transfers/{transferRequestHashedId}/confirmation` | Yes | Lets the employer confirm what to do next after a transfer request. |
| `TransferRequest.TransferDetailsForReceiver` | `{accountHashedId}/receiver/transfers/{transferRequestHashedId}` | Yes | Shows the transfer request details to the receiving employer. |
| `TransferRequest.TransferDetailsForSender` | `{accountHashedId}/sender/transfers/{transferRequestHashedId}` | Yes | Lets the employer review and confirm acceptance or rejection of a transfer request as sender. |
| `ViewAgreement` | `{accountHashedId}/unapproved/viewAgreement` | Yes | Shows the employer agreement for review. |
| `ViewChanges` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/view-changes` | Yes | Lets the employer view changes made to the apprentice record. |
| `WhatIsTheNewEndDate` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/change-provider/end-date` | Yes | Lets the employer provide the new planned training end date with the new training provider. |
| `WhatIsTheNewPrice` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/change-provider/price` | Yes | Lets the employer enter the agreed price of completing the training with the new provider. |
| `WhatIsTheNewStartDate` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/change-provider/start-date` | Yes | Lets the employer specify the start date with the new training provider. |
| `WhenToApplyStopApprentice` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/details/stop` | Yes | Lets the employer specify when to stop an apprentice's training. |
| `WhoWillEnterTheDetails` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/change-provider/who-enter-details` | Yes | Lets the user select who will enter the new course dates and price for the apprenticeship. |
| `WhyStopApprenticeship` | `{accountHashedId}/apprentices/{apprenticeshipHashedId}/details/whystopapprenticeship` | Yes | Allows the employer to indicate the reason for stopping an apprenticeship. |

## Form fields

Field definitions only: no values a user enters are recorded.

### `Apprentice.ChangePayments`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `ChangeConfirmed` | radios | Do you want to payments to your training provider? | — | required | true, No |

### `Apprentice.ConfirmEditApprenticeship`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `ConfirmChanges` | radios | Do you want to make these changes? | — | required | Yes, change these details, No, don't change these details |

### `Apprentice.ConfirmHasNotStop`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `StopConfirmed` | radios | — | — | required | Yes, this apprenticeship has stopped, No, this apprenticeship has not stopped |

### `Apprentice.ConfirmHasValidEndDate`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `EndDateConfirmed` | radios | — | — | required | No, that is the wrong date, No, that is the wrong date |

### `Apprentice.ConfirmStop`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `StopConfirmed` | radios | — | — | required | Yes, stop this training, No, go back to learner details |

### `Apprentice.ConfirmWhenApprenticeshipStopped`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `IsCorrectStopDate` | radios | — | — | required | Yes, that date is correct, No, that is the wrong date |

### `Apprentice.DataLockRequestChanges`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `AcceptChanges` | radios | Are you happy to approve these changes? | — | required | Yes, approve these changes, No, reject these changes |

### `Apprentice.EditApprenticeship`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `FirstName` | text | — | — | — | — |
| `LastName` | text | — | — | — | — |
| `BirthDay` | text | — | — | — | — |
| `BirthMonth` | text | — | — | — | — |
| `BirthYear` | text | — | — | — | — |
| `StartMonth` | text | — | — | — | — |
| `StartYear` | text | — | — | — | — |
| `EndMonth` | text | — | — | — | — |
| `EndYear` | text | — | — | — | — |
| `EmploymentEndMonth` | number | Month | — | — | — |
| `EmploymentEndYear` | number | Year | — | — | — |
| `EmploymentPrice` | number | Agreed training price for this period of employment (excluding VAT) | — | — | — |
| `Cost` | number | — | — | — | — |
| `EmployerReference` | text | — | — | — | — |
| `Email` | text | — | — | — | — |

### `Apprentice.GetApprenticeshipApprovalRequest`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `ApproveChanges` | radios | Do you want to approve these changes? | — | required | Yes, approve these changes, No, decline changes and send messages to training provider |

### `Apprentice.ReconfirmHasNotStop`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `StopConfirmed` | checkboxes | — | — | required; must confirm the apprenticeship has not stopped | The apprenticeship has not stopped |

### `Apprentice.ReviewApprenticeshipUpdates`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `ApproveChanges` | radios | Are you happy to approve these changes? | — | required; must confirm if happy to approve the changes | Yes, approve these changes, No, reject these changes |
| `UndoChanges` | radios | Do you want to undo these changes? | — | required; must confirm if you want to undo these changes | Yes, undo these changes, No, keep these changes |

### `Apprentice.SelectDeliveryModelForEdit`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `DeliveryModel` | radios | Select delivery model | — | required | — |

### `Apprentice.WhyStopApprenticeship`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SelectedStatusChange` | radios | Select an option why you want to stop this training | — | required; must select why you want to stop this apprenticeship | — |

### `ApprenticeEditEndDate`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `EndMonth` | number | Month | — | required; must be a valid month; EndDate must be a real date (when present) | — |
| `EndYear` | number | Year | — | required; must be a valid year; EndDate must be a real date (when present) | — |

### `ApprenticeViewUpdates`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `UndoChanges` | radios | Do you want to undo these changes? | — | required | Yes, undo these changes, No, keep these changes |

### `ApprenticesIndex`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `searchTerm` | text | Search by learner name or unique learner number (ULN) | — | — | — |
| `selectedProvider` | select | Training provider | — | — | — |
| `selectedCourse` | select | Training course | — | — | — |
| `selectedEndDate` | select | Planned end date | — | — | — |
| `selectedStatus` | select | Status | — | — | — |
| `selectedAlert` | select | Alerts | — | — | — |
| `selectedApprenticeConfirmation` | select | Learner confirmation | — | — | — |

### `CancelChangeOfProviderRequest`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `CancelRequest` | radios | — | — | required | Yes, No |

### `ChangeOption`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SelectedOption` | radios | — | — | required; must be different from CurrentOption unless reverting or editing | Confirm option at a later date |

### `ChangePayments`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `ChangeConfirmed` | radios | Do you want to payments to your training provider? | — | required | true, No |

### `ChangeVersion`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SelectedVersion` | radios | — | — | required | — |

### `Cohort.Assign`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `WhoIsAddingApprentices` | radios | How would you like to add learners? | Yes | required | — |
| `Message` | textarea | — | — | When 'WhoIsAddingApprentices' is 'Provider' and not empty, must contain valid free text characters | — |

### `Cohort.ConfirmDelete`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `ConfirmDeletion` | radios | — | — | required | Yes, delete the record for, No, don't delete |

### `Cohort.ConfirmProvider`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `UseThisProvider` | radios | Is this the main training provider? | — | required; must be set | Yes, it's, No, I'd like to change the training provider |

### `Cohort.SelectAcceptedLevyTransferConnection`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `ApplicationAndSenderHashedId` | radios | — | — | required; must be set | — |

### `Cohort.SelectDirectTransferConnection`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `TransferConnectionCode` | radios | — | — | required | — |

### `Cohort.SelectFunding`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `FundingType` | radios | — | — | required; must be set | Transfer funds, Transfer funds from a connection, Reserved funds, I want to reserve new funds, Current levy funds |

### `Cohort.SelectLegalEntity`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `LegalEntityId` | radios | — | — | required; must be set | — |

### `Cohort.SelectProvider`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `ProviderId` | select | — | — | required; must be a whole number greater than zero | — |

### `CohortDetails`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `selection` | radios | — | — | required; must choose an option | — |
| `approvemessage` | textarea | — | — | — | — |
| `sendmessage` | textarea | — | — | — | — |

### `DeleteDraftApprenticeship`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `confirmDelete` | radios | — | — | required; must be selected | true |
| `ConfirmDelete` | radios | Are you sure you want to delete the record for? | — | required; must be selected | Yes, delete the record for, No, don't delete |

### `DraftApprenticeship.AddDraftApprenticeshipDetails`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `FirstName` | text | First name | — | required | — |
| `LastName` | text | Last name | — | required | — |
| `Email` | text | Email Address | — | required; must be a valid email address | — |
| `BirthDay` | text | Day | — | — | — |
| `BirthMonth` | text | Month | — | — | — |
| `BirthYear` | text | Year | — | — | — |
| `StartMonth` | text | Month | — | — | — |
| `StartYear` | text | Year | — | — | — |
| `EndMonth` | text | Month | — | — | — |
| `EndYear` | text | Year | — | — | — |
| `EmploymentEndMonth` | text | Month | — | — | — |
| `EmploymentEndYear` | text | Year | — | — | — |
| `Cost` | text | Total agreed training price (excluding VAT) | — | — | — |
| `EmploymentPrice` | text | Agreed training price for this period of employment (excluding VAT) | — | — | — |
| `Reference` | text | Reference (optional) | — | — | — |

### `DraftApprenticeship.SelectDeliveryModelForEdit`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `DeliveryModel` | radios | Select delivery model | — | required | — |

### `DraftApprenticeship.SelectOption`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `CourseOption` | radios | — | — | required; must be selected | Confirm option at a later date |

### `EditDraftApprenticeshipDisplay`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `FirstName` | text | First name | — | required; must not be empty | — |
| `LastName` | text | Last name | — | required; must not be empty | — |
| `Email` | text | Email Address | — | required; must not be empty; must be a valid email address | — |
| `BirthDay` | text | Day | — | — | — |
| `BirthMonth` | text | Month | — | — | — |
| `BirthYear` | text | Year | — | — | — |
| `StartMonth` | text | Month | — | — | — |
| `StartYear` | text | Year | — | — | — |
| `EndMonth` | text | Month | — | — | — |
| `EndYear` | text | Year | — | — | — |
| `EmploymentEndMonth` | text | Month | — | — | — |
| `EmploymentEndYear` | text | Year | — | — | — |
| `Cost` | text | Total agreed training price (excluding VAT) | — | — | — |
| `EmploymentPrice` | text | Agreed training price for this period of employment (excluding VAT) | — | — | — |
| `Reference` | text | Reference (optional) | — | — | — |

### `EditStopDateOption`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `NewStopDate.Month` | text | — | — | required; must not be in the future; must not be before apprenticeship start date; must be different from current stop date | — |
| `NewStopDate.Year` | text | — | — | required; must not be in the future; must not be before apprenticeship start date; must be different from current stop date | — |

### `EnterNewTrainingProvider`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `ProviderId` | select | — | — | required; value must be greater than 0; cannot be the same as the current provider | — |

### `HasTheApprenticeBeenMadeRedundant`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `MadeRedundant` | radios | — | — | required; must select yes or no | Yes, No |

### `ProviderPaymentOrder`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `ProviderPaymentOrder[priority-1]` | select | — | — | required; must not contain duplicate training providers | — |

### `SendRequestNewTrainingProvider`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Confirm` | radios | — | — | required; must select whether to send the request | Yes, No, return to record |

### `TransferRequest.TransferConfirmation`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SelectedOption` | radios | — | — | required | — |

### `TransferRequest.TransferDetailsForSender`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `ApprovalConfirmed` | radios | — | — | required | Yes, approve the request, No, reject the request |

### `WhatIsTheNewEndDate`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `NewEndMonth` | text | Month | — | required together with NewEndYear; must be a real date; must be after the new start date | — |
| `NewEndYear` | text | Year | — | required together with NewEndMonth; must be a real date; must be after the new start date | — |

### `WhatIsTheNewPrice`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `NewPrice` | text | — | — | required; must be between 1 and 100000 | — |

### `WhatIsTheNewStartDate`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `NewStartMonth` | text | — | — | required together with NewStartYear; must be a real date; must be on or after stop date, before new end date, and no later than one year after the end of the current teaching year | — |
| `NewStartYear` | text | — | — | required together with NewStartMonth; must be a real date; must be on or after stop date, before new end date, and no later than one year after the end of the current teaching year | — |

### `WhenToApplyStopApprentice`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `StopMonth` | text | — | — | required together with StopYear; must form a real date with StopYear; stop date cannot be before training started or in the future | — |
| `StopYear` | text | — | — | required together with StopMonth; must form a real date with StopMonth; stop date cannot be before training started or in the future | — |

### `WhoWillEnterTheDetails`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `EmployerWillAdd` | radios | Who will enter the new course dates and price? | — | required; must select who will enter the new course dates and price | I'll add them now, will add them later |

