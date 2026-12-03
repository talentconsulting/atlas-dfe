# User journeys: SkillsFundingAgency/das-employer-accounts

Generated from `main/src`: 111 pages, 96 transitions, 5 journeys. 🔒 means sign-in is required. Dotted arrows return to a hub.

## Create a New Employer Account

The user completes the employer account setup using a task list, including inputting an account name, reviewing agreements, and setting up other details.

Complete the sections in any order, returning to the hub.

```mermaid
flowchart LR
  p0["Index"] -->|"when the user has zero or more than one account"| p1["NewEmployerAccountTaskList 🔒"]
  p1["NewEmployerAccountTaskList 🔒"] --> p2["AccountName 🔒"]
  p1["NewEmployerAccountTaskList 🔒"] --> p3["AboutYourAgreement 🔒"]
  p1["NewEmployerAccountTaskList 🔒"] --> p4["TrainingProviderTriage 🔒"]
  p1["NewEmployerAccountTaskList 🔒"] -->|"if task list is complete"| p5["EmployerTeamIndex 🔒"]
```

## Manage Team Members

The user views the team, invites a new member or manages existing members' access.

Complete the sections in any order, returning to the hub.

```mermaid
flowchart LR
  p0["EmployerTeamIndex 🔒"] --> p1["EmployerTeamView 🔒"]
  p1["EmployerTeamView 🔒"] -.-> p0["EmployerTeamIndex 🔒"]
  p0["EmployerTeamIndex 🔒"] --> p2["EmployerAccountPaye 🔒"]
  p2["EmployerAccountPaye 🔒"] -.-> p0["EmployerTeamIndex 🔒"]
  p0["EmployerTeamIndex 🔒"] --> p3["EmployerAgreementIndex 🔒"]
```

## Manage PAYE Schemes

The user manages PAYE schemes by viewing details or adding a new scheme.

Complete the sections in any order, returning to the hub.

```mermaid
flowchart LR
  p0["EmployerAccountPaye 🔒"] --> p1["EmployerAccountPayeGatewayInform 🔒"]
  p0["EmployerAccountPaye 🔒"] --> p2["PayeDetails 🔒"]
  p2["PayeDetails 🔒"] -.-> p0["EmployerAccountPaye 🔒"]
```

## Add Organisation and PAYE Scheme (Post-Account Creation)

After account creation, the user confirms the addition of an organisation and PAYE scheme.

```mermaid
flowchart LR
  p0["OrganisationAddedNextSteps 🔒"] --> p1["OrganisationGoToNextStep 🔒"]
  p1["OrganisationGoToNextStep 🔒"] --> p2["AboutYourAgreement 🔒"]
```

## Rename Employer Account

The user changes the name of their employer account.

```mermaid
flowchart LR
  p0["AccountName 🔒"] -->|"when user chooses to change the account name and submits a valid form"| p1["RenameAccount 🔒"]
  p1["RenameAccount 🔒"] --> p2["EmployerTeamIndex 🔒"]
```

## Pages

| Page | Route | Sign-in | Purpose |
| --- | --- | --- | --- |
| `AboutYourAgreement` | `accounts/{HashedAccountId}/agreements/{hashedAgreementId}/about-your-agreement` | Yes | Shows details about a specific employer agreement. |
| `AccessDenied.Index` | — | Unknown | Shows the user a page indicating they do not have access to this resource. |
| `AccessibilityStatement` | `service/accessibility-statement` | No | Displays the accessibility statement for the service. |
| `AccountName` | `accounts/{HashedAccountId}/create/accountName` | Yes | Lets the user choose whether to change their apprenticeship service account name and enter a new name. |
| `AccountNameConfirm` | `accounts/{HashedAccountId}/create/accountName/confirm` | Yes | Lets the employer confirm the new account name. |
| `AccountNameConfirmSuccess` | `accounts/{HashedAccountId}/create/accountName/confirm/success` | Yes | Informs the user their account name was confirmed successfully. |
| `AccountNameSuccess` | `accounts/{HashedAccountId}/create/accountName/success` | Yes | Informs the user their employer account name has been set successfully. |
| `AccountsIndex` | `service/accounts` | Yes | Displays a list of the user's accounts. |
| `AddPayeShutter` | `accounts/{HashedAccountId}/cannotAddPaye` | Yes | Informs the user they cannot add a PAYE scheme at this time. |
| `AgreementView` | `accounts/{HashedAccountId}/agreements/{hashedAgreementId}/view` | Yes | Displays a signed employer agreement. |
| `ConfirmRemoveTeamMember` | `accounts/{HashedAccountId}/teams/{hashedUserId}/remove` | Yes | Lets the user confirm if they want to remove a team member from the account. |
| `CookieConsent.Details` | `accounts/{HashedAccountId}/cookieConsent/details` | Unknown | Shows the user detailed information about cookie consent for the account. |
| `CookieConsent.Settings` | `accounts/{HashedAccountId}/cookieConsent` | Unknown | Lets the user choose their analytics cookie consent settings for this account. |
| `CreateAccountSuccess` | `accounts/{HashedAccountId}/create/success` | Yes | Informs the user that their employer account has been created successfully. |
| `CreateAdvert` | `accounts/{HashedAccountId}/teams/continuesetupcreateadvert` | Yes | Asks the user if they want to create an advert as the next step in their account setup. |
| `EmployerAccount.AmendOrganisation` | `accounts/amendOrganisation` | Yes | Redirects user to the relevant page to amend organisation details. |
| `EmployerAccount.GateWayResponse` | `accounts/gatewayResponse` | Yes | Handles and processes the response from the government gateway after external authentication or data input. |
| `EmployerAccount.Gateway` | `accounts/gateway` | Yes | Redirects the user to the external government gateway for authentication or data input. |
| `EmployerAccount.GatewayInform` | `accounts/{hashedAccountId}/gatewayInform` | Yes | Shows information about using the government gateway to add a PAYE scheme or complete account actions. |
| `EmployerAccount.Summary` | `accounts/summary` | Yes | Lets the user confirm if the displayed organisation details and address are correct before account creation. |
| `EmployerAccountGetApprenticeshipFundingInAccount` | `accounts/{HashedAccountId}/getApprenticeshipFunding` | Yes | Lets user choose how to add their PAYE scheme for apprenticeship funding. |
| `EmployerAccountPayBillTriage` | `accounts/payBill` | Yes | Lets the user indicate how much their organisation's annual pay bill is to determine eligibility or next steps. |
| `EmployerAccountPaye` | `accounts/{HashedAccountId}/schemes` | Yes | Shows the list of PAYE schemes linked to the employer account. |
| `EmployerAccountPaye.ConfirmPayeScheme` | `accounts/{HashedAccountId}/schemes/confirm` | Yes | Lets the employer confirm adding a PAYE scheme after a government gateway process. |
| `EmployerAccountPaye.NextSteps` | `accounts/{HashedAccountId}/schemes/next` | Yes | Lets the user choose their next action after managing PAYE schemes. |
| `EmployerAccountPaye.Remove` | `accounts/{HashedAccountId}/schemes/{empRef}/remove` | Yes | Lets the user confirm whether to remove a PAYE scheme from the account. |
| `EmployerAccountPayeGateway` | `accounts/{HashedAccountId}/schemes/gateway` | Yes | Redirects the user to the Government Gateway for PAYE scheme authorization. |
| `EmployerAccountPayeGatewayInform` | `accounts/{HashedAccountId}/schemes/gatewayInform` | Yes | Informs the user about PAYE Government Gateway authorization or requirements. |
| `EmployerAccountPostApprenticeshipFundingInAccount` | `accounts/{hashedAccountId}/getApprenticeshipFunding` | Yes | Lets the employer choose how to add their PAYE scheme to the account. |
| `EmployerAccountTransactions.Index` | `accounts/{HashedAccountId}/finance` | Yes | Redirects the user to the account finance overview page. |
| `EmployerAgreement.ConfirmRemoveOrganisation` | `accounts/{HashedAccountId}/agreements/{accountLegalEntityHashedId}/remove` | Yes | Lets the user confirm whether to remove an organisation from their account agreement. |
| `EmployerAgreement.Details` | `accounts/{HashedAccountId}/agreements/{hashedAgreementId}/details` | Yes | Displays detailed information about an employer agreement. |
| `EmployerAgreement.ViewUnsignedAgreements` | `accounts/{HashedAccountId}/agreements/unsigned/view` | Yes | Shows the next unsigned agreement, or redirects if none are pending. |
| `EmployerAgreement.WhenDoYouWantToView` | `accounts/{HashedAccountId}/agreements/{hashedAgreementId}/whenDoYouWantToView` | Yes | Lets the user choose whether to view and sign the agreement now or later. |
| `EmployerAgreementIndex` | `accounts/{HashedAccountId}/agreements` | Yes | Lists all agreements for the employer account. |
| `EmployerAgreementSign` | `accounts/{HashedAccountId}/agreements/{hashedAgreementId}/sign` | Yes | Handles the signing of an employer agreement. |
| `EmployerAgreementSignYourAgreement` | `accounts/{HashedAccountId}/agreements/{hashedAgreementId}/sign-your-agreement` | Yes | Shows the user the unsigned agreement for them to review and sign. |
| `EmployerTeam.AddedProvider` | `accounts/{HashedAccountId}/teams/AddedProvider/{providerName}` | Yes | Shows a confirmation that a provider was added to the account. |
| `EmployerTeam.NextSteps` | `accounts/{HashedAccountId}/teams/invite/next` | Yes | Lets the user choose what to do next after inviting a team member. |
| `EmployerTeamCancelInvitation` | `accounts/{HashedAccountId}/teams/{hashedInvitationId}/cancel` | Yes | Lets the user cancel a team member invitation. |
| `EmployerTeamChangeRole` | `accounts/{HashedAccountId}/teams/{hashedUserId}/role/change` | Yes | Lets the user change the role of a team member. |
| `EmployerTeamGetChangeRole` | `accounts/{HashedAccountId}/teams/{hashedUserId}/role/change` | Yes | Shows the form to change a team member's role. |
| `EmployerTeamIndex` | `accounts/{HashedAccountId}/teams` | Yes | Shows an overview of the employer team and account. |
| `EmployerTeamInvite` | `accounts/{HashedAccountId}/teams/invite` | Yes | Lets the user invite a new team member. |
| `EmployerTeamInviteNext` | `accounts/{HashedAccountId}/teams/invite/next` | Yes | Lets the user choose the next step after inviting a team member. |
| `EmployerTeamResendInvite` | `accounts/{HashedAccountId}/teams/resend` | Yes | Lets the user resend a team member invitation. |
| `EmployerTeamReview` | `accounts/{HashedAccountId}/teams/{hashedUserId}/review` | Yes | Shows details of a team member for review. |
| `EmployerTeamView` | `accounts/{HashedAccountId}/teams/view` | Yes | Shows the list of team members for the account. |
| `GetPdfAgreement` | `accounts/{HashedAccountId}/agreements/{hashedAgreementId}/agreement-pdf` | Yes | Allows downloading a PDF version of the employer agreement. |
| `GetSignedPdfAgreement` | `accounts/{HashedAccountId}/agreements/{hashedAgreementId}/signed-agreement-pdf` | Yes | Allows downloading a PDF version of the signed agreement. |
| `Home.GovSignIn` | `service` | Yes | Initiates government sign-in for the service. |
| `Home.HandleEmailChanged` | `service/email/change` | Yes | Handles the flow after the user changes their email address. |
| `Home.HandleNewRegistration` | `service/register/new/{correlationId?}` | Yes | Handles the flow after a new user registration. |
| `Home.HandlePasswordChanged` | `service/password/change` | Yes | Handles the flow after the user changes their password. |
| `Home.Help` | `service/help` | Unknown | Provides help information or redirects to a help centre. |
| `Home.Index` | `service/~/` | Unknown | Displays the homepage or entry point for the service. |
| `Home.Privacy` | `service/{HashedAccountId}/privacy` | Unknown | Displays the privacy statement for the service. |
| `Home.RegisterUser` | `service/register` | Unknown | Initiates user registration for the service. |
| `Home.ServiceStartPage` | `service/start` | Unknown | Shows the landing page for starting to use the employer service. |
| `Home.ShowLegalAgreement` | `service/CreateLegalAgreement/{showSubFields}` | Unknown | Shows the legal agreement details (debug only). |
| `Home.SignIn` | `service/signIn` | Yes | Redirects the user to the signed-in home/index page. |
| `Home.TermsAndConditions` | `service/termsAndConditions` | Yes | Allows the user to view and accept the service's terms and conditions. |
| `Home.TermsAndConditionsOverview` | `service/termsAndConditions/overview` | Unknown | Displays an overview of the terms and conditions. |
| `Invitation.AcceptInvitationExistingUser` | `invitations/accept` | Unknown | Handles accepting an invitation for an existing user (redirects to home). |
| `Invitation.AcceptInvitationNewUser` | `invitations/register-and-accept` | Unknown | Handles accepting an invitation for a new user (redirects to home). |
| `Invitation.All` | `invitations` | Yes | Displays all invitations for the signed-in user. |
| `Invitation.Create` | `invitations/create` | Yes | Handles creating a new invitation (POST action). |
| `Invitation.Details` | `invitations/view` | Yes | Shows the details of a specific invitation to the user. |
| `Invitation.Invite` | `invitations/invite` | Unknown | Allows a (non-signed-in) user to start sending invitations or, if signed in, redirects home. |
| `InvitationAccept` | `invitations/accept` | Yes | Lets a user accept an invitation (POST action). |
| `NewAccountSaveProgress` | `accounts/create/progress-saved` | Yes | Confirms that account creation progress has been saved. |
| `NewEmployerAccountTaskList` | `accounts/create/tasklist` | Yes | Shows a task list for creating a new employer account. |
| `Organisation.OrganisationAddedNextSteps` | `accounts/{HashedAccountId}/organisations/nextStep` | Yes | Allows the user to choose their next step after adding an organisation. |
| `Organisation.OrganisationAddedNextStepsSearch` | `accounts/{HashedAccountId}/organisations/nextStepSearch` | Yes | Shows the next steps available after adding an organisation. |
| `Organisation.Review` | `accounts/{HashedAccountId}/organisations/review` | Yes | Allows the user to review and confirm organisation details. |
| `OrganisationAgreements` | `accounts/{HashedAccountId}/organisations/{accountLegalEntityHashedId}/agreements` | Yes | Shows a list of agreements associated with a particular organisation. |
| `OrganisationAndPayeAddedSuccess` | `accounts/{HashedAccountId}/create/orgAndPaye/success` | Yes | Confirms successful addition of organisation and PAYE scheme. |
| `OrganisationConfirm` | `accounts/{HashedAccountId}/organisations/confirm` | Yes | Lets the user confirm adding a new organisation. |
| `OrganisationGoToNextStep` | `accounts/{HashedAccountId}/organisations/nextStep` | Yes | Directs the user to the chosen next step after adding an organisation. |
| `OrganisationPostUpdateSelection` | `accounts/{HashedAccountId}/organisations/PostUpdateSelection` | Yes | Handles the user's selected next step after updating an organisation. |
| `OrganisationWrongAddress` | `accounts/organisation-wrong-address` | Yes | Informs the user the organisation address is incorrect and allows them to proceed. |
| `PayeDetails` | `accounts/{HashedAccountId}/schemes/{empRef}/details` | Yes | Shows the details of a specific PAYE scheme. |
| `PayePostNextSteps` | `accounts/{HashedAccountId}/schemes/next` | Yes | Lets the user choose their next step after managing PAYE schemes. |
| `PayePostRemove` | `accounts/{HashedAccountId}/schemes/remove` | Yes | Handles the removal of a PAYE scheme from the account. |
| `PostConfirmRemoveOrganisation` | `accounts/{HashedAccountId}/agreements/{accountLegalEntityHashedId}/remove` | Yes | Processes the removal of an organisation from the employer's account. |
| `PreviewEmployerAgreement.Index` | `agreements/preview` | Yes | Displays a preview of the employer agreement template. |
| `ProcessOrganisationReview` | `accounts/{HashedAccountId}/organisations/review` | Yes | Handles the user's selection after reviewing organisation details. |
| `RemoveTeamMember` | `accounts/{HashedAccountId}/teams/{hashedUserId}/remove` | Yes | Lets the user remove a team member from the account. |
| `RenameAccount` | `accounts/{HashedAccountId}/rename` | Yes | Lets the employer enter a new name for their account. |
| `SearchOrganisation.Confirm` | `accounts/{HashedAccountId}/organisations/search/confirm` | Yes | Lets the user confirm organisation details after searching. |
| `SearchOrganisation.SearchForOrganisation` | `accounts/{HashedAccountId}/organisations/search` | Yes | Allows the user to search for an organisation by name. |
| `SearchOrganisation.SearchForOrganisationResults` | `accounts/{HashedAccountId}/organisations/search/results` | Yes | Shows the results of a search for organisations, with optional filtering by type. |
| `SearchPensionRegulator.SearchPensionRegulator` | `accounts/{HashedAccountId}/pensionregulator` | Yes | Searches for organisation information using pension regulator data for a PAYE scheme. |
| `SearchPensionRegulator.SearchPensionRegulatorByAorn` | `accounts/{HashedAccountId}/pensionregulator/aorn` | Yes | Lets the user search for an organisation using an Accounts Office Reference Number (AORN) and a PAYE reference. |
| `SearchPensionRegulatorAddOrganisation` | `accounts/{HashedAccountId}/pensionregulator` | Yes | — |
| `Settings.NotificationSettings` | `settings/notifications` | Yes | Lets the user view and update their notification settings. |
| `Settings.NotificationUnsubscribe` | `settings/notifications/unsubscribe/{hashedAccountId}` | Yes | Allows the user to unsubscribe from notifications for a particular account. |
| `SignOut` | `service/signout` | Unknown | Signs the user out of the service. |
| `SignedOut` | `service/signed-out` | No | Shows a confirmation page after the user has signed out. |
| `Summary` | `accounts/summary` | Yes | Lets the user confirm if the correct organisation and address have been found. |
| `TaskListSignedAgreementSuccess` | `accounts/{HashedAccountId}/create/agreement/success` | Yes | Confirms the employer agreement has been successfully signed. |
| `TrainingProviderSuccess` | `accounts/{HashedAccountId}/training-provider-success` | Yes | Confirms a training provider has been successfully added. |
| `TrainingProviderTriage` | `accounts/{HashedAccountId}/training-provider-triage`, `accounts/{hashedAccountId}/training-provider-triage` | Yes | Lets the employer choose whether to add a training provider now. |
| `TriageCannotSetupWithoutApproximateStartDate` | `accounts/{HashedAccountId}/teams/triageyoucannotsetupanapprenticeshipyetapproximatestartdate` | Yes | Informs the user they cannot set up an apprenticeship without an approximate start date. |
| `TriageCannotSetupWithoutChosenCourseAndProvider` | `accounts/{HashedAccountId}/teams/triageyoucannotsetupanapprenticeshipyetcourseprovider` | Yes | Informs the user they cannot set up an apprenticeship without choosing a course and provider. |
| `TriageCannotSetupWithoutChosenProvider` | `accounts/{HashedAccountId}/teams/triageyoucannotsetupanapprenticeshipyetprovider` | Yes | Informs the user they cannot set up an apprenticeship without choosing a provider. |
| `TriageCannotSetupWithoutStartDate` | `accounts/{HashedAccountId}/teams/triageyoucannotsetupanapprenticeshipyetstartdate` | Yes | Informs the user that they cannot set up an apprenticeship yet because the start date is not set. |
| `TriageChosenProvider` | `accounts/{HashedAccountId}/teams/triagehaveyouchosenatrainingprovider` | Yes | Lets the user indicate whether they have chosen a training provider for their apprentice. |
| `TriageCourse` | `accounts/{HashedAccountId}/teams/triagewhichcourseyourapprenticewilltake` | Yes | Lets the user indicate which course their apprentice will take. |
| `TriageWhenApprenticeshipForExistingEmployee` | `accounts/{HashedAccountId}/teams/triageapprenticeforexistingemployee` | Yes | Lets the user indicate if the apprenticeship is for an existing employee. |
| `TriageWhenWillApprenticeshipStart` | `accounts/{HashedAccountId}/teams/triagewillapprenticeshiptrainingstart` | Yes | Lets the user indicate when the apprenticeship training will start. |

## Form fields

Field definitions only: no values a user enters are recorded.

### `AccountName`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `ChangeAccountName` | radios | Do you want to change your apprenticeship service account name? | — | required | — |
| `NewName` | text | Enter new account name. Do not use your own name unless it is the same as your organisation’s trading name | — | required when ChangeAccountName is true; must not be the same as current name; must only include letters a to z, numbers 0 to 9, and special characters such as hyphens, spaces, and apostrophes | — |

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
| `isOrganisationWithCorrectAddress` | radios | Is this your organisation? | — | required | — |

### `EmployerAccountGetApprenticeshipFundingInAccount`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `choice` | radios | How do you want to add your PAYE scheme | — | required | Use Government Gateway log in, Use Accounts Office reference and Employer PAYE reference. |

### `EmployerAccountPayBillTriage`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `choice` | radios | How much is your organisation's annual pay bill? | — | required | Over £3 million, Close to £3 million, Less than £3 million |

### `EmployerAccountPaye.NextSteps`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `choice` | radios | What's next? (!string.IsNullOrWhiteSpace(Model.Data.ErrorMessage)) { } | — | — | Add another PAYE scheme, Check finances, Return to homepage |

### `EmployerAccountPaye.Remove`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `RemoveScheme` | radios | Remove this PAYE scheme | — | — | Yes, remove scheme, No, don't remove |

### `EmployerAccountPostApprenticeshipFundingInAccount`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `choice` | radios | How do you want to add your PAYE scheme | — | — | Use Government Gateway log in, Use Accounts Office reference and Employer PAYE reference. |

### `EmployerAgreement.ConfirmRemoveOrganisation`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Remove` | radios | — | — | required | Yes, No |

### `EmployerAgreement.WhenDoYouWantToView`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `choice` | radios | — | — | required | I'll view it now, I'll view it later, after I've created an account |

### `EmployerTeam.NextSteps`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `choice` | radios | What's next? (!string.IsNullOrWhiteSpace(Model.Data.ErrorMessage)) { } | — | required; must select one option | Add another team member, View all team members, Return to homepage |

### `EmployerTeamChangeRole`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Role` | radios | Select a role for (!string.IsNullOrWhiteSpace(errorMessage)) { } | — | required; must select one role | ), ), ), ) |

### `EmployerTeamGetChangeRole`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Role` | radios | Select a role for (!string.IsNullOrWhiteSpace(errorMessage)) { } | — | required; must select one role | ), ), ), ) |

### `EmployerTeamInvite`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Email` | text | Email | — | required | — |
| `Name` | text | Full name | — | required | — |
| `Role` | radios | Team member access | — | required; must select one role | ), ), ), ) |

### `EmployerTeamInviteNext`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `choice` | radios | What's next? (!string.IsNullOrWhiteSpace(Model.Data.ErrorMessage)) { } | — | required; must select one option | Add another team member, View all team members, Return to homepage |

### `Organisation.OrganisationAddedNextSteps`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `nextStep` | radios | What's next? (!string.IsNullOrEmpty(Model.Data.ErrorMessage)) { } | — | required | Sign an agreement to allow to spend funds, Check which team members can sign the agreement, Add another organisation, Return to homepage |

### `Organisation.Review`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `updateChoice` | radios | Are these details correct? | — | — | Yes, update my details using this information, No, these details are incorrect |
| `nextStep` | radios | — | — | — | Go to your organisations and agreements, Go to the homepage |

### `PayePostNextSteps`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `choice` | radios | What's next? (!string.IsNullOrWhiteSpace(Model.Data.ErrorMessage)) { } | — | required | Add another PAYE scheme, Check finances, Return to homepage |

### `ProcessOrganisationReview`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `nextStep` | radios | — | — | — | Go to your organisations and agreements, Go to the homepage |

### `RenameAccount`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `NewName` | text | New account name | — | required; must not be same as the current name; only letters a to z, numbers 0 to 9, hyphens, spaces, and apostrophes allowed | — |

### `SearchOrganisation.SearchForOrganisation`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `searchTerm` | text | — | — | required | — |

### `SearchOrganisation.SearchForOrganisationResults`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `searchTerm` | text | Search results | — | required | — |
| `organisationType` | radios | Filter by Organisation type | — | — | Company, Charity, Public sector |

### `SearchPensionRegulator.SearchPensionRegulatorByAorn`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `aorn` | text | Accounts office reference number | — | required; must be 13 uppercase letters or digits | — |
| `payeRef` | text | Employer PAYE scheme reference | — | required; must be 3 digits followed by '/' and 1-7 uppercase letters or digits | — |

### `Summary`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `isOrganisationWithCorrectAddress` | radios | Is this your organisation? | — | — | — |

### `TrainingProviderTriage`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `choice` | radios | Do you want to add a training provider now? | — | — | Yes, I'll add a training provider now, No, I want to finish setting up my account and add one later |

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

