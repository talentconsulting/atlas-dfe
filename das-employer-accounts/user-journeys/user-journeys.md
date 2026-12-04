# User journeys: SkillsFundingAgency/das-employer-accounts

Generated from `main/src`: 111 pages, 96 transitions, 3 journeys. 🔒 means sign-in is required. Dotted arrows return to a hub.

## Create a new employer account

An employer completes all steps required to create a new account using a task list.

Complete the sections in any order, returning to the hub.

```mermaid
flowchart LR
  p0["Index"] -->|"when user has no accounts or redirectUri is not valid"| p1["NewEmployerAccountTaskList 🔒"]
  p1["NewEmployerAccountTaskList 🔒"] --> p2["AccountName 🔒"]
  p1["NewEmployerAccountTaskList 🔒"] --> p3["AboutYourAgreement 🔒"]
  p1["NewEmployerAccountTaskList 🔒"] --> p4["TrainingProviderTriage 🔒"]
  p1["NewEmployerAccountTaskList 🔒"] -->|"if task list is complete"| p5["EmployerTeamIndex 🔒"]
```

## Confirm and manage PAYE schemes

A user views, adds, or removes PAYE schemes from their employer account.

Complete the sections in any order, returning to the hub.

```mermaid
flowchart LR
  p0["EmployerAccountPaye 🔒"] --> p1["EmployerAccountPayeGatewayInform 🔒"]
  p0["EmployerAccountPaye 🔒"] --> p2["PayeDetails 🔒"]
  p2["PayeDetails 🔒"] -.-> p0["EmployerAccountPaye 🔒"]
  p0["EmployerAccountPaye 🔒"] --> p3["EmployerTeamIndex 🔒"]
```

## Set up apprenticeship training requirements

A user specifies apprenticeship training needs, including course and provider, as part of setup.

```mermaid
flowchart LR
  p0["TriageCourse 🔒"] -->|"when 'Yes' is selected"| p1["TriageChosenProvider 🔒"]
  p1["TriageChosenProvider 🔒"] -->|"when 'Yes' is selected"| p2["TriageWhenWillApprenticeshipStart 🔒"]
```

## Pages

| Page | Route | Sign-in | Purpose |
| --- | --- | --- | --- |
| `AboutYourAgreement` | `accounts/{HashedAccountId}/agreements/{hashedAgreementId}/about-your-agreement` | Yes | Displays information about a specific employer agreement for the user's account. |
| `AccessDenied.Index` | — | Unknown | Shows the user that they are not allowed to access the requested resource. |
| `AccessibilityStatement` | `service/accessibility-statement` | No | Displays the accessibility statement for the service. |
| `AccountName` | `accounts/{HashedAccountId}/create/accountName` | Yes | Lets the user choose and set a new name for their apprenticeship service account. |
| `AccountNameConfirm` | `accounts/{HashedAccountId}/create/accountName/confirm` | Yes | Asks the employer to confirm the new account name. |
| `AccountNameConfirmSuccess` | `accounts/{HashedAccountId}/create/accountName/confirm/success` | Yes | Shows the user a success message after confirming the new account name. |
| `AccountNameSuccess` | `accounts/{HashedAccountId}/create/accountName/success` | Yes | Shows the user a success message after setting the new account name. |
| `AccountsIndex` | `service/accounts` | Yes | Displays the list of user accounts. |
| `AddPayeShutter` | `accounts/{HashedAccountId}/cannotAddPaye` | Yes | Tells the user they cannot add a PAYE scheme at this time. |
| `AgreementView` | `accounts/{HashedAccountId}/agreements/{hashedAgreementId}/view` | Yes | Lets the user view a signed employer agreement for their account. |
| `ConfirmRemoveTeamMember` | `accounts/{HashedAccountId}/teams/{hashedUserId}/remove` | Yes | Prompts the user to confirm removal of a team member from the account. |
| `CookieConsent.Details` | `accounts/{HashedAccountId}/cookieConsent/details` | Unknown | Displays the details of the site's cookie consent policy for the user. |
| `CookieConsent.Settings` | `accounts/{HashedAccountId}/cookieConsent` | Unknown | Lets the user select their cookie preferences for analytics cookies. |
| `CreateAccountSuccess` | `accounts/{HashedAccountId}/create/success` | Yes | Shows a success message after an employer account has been created. |
| `CreateAdvert` | `accounts/{HashedAccountId}/teams/continuesetupcreateadvert` | Yes | Asks whether the account requires an advert as part of ongoing setup. |
| `EmployerAccount.AmendOrganisation` | `accounts/amendOrganisation` | Yes | Handles amendment of organisation details during account creation. |
| `EmployerAccount.GateWayResponse` | `accounts/gatewayResponse` | Yes | Processes the response from the HMRC gateway during PAYE scheme addition. |
| `EmployerAccount.Gateway` | `accounts/gateway` | Yes | Redirects the user to the HMRC gateway for adding a PAYE scheme. |
| `EmployerAccount.GatewayInform` | `accounts/{hashedAccountId}/gatewayInform` | Yes | Informs the user about the gateway process and asks them to proceed or cancel. |
| `EmployerAccount.Summary` | `accounts/summary` | Yes | Lets the user confirm their organisation's details before creating an account. |
| `EmployerAccountGetApprenticeshipFundingInAccount` | `accounts/{HashedAccountId}/getApprenticeshipFunding` | Yes | Lets the user choose how to add their PAYE scheme to the account. |
| `EmployerAccountPayBillTriage` | `accounts/payBill` | Yes | Lets the user indicate their organisation's annual pay bill for eligibility. |
| `EmployerAccountPaye` | `accounts/{HashedAccountId}/schemes` | Yes | Displays a list of PAYE schemes for the employer account. |
| `EmployerAccountPaye.ConfirmPayeScheme` | `accounts/{HashedAccountId}/schemes/confirm` | Yes | Lets the employer confirm adding a PAYE scheme returned from HMRC. |
| `EmployerAccountPaye.NextSteps` | `accounts/{HashedAccountId}/schemes/next` | Yes | Lets the employer decide what to do next after changing PAYE schemes. |
| `EmployerAccountPaye.Remove` | `accounts/{HashedAccountId}/schemes/{empRef}/remove` | Yes | Lets the employer choose whether to remove a PAYE scheme. |
| `EmployerAccountPayeGateway` | `accounts/{HashedAccountId}/schemes/gateway` | Yes | Redirects the user to the Government Gateway to add a PAYE scheme. |
| `EmployerAccountPayeGatewayInform` | `accounts/{HashedAccountId}/schemes/gatewayInform` | Yes | Informs the user about requirements before adding a PAYE scheme via Government Gateway. |
| `EmployerAccountPostApprenticeshipFundingInAccount` | `accounts/{hashedAccountId}/getApprenticeshipFunding` | Yes | Lets the employer choose how to add their PAYE scheme when setting up apprenticeship funding. |
| `EmployerAccountTransactions.Index` | `accounts/{HashedAccountId}/finance` | Yes | Redirects the user to the employer finance page showing account transactions. |
| `EmployerAgreement.ConfirmRemoveOrganisation` | `accounts/{HashedAccountId}/agreements/{accountLegalEntityHashedId}/remove` | Yes | Prompts the user to confirm removal of an organisation from the account. |
| `EmployerAgreement.Details` | `accounts/{HashedAccountId}/agreements/{hashedAgreementId}/details` | Yes | Displays the details of a specific employer agreement for the user's account. |
| `EmployerAgreement.ViewUnsignedAgreements` | `accounts/{HashedAccountId}/agreements/unsigned/view` | Yes | Redirects the user to review the next unsigned agreement if one is available, otherwise returns to the agreement index. |
| `EmployerAgreement.WhenDoYouWantToView` | `accounts/{HashedAccountId}/agreements/{hashedAgreementId}/whenDoYouWantToView` | Yes | Asks the user when they want to view the agreement, with a choice of now or later. |
| `EmployerAgreementIndex` | `accounts/{HashedAccountId}/agreements` | Yes | Shows a list of all employer agreements for the user's account. |
| `EmployerAgreementSign` | `accounts/{HashedAccountId}/agreements/{hashedAgreementId}/sign` | Yes | Enables the user to sign an employer agreement. |
| `EmployerAgreementSignYourAgreement` | `accounts/{HashedAccountId}/agreements/{hashedAgreementId}/sign-your-agreement` | Yes | Lets the user view and begin signing their employer agreement. |
| `EmployerTeam.AddedProvider` | `accounts/{HashedAccountId}/teams/AddedProvider/{providerName}` | Yes | Shows a confirmation that a provider was added to the account. |
| `EmployerTeam.NextSteps` | `accounts/{HashedAccountId}/teams/invite/next` | Yes | Lets the user choose what to do after inviting a team member. |
| `EmployerTeamCancelInvitation` | `accounts/{HashedAccountId}/teams/{hashedInvitationId}/cancel` | Yes | Lets the user cancel a team invitation. |
| `EmployerTeamChangeRole` | `accounts/{HashedAccountId}/teams/{hashedUserId}/role/change` | Yes | Lets the user change the role of a team member. |
| `EmployerTeamGetChangeRole` | `accounts/{HashedAccountId}/teams/{hashedUserId}/role/change` | Yes | Lets the user view the role change form for a team member. |
| `EmployerTeamIndex` | `accounts/{HashedAccountId}/teams` | Yes | Shows the dashboard for managing team members of the employer account. |
| `EmployerTeamInvite` | `accounts/{HashedAccountId}/teams/invite` | Yes | Lets the user invite a new team member to the employer account. |
| `EmployerTeamInviteNext` | `accounts/{HashedAccountId}/teams/invite/next` | Yes | Lets the user choose what to do next after inviting a team member. |
| `EmployerTeamResendInvite` | `accounts/{HashedAccountId}/teams/resend` | Yes | Lets the user resend an invitation to a team member. |
| `EmployerTeamReview` | `accounts/{HashedAccountId}/teams/{hashedUserId}/review` | Yes | Shows the details of a team member, including invitation and actions. |
| `EmployerTeamView` | `accounts/{HashedAccountId}/teams/view` | Yes | Displays the list of team members for the account. |
| `GetPdfAgreement` | `accounts/{HashedAccountId}/agreements/{hashedAgreementId}/agreement-pdf` | Yes | Provides a downloadable PDF copy of the employer agreement. |
| `GetSignedPdfAgreement` | `accounts/{HashedAccountId}/agreements/{hashedAgreementId}/signed-agreement-pdf` | Yes | Provides a downloadable PDF copy of the signed employer agreement. |
| `Home.GovSignIn` | `service` | Yes | Redirects the user to sign in with Government Gateway. |
| `Home.HandleEmailChanged` | `service/email/change` | Yes | Handles the process after the user has changed their email address. |
| `Home.HandleNewRegistration` | `service/register/new/{correlationId?}` | Yes | Handles the new user registration process. |
| `Home.HandlePasswordChanged` | `service/password/change` | Yes | Handles the process after the user has changed their password. |
| `Home.Help` | `service/help` | Unknown | Redirects the user to the help centre. |
| `Home.Index` | `service/~/` | Unknown | Initial landing page for the service. Directs authenticated users based on their account status. |
| `Home.Privacy` | `service/{HashedAccountId}/privacy` | Unknown | Displays the privacy statement for the service. |
| `Home.RegisterUser` | `service/register` | Unknown | Redirects to the user details entry form for new user registration. |
| `Home.ServiceStartPage` | `service/start` | Unknown | Lets the user begin their service journey. |
| `Home.ShowLegalAgreement` | `service/CreateLegalAgreement/{showSubFields}` | Unknown | — |
| `Home.SignIn` | `service/signIn` | Yes | Lets the user sign in to the service. |
| `Home.TermsAndConditions` | `service/termsAndConditions` | Yes | Shows the terms and conditions of the service. |
| `Home.TermsAndConditionsOverview` | `service/termsAndConditions/overview` | Unknown | Shows an overview of the service's terms and conditions. |
| `Invitation.AcceptInvitationExistingUser` | `invitations/accept` | Unknown | Used by existing users to accept an invitation. |
| `Invitation.AcceptInvitationNewUser` | `invitations/register-and-accept` | Unknown | Used by new users to register and accept an invitation. |
| `Invitation.All` | `invitations` | Yes | Shows all invitations for the user. |
| `Invitation.Create` | `invitations/create` | Yes | Starts the process to create a new invitation. |
| `Invitation.Details` | `invitations/view` | Yes | Shows details for a specific invitation. |
| `Invitation.Invite` | `invitations/invite` | Unknown | Allows a user to begin inviting another to the service. |
| `InvitationAccept` | `invitations/accept` | Yes | Accepts an invitation for a user. |
| `NewAccountSaveProgress` | `accounts/create/progress-saved` | Yes | Shows the employer that their progress in creating a new account has been saved. |
| `NewEmployerAccountTaskList` | `accounts/create/tasklist` | Yes | Displays the list of tasks the employer needs to complete to set up a new account. |
| `Organisation.OrganisationAddedNextSteps` | `accounts/{HashedAccountId}/organisations/nextStep` | Yes | Lets the user decide what to do next after adding an organisation. |
| `Organisation.OrganisationAddedNextStepsSearch` | `accounts/{HashedAccountId}/organisations/nextStepSearch` | Yes | Shows the next steps available after an organisation has been added. |
| `Organisation.Review` | `accounts/{HashedAccountId}/organisations/review` | Yes | Lets the user review and confirm their organisation's details. |
| `OrganisationAgreements` | `accounts/{HashedAccountId}/organisations/{accountLegalEntityHashedId}/agreements` | Yes | Shows all agreements associated with a particular organisation for the user's account. |
| `OrganisationAndPayeAddedSuccess` | `accounts/{HashedAccountId}/create/orgAndPaye/success` | Yes | Confirms to the employer that their organisation and PAYE have been added successfully. |
| `OrganisationConfirm` | `accounts/{HashedAccountId}/organisations/confirm` | Yes | Lets the user confirm the addition of a new organisation. |
| `OrganisationGoToNextStep` | `accounts/{HashedAccountId}/organisations/nextStep` | Yes | Allows the user to select their desired next step after adding an organisation. |
| `OrganisationPostUpdateSelection` | `accounts/{HashedAccountId}/organisations/PostUpdateSelection` | Yes | Lets the user select the next step after updating organisation details. |
| `OrganisationWrongAddress` | `accounts/organisation-wrong-address` | Yes | Informs the employer that the organisation address found is incorrect. |
| `PayeDetails` | `accounts/{HashedAccountId}/schemes/{empRef}/details` | Yes | Shows details of a specific PAYE scheme for the selected employer account. |
| `PayePostNextSteps` | `accounts/{HashedAccountId}/schemes/next` | Yes | Lets the user choose what to do next regarding PAYE schemes. |
| `PayePostRemove` | `accounts/{HashedAccountId}/schemes/remove` | Yes | Handles removal of a PAYE scheme from the employer account. |
| `PostConfirmRemoveOrganisation` | `accounts/{HashedAccountId}/agreements/{accountLegalEntityHashedId}/remove` | Yes | Processes confirmation to remove an organisation from the account. |
| `PreviewEmployerAgreement.Index` | `agreements/preview` | Yes | Shows a preview of the employer agreement template. |
| `ProcessOrganisationReview` | `accounts/{HashedAccountId}/organisations/review` | Yes | Processes the result of the organisation review and update selection. |
| `RemoveTeamMember` | `accounts/{HashedAccountId}/teams/{hashedUserId}/remove` | Yes | Lets the user remove a team member from the account. |
| `RenameAccount` | `accounts/{HashedAccountId}/rename` | Yes | Lets the employer rename their account. |
| `SearchOrganisation.Confirm` | `accounts/{HashedAccountId}/organisations/search/confirm` | Yes | Shows a confirmation view for the selected organisation after searching. |
| `SearchOrganisation.SearchForOrganisation` | `accounts/{HashedAccountId}/organisations/search` | Yes | Lets the employer search for an organisation by name. |
| `SearchOrganisation.SearchForOrganisationResults` | `accounts/{HashedAccountId}/organisations/search/results` | Yes | Displays results and filter options for the organisation search. |
| `SearchPensionRegulator.SearchPensionRegulator` | `accounts/{HashedAccountId}/pensionregulator` | Yes | Searches for organisations using Pension Regulator information. |
| `SearchPensionRegulator.SearchPensionRegulatorByAorn` | `accounts/{HashedAccountId}/pensionregulator/aorn` | Yes | Lets the employer search by Accounts Office Reference Number and Employer PAYE scheme reference. |
| `SearchPensionRegulatorAddOrganisation` | `accounts/{HashedAccountId}/pensionregulator` | Yes | — |
| `Settings.NotificationSettings` | `settings/notifications` | Yes | Allows users to view and update their notification settings. |
| `Settings.NotificationUnsubscribe` | `settings/notifications/unsubscribe/{hashedAccountId}` | Yes | Lets the user unsubscribe from notification emails for an account. |
| `SignOut` | `service/signout` | Unknown | Signs the user out of the service. |
| `SignedOut` | `service/signed-out` | No | Confirms that the user has signed out. |
| `Summary` | `accounts/summary` | Yes | Lets the employer confirm their organisation and its address before continuing. |
| `TaskListSignedAgreementSuccess` | `accounts/{HashedAccountId}/create/agreement/success` | Yes | Confirms to the employer that the agreement has been signed successfully. |
| `TrainingProviderSuccess` | `accounts/{HashedAccountId}/training-provider-success` | Yes | Confirms that the training provider has been added successfully. |
| `TrainingProviderTriage` | `accounts/{HashedAccountId}/training-provider-triage`, `accounts/{hashedAccountId}/training-provider-triage` | Yes | Lets the employer choose whether to add a training provider now. |
| `TriageCannotSetupWithoutApproximateStartDate` | `accounts/{HashedAccountId}/teams/triageyoucannotsetupanapprenticeshipyetapproximatestartdate` | Yes | Informs the user that they cannot set up an apprenticeship because an approximate start date is not available. |
| `TriageCannotSetupWithoutChosenCourseAndProvider` | `accounts/{HashedAccountId}/teams/triageyoucannotsetupanapprenticeshipyetcourseprovider` | Yes | Informs the user that they cannot set up an apprenticeship because a course and provider are not chosen. |
| `TriageCannotSetupWithoutChosenProvider` | `accounts/{HashedAccountId}/teams/triageyoucannotsetupanapprenticeshipyetprovider` | Yes | Informs the user that they cannot set up an apprenticeship because a provider is not chosen. |
| `TriageCannotSetupWithoutStartDate` | `accounts/{HashedAccountId}/teams/triageyoucannotsetupanapprenticeshipyetstartdate` | Yes | Informs the user that they cannot set up an apprenticeship yet because they do not have a start date. |
| `TriageChosenProvider` | `accounts/{HashedAccountId}/teams/triagehaveyouchosenatrainingprovider` | Yes | Lets the user confirm if they have chosen a training provider for the apprenticeship. |
| `TriageCourse` | `accounts/{HashedAccountId}/teams/triagewhichcourseyourapprenticewilltake` | Yes | Lets the user select which course their apprentice will take. |
| `TriageWhenApprenticeshipForExistingEmployee` | `accounts/{HashedAccountId}/teams/triageapprenticeforexistingemployee` | Yes | Lets the user specify if the apprenticeship is for an existing employee. |
| `TriageWhenWillApprenticeshipStart` | `accounts/{HashedAccountId}/teams/triagewillapprenticeshiptrainingstart` | Yes | Lets the user specify when the apprenticeship training will start. |

## Form fields

Field definitions only: no values a user enters are recorded.

### `AccountName`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `ChangeAccountName` | radios | Do you want to change your apprenticeship service account name? | — | required; must be selected | — |
| `NewName` | text | Enter new account name. Do not use your own name unless it is the same as your organisation’s trading name | — | required when changing account name; must not be the same as current name; only valid free text characters allowed | — |

### `CookieConsent.Settings`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `cookies-AnalyticsConsent` | radios | Cookies that measure website use | — | — | Use cookies that measure my service use, Do not use cookies that measure my service use |

### `CreateAdvert`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `requiresAdvert` | radios | (!ViewData.ModelState.IsValid) { ["Choice"].Errors[0].ErrorMessage } | — | required | — |

### `EmployerAccount.Summary`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `isOrganisationWithCorrectAddress` | radios | Is this your organisation? | — | required; must be selected | — |

### `EmployerAccountGetApprenticeshipFundingInAccount`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `choice` | radios | How do you want to add your PAYE scheme | — | required; must be selected | Use Government Gateway log in, Use Accounts Office reference and Employer PAYE reference. |

### `EmployerAccountPayBillTriage`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `choice` | radios | How much is your organisation's annual pay bill? | — | required; must be selected | Over £3 million, Close to £3 million, Less than £3 million |

### `EmployerAccountPaye.NextSteps`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `choice` | radios | What's next? (!string.IsNullOrWhiteSpace(Model.Data.ErrorMessage)) { } | — | required; must be an integer representing the selected next step | Add another PAYE scheme, Check finances, Return to homepage |

### `EmployerAccountPaye.Remove`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `RemoveScheme` | radios | Remove this PAYE scheme | — | required; must be selected | Yes, remove scheme, No, don't remove |

### `EmployerAccountPostApprenticeshipFundingInAccount`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `choice` | radios | How do you want to add your PAYE scheme | — | required; must be an integer representing the selected method | Use Government Gateway log in, Use Accounts Office reference and Employer PAYE reference. |

### `EmployerAgreement.ConfirmRemoveOrganisation`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Remove` | radios | — | — | — | Yes, No |

### `EmployerAgreement.WhenDoYouWantToView`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `choice` | radios | — | — | — | I'll view it now, I'll view it later, after I've created an account |

### `EmployerTeam.NextSteps`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `choice` | radios | What's next? (!string.IsNullOrWhiteSpace(Model.Data.ErrorMessage)) { } | — | required; must select one of the options | Add another team member, View all team members, Return to homepage |

### `EmployerTeamChangeRole`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Role` | radios | Select a role for (!string.IsNullOrWhiteSpace(errorMessage)) { } | — | required; must select a role | ), ), ), ) |

### `EmployerTeamGetChangeRole`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Role` | radios | Select a role for (!string.IsNullOrWhiteSpace(errorMessage)) { } | — | required; must select a role | ), ), ), ) |

### `EmployerTeamInvite`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Email` | text | Email | — | required; must be provided; may have further validation in orchestrator | — |
| `Name` | text | Full name | — | required; must be provided; may have further validation in orchestrator | — |
| `Role` | radios | Team member access | — | required; must select a role | ), ), ), ) |

### `EmployerTeamInviteNext`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `choice` | radios | What's next? (!string.IsNullOrWhiteSpace(Model.Data.ErrorMessage)) { } | — | required; must select one of the options | Add another team member, View all team members, Return to homepage |

### `Organisation.OrganisationAddedNextSteps`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `nextStep` | radios | What's next? (!string.IsNullOrEmpty(Model.Data.ErrorMessage)) { } | — | — | Sign an agreement to allow to spend funds, Check which team members can sign the agreement, Add another organisation, Return to homepage |

### `Organisation.Review`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `updateChoice` | radios | Are these details correct? | — | — | Yes, update my details using this information, No, these details are incorrect |
| `nextStep` | radios | — | — | — | Go to your organisations and agreements, Go to the homepage |

### `PayePostNextSteps`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `choice` | radios | What's next? (!string.IsNullOrWhiteSpace(Model.Data.ErrorMessage)) { } | — | required; must select one option | Add another PAYE scheme, Check finances, Return to homepage |

### `ProcessOrganisationReview`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `nextStep` | radios | — | — | — | Go to your organisations and agreements, Go to the homepage |

### `RenameAccount`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `NewName` | text | New account name | — | required; must not be the same as current name; must only include valid free text characters (letters, numbers, hyphens, spaces, apostrophes) | — |

### `SearchOrganisation.SearchForOrganisation`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `searchTerm` | text | — | — | required; must not be empty | — |

### `SearchOrganisation.SearchForOrganisationResults`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `searchTerm` | text | Search results | — | required; must not be empty | — |
| `organisationType` | radios | Filter by Organisation type | — | — | Company, Charity, Public sector |

### `SearchPensionRegulator.SearchPensionRegulatorByAorn`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `aorn` | text | Accounts office reference number | — | required; must be 13 uppercase letters or digits | — |
| `payeRef` | text | Employer PAYE scheme reference | — | required; must be in PAYE reference format (3 digits, optional '/', 1–7 uppercase letters or digits) | — |

### `Summary`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `isOrganisationWithCorrectAddress` | radios | Is this your organisation? | — | required; must be selected | — |

### `TrainingProviderTriage`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `choice` | radios | Do you want to add a training provider now? | — | required; must be an integer representing the selected option | Yes, I'll add a training provider now, No, I want to finish setting up my account and add one later |

### `TriageChosenProvider`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `TriageOption` | radios | — | Yes | required | — |

### `TriageCourse`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `TriageOption` | radios | — | Yes | required | — |

### `TriageWhenApprenticeshipForExistingEmployee`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `TriageOption` | radios | — | Yes | required | — |

### `TriageWhenWillApprenticeshipStart`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `TriageOption` | radios | — | Yes | required | — |

