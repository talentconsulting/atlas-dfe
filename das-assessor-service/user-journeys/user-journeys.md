# User journeys: SkillsFundingAgency/das-assessor-service

Generated from `master/src`: 165 pages, 234 transitions, 6 journeys. 🔒 means sign-in is required. Dotted arrows return to a hub.

## Edit organisation details

The user reviews, edits and updates their organisation’s contact and address details.

Complete the sections in any order, returning to the hub.

```mermaid
flowchart LR
  p0["OrganisationDetails 🔒"] --> p1["ChangeAddress 🔒"]
  p1["ChangeAddress 🔒"] -.-> p0["OrganisationDetails 🔒"]
  p0["OrganisationDetails 🔒"] --> p2["ChangeEmail 🔒"]
  p2["ChangeEmail 🔒"] -.-> p0["OrganisationDetails 🔒"]
  p0["OrganisationDetails 🔒"] --> p3["ChangePhoneNumber 🔒"]
  p3["ChangePhoneNumber 🔒"] -.-> p0["OrganisationDetails 🔒"]
  p0["OrganisationDetails 🔒"] --> p4["ChangeWebsite 🔒"]
  p4["ChangeWebsite 🔒"] -.-> p0["OrganisationDetails 🔒"]
  p0["OrganisationDetails 🔒"] --> p5["SelectOrChangeContactName 🔒"]
  p5["SelectOrChangeContactName 🔒"] -.-> p0["OrganisationDetails 🔒"]
  p0["OrganisationDetails 🔒"] --> p6["ApiSubscriptionRequestAccess 🔒"]
  p6["ApiSubscriptionRequestAccess 🔒"] -.-> p0["OrganisationDetails 🔒"]
```

## Create and submit a certificate for an apprentice

A user starts the certificate process, enters apprentice and achievement details, chooses delivery options, reviews, and confirms the certificate.

```mermaid
flowchart LR
  p0["Start 🔒"] -->|"if there are multiple versions"| p1["Version 🔒"]
  p1["Version 🔒"] -->|"after saving the selected version unless other redirects occur"| p2["Declare 🔒"]
  p2["Declare 🔒"] -->|"after saving the declaration form"| p3["Grade 🔒"]
  p3["Grade 🔒"] -->|"after saving the form"| p4["Date 🔒"]
  p4["Date 🔒"] -->|"if SelectedGrade is not Fail"| p5["SendTo 🔒"]
  p5["SendTo 🔒"] -->|"if SendTo is selected as Apprentice"| p6["Address 🔒"]
  p6["Address 🔒"] -->|"if SendTo is 'Apprentice' after saving the form"| p7["ConfirmAddress 🔒"]
  p7["ConfirmAddress 🔒"] -->|"after saving the form"| p8["Check 🔒"]
  p8["Check 🔒"] -->|"after saving the form"| p9["Confirm 🔒"]
```

## Start, complete and submit an assessment application

A user starts a new application and completes required steps to submit it for approval.

Complete the sections in any order, returning to the hub.

```mermaid
flowchart LR
  p0["Applications 🔒"] -->|"when starting a new application"| p1["StartApplication 🔒"]
  p0["Applications 🔒"] -->|"if application is in progress"| p2["SequenceSignPost 🔒"]
  p2["SequenceSignPost 🔒"] -.->|"when application is null"| p0["Applications 🔒"]
```

## Withdraw an organisation from delivering a standard

A user initiates a withdrawal, selects what to withdraw, and confirms the request.

```mermaid
flowchart LR
  p0["ChooseStandardForWithdrawal 🔒"] --> p1["TypeOfWithdrawal 🔒"]
  p1["TypeOfWithdrawal 🔒"] --> p2["WithdrawalApplications 🔒"]
  p2["WithdrawalApplications 🔒"] --> p3["Index 🔒"]
```

## Add a new standard for assessment to the organisation portfolio

A user searches and confirms adding a new standard to their organisation.

```mermaid
flowchart LR
  p0["AddStandardSearch 🔒"] -->|"after submitting a valid search"| p1["AddStandardSearchResults 🔒"]
  p1["AddStandardSearchResults 🔒"] --> p2["AddStandardChooseVersions 🔒"]
  p2["AddStandardChooseVersions 🔒"] -->|"after selecting at least one version and confirming reading the assessment plan"| p3["AddStandardConfirm 🔒"]
  p3["AddStandardConfirm 🔒"] -->|"after saving the standard and versions"| p4["AddStandardConfirmation 🔒"]
```

## Create and check a certificate for an apprentice

A user enters apprentice and delivery details for a certificate, reviews, and confirms.

```mermaid
flowchart LR
  p0["Start 🔒"] -->|"if there are multiple options"| p1["Option 🔒"]
  p1["Option 🔒"] -->|"after saving the selected option"| p2["Declare 🔒"]
  p2["Declare 🔒"] -->|"after saving the declaration form"| p3["Grade 🔒"]
  p3["Grade 🔒"] -->|"after saving the form"| p4["Date 🔒"]
  p4["Date 🔒"] -->|"if SelectedGrade is not Fail"| p5["SendTo 🔒"]
  p5["SendTo 🔒"] -->|"if SendTo is selected as Apprentice"| p6["Address 🔒"]
  p6["Address 🔒"] -->|"if SendTo is 'Apprentice' after saving the form"| p7["ConfirmAddress 🔒"]
  p7["ConfirmAddress 🔒"] -->|"after saving the form"| p8["Check 🔒"]
  p8["Check 🔒"] -->|"after saving the form"| p9["Confirm 🔒"]
```

## Pages

| Page | Route | Sign-in | Purpose |
| --- | --- | --- | --- |
| `Account.AccessDenied` | — | Unknown | Informs the user they do not have access to the requested feature or area. |
| `Account.Callback` | — | Unknown | — |
| `Account.ChangeSignInDetails` | — | Yes | Lets the user change their sign-in details. |
| `Account.CreateAnAccount` | — | Yes | Lets a new user set up their account by providing name details. |
| `Account.PostSignIn` | — | Unknown | — |
| `Account.SignIn` | — | Unknown | Lets the user sign into the application. |
| `Account.SignedOut` | — | Unknown | Shows the user they are signed out. |
| `Address` | `certificate/address/enter` | Yes | Lets the user enter an address for certificate delivery. |
| `Application.ApplicationCancelled` | `/Application/{id}/Cancelled` | Yes | Informs the user that their application has been cancelled. |
| `Application.Applications` | `/Application` | Yes | Shows the user's applications and lets them start a new application. |
| `Application.ConfirmCancelApplication` | `/Application/{id}/ConfirmCancel` | Yes | Lets the user confirm whether they wish to cancel their application. |
| `Application.DeleteAnswer` | `/Application/DeleteAnswer` | Yes | Removes a previously submitted answer from an application. |
| `Application.DeleteFile` | `Application/{Id}/SequenceNo/{sequenceNo}/Section/{sectionId}/Page/{pageId}/Question/{questionId}/Filename/{filename}/RedirectAction/{__redirectAction}` | Yes | Lets the user delete a previously uploaded file for a question in their application. |
| `Application.Download` | `Application/{Id}/Section/{sectionId}/Page/{pageId}/Question/{questionId}/{filename}/Download` | Yes | Lets the user download a file previously uploaded to a question. |
| `Application.Feedback` | `/Application/{id}/Feedback` | Yes | Lets the user review and submit feedback for their application. |
| `Application.FinancialExpiredRedir` | — | Yes | Redirects and informs the user that financial information stage 1 has expired. |
| `Application.NotSubmitted` | `/Application/{Id}/NotSubmitted` | Yes | Shows that the application was not successfully submitted. |
| `Application.Page` | `/Application/{Id}/Sequences/{sequenceNo}/Sections/{sectionNo}/Pages/{pageId}` | Yes | Displays a specific page of questions within an application section for the user to answer. |
| `Application.SaveAnswers` | `/Application/{Id}/Sequences/{sequenceNo}/Sections/{sectionNo}/Pages/{pageId}` | Yes | Handles submission of answers to a single application page. |
| `Application.SaveMultiplePageAnswers` | `/Application/{Id}/Sequences/{sequenceNo}/Sections/{sectionNo}/Pages/{pageId}/multiple` | Yes | Handles submission of answers to a page that allows multiple answers. |
| `Application.Section` | `/Application/{Id}/Sequences/{sequenceNo}/Sections/{sectionNo}` | Yes | Displays a section of the application, which may contain pages or questions for the user to answer. |
| `Application.SequenceSignPost` | `/Application/{Id}` | Yes | Directs the user to the relevant next sequence, section, or status for their application. |
| `Application.StartApplication` | `/Application` | Yes | Starts a new application for the user. |
| `Application.StartOrResumeApplication` | — | Yes | Starts a new application or resumes an existing one if available. |
| `Application.Submit` | `/Application/{Id}/Submit/{sequenceNo}` | Yes | Handles the submission of a sequence within an application. |
| `Application.Submitted` | `/Application/{Id}/Submitted` | Yes | Shows that the application has been submitted successfully. |
| `ApplicationController.Sequence` | `/Application/{Id}/Sequence/{sequenceNo}` | Yes | Displays details of a specific application sequence and its sections. |
| `ApplicationController.StandardApplications` | `/Application/StandardApplications` | Yes | Shows the user's standard applications and relevant actions. |
| `ApplyForWithdrawal.CheckWithdrawalRequest` | — | Yes | Asks the user to confirm if they want to continue with the withdrawal request. |
| `ApplyForWithdrawal.ChooseStandardForWithdrawal` | — | Yes | Lets the user choose which standard to withdraw from. |
| `ApplyForWithdrawal.Index` | — | Yes | Shows the withdrawal application overview. |
| `ApplyForWithdrawal.TypeOfWithdrawal` | — | Yes | Lets the user choose what they are withdrawing from. |
| `ApplyForWithdrawalController.WithdrawalApplications` | `withdrawal/requests` | Yes | Displays a list of withdrawal applications for the user. |
| `ApplyToAssessStandard.GoToApplyToAssessStandard` | — | Unknown | Redirects the user to the application process for assessing a standard. |
| `ApplyToAssessStandard.Index` | — | Unknown | Displays the page to start an application to assess a standard. |
| `Back` | `certificate/declaration/back` | Yes | — |
| `Certificate.Start` | `certificate` | Yes | Starts the process to create a new certificate for an apprentice. |
| `CertificateAddress.Address` | `certificate/address/enter` | Yes | Lets the user enter an address for certificate delivery. |
| `CertificateAddress.ConfirmAddress` | `certificate/address/confirm` | Yes | Lets the user confirm the address for certificate delivery. |
| `CertificateAddress.PreviousAddress` | `certificate/address/select-previous` | Yes | Lets the user select a previous address for certificate delivery. |
| `CertificateAddress.Recipient` | `certificate/address/recipient` | Yes | Lets the user specify the recipient for the certificate delivery. |
| `CertificateCheck.Check` | `certificate/check` | Yes | Lets the user review and check certificate information before submission. |
| `CertificateConfirmation.Confirm` | `certificate/confirmation` | Yes | Shows confirmation that the certificate process is completed. |
| `CertificateDate.Date` | `certificate/date` | Yes | — |
| `CertificateDeclaration.Declare` | `certificate/declaration` | Yes | — |
| `CertificateFamilyName.FamilyName` | `certificate/familyname` | Unknown | Lets the user enter the apprentice's last name for the certificate. |
| `CertificateGivenNames.GivenNames` | `certificate/givennames` | Unknown | Lets the user enter the apprentice's given names for the certificate. |
| `CertificateGrade.Grade` | `certificate/grade` | Yes | Allows the user to view or edit the certificate grade. |
| `CertificateHistory.ChangePageCertificateHistory` | — | Unknown | Changes the page of the certificate history list (pagination). |
| `CertificateHistory.Index` | — | Unknown | Shows the certificate history and allows searching or sorting. |
| `CertificateHistory.ResetSession` | — | Unknown | Resets the search and session for the certificate history. |
| `CertificateHistory.Search` | — | Unknown | Searches the certificate history using a search term. |
| `CertificateHistory.SortCertificateHistory` | — | Unknown | Allows sorting of the certificate history. |
| `CertificateOption.Option` | `certificate/option` | Yes | Displays selectable options for the certificate if more than one exists. |
| `CertificateOptionBack` | `certificate/option/back` | Yes | Handles navigation back from the certificate option selection to the appropriate page (version, check, result, or search index). |
| `CertificateSendTo.SendTo` | `certificate/sendto` | Yes | Displays the form for selecting who the certificate is sent to. |
| `CertificateVersion.Version` | `certificate/version` | Yes | Displays available standard versions for the certificate (if more than one). |
| `CertificateVersionNotApproved.NotApprovedToAssess` | `certificate/version/not-approved` | Yes | Informs the user that they are not approved to assess the selected standard version. |
| `Check` | `certificate/check` | Yes | Lets the user review and check certificate information before submission. |
| `ConfirmAddress` | `certificate/address/confirm` | Yes | Lets the user confirm the address for certificate delivery. |
| `Dashboard.Index` | — | Yes | Shows the main dashboard for the user after login. |
| `Date` | `certificate/date` | Yes | Lets the user enter the apprentice's achievement date. |
| `Declare` | `certificate/declaration` | Yes | Lets the user make a declaration related to the certificate. |
| `Grade` | `certificate/grade` | Yes | Allows the user to submit the certificate grade form. |
| `Home.AccessDenied` | — | Unknown | Informs the user they do not have access to the requested page. |
| `Home.Accessibility` | — | Unknown | Provides information about accessibility of the website. |
| `Home.ContactUs` | — | Unknown | Displays contact information or options to contact support. |
| `Home.CookieDetails` | — | Unknown | Shows detailed information about the site's cookies. |
| `Home.Cookies` | — | Unknown | Lets users manage their cookie preferences for analytics and marketing. |
| `Home.Index` | `/` | Unknown | Displays the home page of the application. |
| `Home.InvalidRole` | — | Yes | Informs the user their assigned role is invalid. |
| `Home.InvitePending` | — | Yes | Notifies the user that their invitation to join the organisation is pending. |
| `Home.NotActivated` | — | Yes | Informs the user their organisation is not activated yet. |
| `Home.NotRegistered` | — | Yes | Informs the user they are not registered with any organisation. |
| `Home.Privacy` | — | Unknown | Displays information about the privacy policy. |
| `Home.Rejected` | — | Yes | Notifies the user that their invitation or access request was rejected. |
| `InviteUser.Invite` | `/ManageUsers/Invite` | Unknown | Lets a privileged user invite another user to their organisation. |
| `InviteUser.Invited` | `/ManageUsers/{contactId}/Invited` | Unknown | Shows confirmation of a successful user invitation. |
| `ManageUsers.Index` | — | Unknown | Shows a list of users for the organisation, including their privileges. |
| `ManageUsers.SetStatusAndNotify` | — | Unknown | Lets an admin approve or reject a user and notifies them. |
| `OppFinder.ApplyFilters` | — | Unknown | Lets users apply sector and level filters to the assessment opportunity search results. |
| `OppFinder.ApplyFiltersPartial` | — | Unknown | Lets users apply sector and level filters to a partial section of the opportunity finder results. |
| `OppFinder.ChangePageApprovedStandards` | — | Unknown | Changes the current page of approved standards in the opportunities finder. |
| `OppFinder.ChangePageApprovedStandardsPartial` | — | Unknown | Changes the page of approved standards within a partial view. |
| `OppFinder.ChangePageInDevelopmentStandards` | — | Unknown | Changes the current page of in-development standards in the opportunities finder. |
| `OppFinder.ChangePageInDevelopmentStandardsPartial` | — | Unknown | Changes the page of in-development standards within a partial view. |
| `OppFinder.ChangePageProposedStandards` | — | Unknown | Changes the current page of proposed standards in the opportunities finder. |
| `OppFinder.ChangePageProposedStandardsPartial` | — | Unknown | Changes the page of proposed standards within a partial view. |
| `OppFinder.ContactUs` | — | Unknown | Displays a contact page for users who want to get in touch about assessment opportunities. |
| `OppFinder.Cookies` | — | Unknown | Lets users review and set their cookies consent preferences. |
| `OppFinder.ExpressionOfInterest` | — | Unknown | Lets a user submit an expression of interest for an assessment opportunity standard. |
| `OppFinder.Index` | — | Unknown | Main page for searching apprenticeship assessment opportunities, with filters for sectors, levels, and paginated lists. |
| `OppFinder.Privacy` | — | Unknown | Displays privacy information for users of the assessment opportunity finder. |
| `OppFinder.RefreshFiltersPartial` | — | Unknown | Updates the displayed sector and level filters in a partial view. |
| `OppFinder.ResetFilters` | — | Unknown | Resets all sector and level filters in the opportunity finder. |
| `OppFinder.ResetFiltersPartial` | — | Unknown | Lets the user reset sector and level filters for assessment opportunities. |
| `OppFinder.ResetSession` | — | Unknown | Resets the user's assessment opportunity search session to default state. |
| `OppFinder.Search` | — | Unknown | Lets the user search for assessment opportunities by search term. |
| `OppFinder.SearchPartial` | — | Unknown | Partially updates sector and level filters for assessment opportunities based on search term. |
| `OppFinder.ShowApprovedStandardDetails` | — | Unknown | Shows detailed information about an approved standard. |
| `OppFinder.ShowApprovedStandardsPerPage` | — | Unknown | Lets the user select how many approved standards to view per page. |
| `OppFinder.ShowApprovedStandardsPerPagePartial` | — | Unknown | Partially updates the number of approved standards shown per page. |
| `OppFinder.ShowInDevelopmentStandardDetails` | — | Unknown | Shows detailed information about a standard that is in development. |
| `OppFinder.ShowInDevelopmentStandardsPerPage` | — | Unknown | Lets the user select how many in-development standards to view per page. |
| `OppFinder.ShowInDevelopmentStandardsPerPagePartial` | — | Unknown | Partially updates the number of in-development standards shown per page. |
| `OppFinder.ShowProposedStandardDetails` | — | Unknown | Shows detailed information about a proposed standard. |
| `OppFinder.ShowProposedStandardsPerPage` | — | Unknown | Lets the user select how many proposed standards to view per page. |
| `OppFinder.ShowProposedStandardsPerPagePartial` | — | Unknown | Partially updates the number of proposed standards shown per page. |
| `OppFinder.SortApprovedStandards` | — | Unknown | Allows sorting of approved standards list. |
| `OppFinder.SortApprovedStandardsPartial` | — | Unknown | Partially updates sorting of approved standards. |
| `OppFinder.SortInDevelopmentStandards` | — | Unknown | — |
| `OppFinder.SortInDevelopmentStandardsPartial` | — | Unknown | — |
| `OppFinder.SortProposedStandards` | — | Unknown | — |
| `OppFinder.SortProposedStandardsPartial` | — | Unknown | — |
| `Option` | `certificate/option` | Yes | Handles submission of the selected certificate option. |
| `Organisation.ApiSubscriptionRequestAccess` | — | Yes | Redirects the organisation user to the API subscription access details. |
| `Organisation.ChangeAddress` | — | Yes | Lets an organisation update its address details. |
| `Organisation.ChangeEmail` | — | Yes | Lets an organisation update its contact email address. |
| `Organisation.ChangePhoneNumber` | — | Yes | Lets an organisation update its contact phone number. |
| `Organisation.ChangeWebsite` | — | Yes | Lets an organisation update its website address. |
| `Organisation.Index` | — | Yes | Displays summary information about the organisation. |
| `Organisation.OrganisationDetails` | — | Yes | Shows details and options for the organisation, including editing contact info. |
| `Organisation.RenewApiKey` | — | Yes | Lets the organisation renew its API key. |
| `Organisation.SelectOrChangeContactName` | — | Yes | Lets the organisation choose or change its primary contact person. |
| `OrganisationSearch.Confirm` | — | Yes | Lets the user confirm their selected organisation when registering or searching. |
| `OrganisationSearch.DealingWithRequest` | — | Yes | Handles the user's request to join or create an organisation. |
| `OrganisationSearch.FromResults` | — | Yes | Shows a page of search results allowing the user to select their organisation from a previous search query. |
| `OrganisationSearch.Index` | — | Yes | Lets the user search for their organisation by entering a search string. |
| `OrganisationSearch.NextResults` | — | Yes | Shows the next page of organisation search results to the user. |
| `OrganisationSearch.NoAccess` | — | Yes | Informs the user that they do not have access to the selected organisation and may start a request to gain access. |
| `OrganisationSearch.OrganisationChosen` | — | Yes | Lets the user select their organisation type after choosing an organisation from the search results. |
| `OrganisationSearch.Results` | — | Yes | Shows the search results for organisations matching the user's search string. |
| `OrganisationStandards.Index` | — | Yes | Allows the user to view the list of standards their organisation is approved for. |
| `OrganisationStandards.OrderPipeline` | — | Yes | Enables the user to view and sort the pipeline of apprentices by standard, provider, and estimated EPA date. |
| `OrganisationStandards.Pipeline` | — | Yes | Lets the user view their current EPA pipeline, optionally filtered by standard, provider, or EPA date. |
| `PreviousAddress` | `certificate/address/select-previous` | Yes | Lets the user select a previous address for certificate delivery. |
| `Recipient` | `certificate/address/recipient` | Yes | Lets the user specify the recipient for the certificate delivery. |
| `RequestAccess.RequestAccess` | — | Yes | Lets a user request access to a privilege. |
| `RequestAccess.RequestSent` | `/RequestAccess/RequestSent/{privilegeId}` | Yes | Shows confirmation that the access request for a privilege has been sent. |
| `Search.Index` | — | Unknown | Allows the user to search for a learner by surname and unique learner number (ULN). |
| `Search.PrivatelyFundedDraft` | — | Unknown | Informs the user about privately funded apprentice records with a draft certificate. |
| `Search.Result` | — | Unknown | Displays the main search result for an apprentice or, if multiple, allows the user to choose the correct standard. |
| `SendTo` | `certificate/sendto` | Yes | Handles form submission for who the certificate is sent to, and transitions to the relevant address form. |
| `StandardController.AddStandardChooseVersions` | `standard/add-standard/{search}/{referenceNumber}/choose-versions`, `standard/add-standard/choose-versions` | Yes | Lets the user select one or more versions of a standard to add and confirm that they have read the assessment plan. |
| `StandardController.AddStandardConfirm` | `standard/add-standard/{search}/{referenceNumber}/confirm`, `standard/add-standard/confirm` | Yes | Confirms the addition of a selected standard and its versions to the organisation. |
| `StandardController.AddStandardConfirmation` | `standard/add-standard/{referenceNumber}/confirmation` | Yes | Confirms that a new standard has been added to the organisation. |
| `StandardController.AddStandardSearch` | `standard/add-standard/{search?}`, `standard/add-standard` | Yes | Lets the user search for a standard to add. |
| `StandardController.AddStandardSearchResults` | `standard/add-standard/{search}/results` | Yes | Shows the results of the standard search. |
| `StandardController.ApplyStandardConfirm` | `standard/{id}/apply-standard/{search}/{referenceNumber}/confirm` | Yes | Lets the user confirm their intent to apply for a standard before proceeding. |
| `StandardController.ApplyStandardConfirmOfqual` | `standard/{id}/apply-standard/{search}/{referenceNumber}/confirm-ofqual` | Yes | Lets the user confirm intent to apply for a standard regulated by Ofqual. |
| `StandardController.ApplyStandardOfsShutterPage` | `standard/{id}/confirm-ofs` | Yes | Shows information if the selected standard is regulated by the Office for Students, possibly advising further action before proceeding. |
| `StandardController.ApplyStandardSearch` | `standard/{id}/apply-standard/{search?}`, `standard/{id}/apply-standard` | Yes | Lets the user search for an apprenticeship standard to apply for. |
| `StandardController.ApplyStandardSearchResults` | `standard/{id}/apply-standard/{search}/results` | Yes | Displays the list of results for standards matching the user's search criteria during their application. |
| `StandardController.OptInStandardVersion` | `standard/opt-in/{referenceNumber}/{version}`, `standard/opt-in` | Yes | Allows the user to opt in to deliver a specific version of a standard. |
| `StandardController.OptInStandardVersionConfirmation` | `standard/opt-in/{referenceNumber}/{version}/confirmation` | Yes | Confirms that the user has opted in to deliver a specific version of a standard. |
| `StandardController.OptOutStandardVersion` | `standard/opt-out/{referenceNumber}/{version}`, `standard/opt-out` | Yes | Allows the user to opt out of delivering a specific version of a standard. |
| `StandardController.OptOutStandardVersionConfirmation` | `standard/opt-out/{referenceNumber}/{version}/confirmation` | Yes | Confirms that the user has opted out of delivering a specific version of a standard. |
| `StandardController.StandardDetails` | `standard/standard-details/{referenceNumber}` | Yes | Displays details and available versions for a selected apprenticeship standard. |
| `UserDetails.Details` | — | Unknown | Shows details of a specific user's account and privileges. |
| `UserDetails.EditPermissions` | `/ManageUsers/{contactId}/permissions` | Unknown | Lets an admin edit the permissions (privileges) for a user. |
| `UserDetails.Remove` | — | Unknown | Shows a confirmation page for removing a user from the organisation. |
| `UserDetails.RemoveConfirmed` | — | Unknown | Confirms removal of a user from the organisation. |
| `UserDetails.Removed` | — | Unknown | Shows a confirmation that the user has been removed from the organisation. |
| `Version` | `certificate/version` | Yes | Handles submission of the selected certificate standard version. |
| `choose` | — | Unknown | Lets the user select the correct standard from multiple search result options. |

## Form fields

Field definitions only: no values a user enters are recorded.

### `Account.CreateAnAccount`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `GivenName` | text | Given name | — | required; must not be empty | — |
| `FamilyName` | text | Family name | — | required; must not be empty | — |

### `Application.ConfirmCancelApplication`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `AreYouSure` | radios | Are you sure you want to cancel your application to assess this standard?! Warning If you select yes, we will not take into account any answers you entered as part of your application to assess If you | — | required; user must select Yes or No | Yes, No |

### `ApplyForWithdrawal.CheckWithdrawalRequest`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Continue` | radios | Do you want to continue with this withdrawal request? | — | required; value must be 'yes' or 'no' | Yes, No, return to your withdrawal requests |

### `ApplyForWithdrawal.TypeOfWithdrawal`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `TypeOfWithdrawal` | radios | What are you withdrawing from? | — | required; must be 'StandardWithdrawal' or 'OrganisationWithdrawal' | — |

### `CertificateFamilyName.FamilyName`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `FamilyName` | text | What is the apprentice's last name? | — | — | — |

### `CertificateGivenNames.GivenNames`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `GivenNames` | text | — | — | — | — |

### `CertificateHistory.Index`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SearchTerm` | text | — | — | — | — |

### `Date`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Day` | text | Day | — | required; must be a number; must be between 1 and 31; must form a valid date with month and year; date must not be before 2017-01-01 nor in the future | — |
| `Month` | text | Month | — | required; must be a number; must be between 1 and 12; must form a valid date with day and year; date must not be before 2017-01-01 nor in the future | — |
| `Year` | text | Year | — | required; must be 4 characters; must be a number; must form a valid date with day and month; date must not be before 2017-01-01 nor in the future | — |

### `Home.Cookies`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `cookies-AnalyticsConsent` | radios | Cookies that measure website use | — | — | Use cookies that measure my website use, Do not use cookies that measure my website use |
| `cookies-MarketingConsent` | radios | Cookies that help with our communications and marketing | — | — | Use cookies that help with communications and marketing, Do not use cookies that help with communications and marketing |

### `InviteUser.Invite`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `GivenName` | text | Given name | Yes | required | — |
| `FamilyName` | text | Family name | Yes | required | — |
| `Email` | text | Email address | Yes | email address; required; must be a valid email address | — |
| `ViewDashboard` | checkboxes | — | — | — | View dashboard |

### `OppFinder.ApplyFiltersPartial`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `sectorFilters` | checkboxes | Sectors | — | — | — |
| `levelFilters` | checkboxes | Levels | — | — | — |

### `OppFinder.ChangePageApprovedStandardsPartial`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `ApprovedStandardsPerPage` | select | Standards per page | — | — | — |

### `OppFinder.ChangePageInDevelopmentStandardsPartial`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `InDevelopmentStandardsPerPage` | select | Standards per page | — | — | — |

### `OppFinder.ChangePageProposedStandardsPartial`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `ProposedStandardsPerPage` | select | Standards per page | — | — | — |

### `OppFinder.Cookies`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `cookies-AnalyticsConsent` | radios | Cookies that measure website use | — | — | Use cookies that measure my website use, Do not use cookies that measure my website use |
| `cookies-MarketingConsent` | radios | Cookies that help with our communications and marketing | — | — | Use cookies that help with communications and marketing, Do not use cookies that help with communications and marketing |

### `OppFinder.ExpressionOfInterest`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Email` | email | Email address | Yes | required | — |
| `OrganisationName` | text | Organisation name | Yes | required | — |
| `ContactName` | text | Full name | Yes | required | — |
| `ContactNumber` | telephone | Telephone number (optional) | — | — | — |

### `OppFinder.Index`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SearchTerm` | text | — | — | — | — |
| `sectorFilters` | checkboxes | Sectors | — | — | — |
| `levelFilters` | checkboxes | Levels | — | — | — |
| `ApprovedStandardsPerPage` | select | Standards per page | — | — | — |
| `InDevelopmentStandardsPerPage` | select | Standards per page | — | — | — |
| `ProposedStandardsPerPage` | select | Standards per page | — | — | — |

### `OppFinder.RefreshFiltersPartial`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `sectorFilters` | checkboxes | Sectors | — | — | — |
| `levelFilters` | checkboxes | Levels | — | — | — |

### `OppFinder.ResetFiltersPartial`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `sectorFilters` | checkboxes | Sectors | — | — | — |
| `levelFilters` | checkboxes | Levels | — | — | — |

### `OppFinder.SearchPartial`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `sectorFilters` | checkboxes | Sectors | — | — | — |
| `levelFilters` | checkboxes | Levels | — | — | — |

### `Organisation.ChangeAddress`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `postcodeSearch` | text | — | — | — | — |
| `AddressLine1` | text | Building and street line 1 of 2 | Yes | required | — |
| `AddressLine2` | text | Building and street line 2 of 2 | — | — | — |
| `AddressLine3` | text | Town or city | Yes | required | — |
| `AddressLine4` | text | County | — | — | — |
| `Postcode` | text | Postcode | Yes | required | — |

### `Organisation.ChangeEmail`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Email` | text | Contact email | Yes | required | — |

### `Organisation.ChangePhoneNumber`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `PhoneNumber` | text | Phone number | Yes | required | — |

### `Organisation.ChangeWebsite`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `WebsiteLink` | text | — | Yes | required | — |

### `Organisation.SelectOrChangeContactName`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `PrimaryContact` | radios | Contacts | Yes | required | — |

### `OrganisationSearch.Confirm`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `OrganisationType` | radios | — | — | — | — |

### `OrganisationSearch.Index`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SearchString` | text | — | — | — | — |

### `OrganisationSearch.OrganisationChosen`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `OrganisationType` | radios | — | — | — | — |

### `OrganisationSearch.Results`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SearchString` | text | — | — | — | — |

### `OrganisationStandards.OrderPipeline`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SelectedStandard` | select | Standard | — | — | — |
| `SelectedProvider` | select | Training provider | — | — | — |
| `SelectedEPADate` | select | Estimated EPA date | — | — | — |

### `OrganisationStandards.Pipeline`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SelectedStandard` | select | Standard | — | — | — |
| `SelectedProvider` | select | Training provider | — | — | — |
| `SelectedEPADate` | select | Estimated EPA date | — | — | — |

### `Search.Index`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Surname` | text | ["Lastname"] | — | required | — |
| `Uln` | text | Unique learner number ( ULN ) | — | required; must be exactly 10 digits | — |

### `Search.Result`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `StdCode` | radios | — | — | required | — |

### `StandardController.AddStandardChooseVersions`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SelectedVersions` | checkboxes | Select all that apply | — | required; at least one version must be selected | — |
| `IsConfirmed` | checkboxes | — | — | required; must be true (must confirm you have read the assessment plan) | — |

### `StandardController.AddStandardSearch`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Search` | text | Which standard would you like to add? | — | required; must be at least 3 characters and not whitespace only | — |

### `StandardController.ApplyStandardSearch`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Search` | text | What standard are you applying for? | — | required; must be at least 3 characters; must not be only whitespace | — |

### `UserDetails.EditPermissions`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `viewDashboard` | checkboxes | Permissions | — | — | View dashboard |

### `choose`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `StdCode` | radios | — | — | required | — |

