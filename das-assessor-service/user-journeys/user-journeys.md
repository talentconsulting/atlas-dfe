# User journeys: SkillsFundingAgency/das-assessor-service

Generated from `master/src`: 165 pages, 234 transitions, 8 journeys. 🔒 means sign-in is required. Dotted arrows return to a hub.

## View and manage organisation profile

The user views and edits organisation details, contact information, and API credentials from the organisation homepage.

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
  p0["OrganisationDetails 🔒"] --> p7["RenewApiKey 🔒"]
  p7["RenewApiKey 🔒"] -.-> p0["OrganisationDetails 🔒"]
  p0["OrganisationDetails 🔒"] --> p8["Index 🔒"]
```

## Add a new standard to the organisation

The user searches for a standard, selects versions, confirms, and adds the standard to their organisation's list.

```mermaid
flowchart LR
  p0["AddStandardSearch 🔒"] -->|"after submitting a valid search"| p1["AddStandardSearchResults 🔒"]
  p1["AddStandardSearchResults 🔒"] --> p2["AddStandardChooseVersions 🔒"]
  p2["AddStandardChooseVersions 🔒"] --> p3["AddStandardConfirm 🔒"]
  p3["AddStandardConfirm 🔒"] -->|"after saving the form"| p4["AddStandardConfirmation 🔒"]
```

## Search and manage assessment opportunities

The user finds apprenticeship standards using filters and search, views standard details, and submits expressions of interest if available.

Complete the sections in any order, returning to the hub.

```mermaid
flowchart LR
  p0["Index"] --> p1["ShowApprovedStandardDetails"]
  p0["Index"] --> p2["ShowInDevelopmentStandardDetails"]
  p0["Index"] --> p3["ShowProposedStandardDetails"]
```

## Register and link to an organisation

A new user creates an account and links it with an organisation, joining or creating one as needed, and reaches the dashboard.

```mermaid
flowchart LR
  p0["CreateAnAccount 🔒"] -->|"after successful account creation"| p1["Index 🔒"]
  p1["Index 🔒"] --> p2["Results 🔒"]
```

## Application process for assessing a standard

A user starts a new application or resumes, and completes the application journey including reviewing feedback and submitting.

Complete the sections in any order, returning to the hub.

```mermaid
flowchart LR
  p0["Applications 🔒"] -->|"if organisation is approved or there is one or more applications"| p1["StandardApplications 🔒"]
  p0["Applications 🔒"] -->|"if application is in progress"| p2["SequenceSignPost 🔒"]
  p2["SequenceSignPost 🔒"] -.->|"if the application is null"| p0["Applications 🔒"]
  p0["Applications 🔒"] -->|"when starting a new application"| p3["StartApplication 🔒"]
```

## Create and submit an apprentice certificate

The user creates a certificate by entering required apprentice information, grades and declaration, selects delivery options, reviews and submits it.

```mermaid
flowchart LR
  p0["Start 🔒"] -->|"if more than one standard version is available"| p1["Version 🔒"]
  p1["Version 🔒"] -->|"after saving the form"| p2["Declare 🔒"]
  p2["Declare 🔒"] -->|"after saving the declaration form"| p3["Grade 🔒"]
  p3["Grade 🔒"] -->|"after saving the form"| p4["Date 🔒"]
  p4["Date 🔒"] -->|"if selected grade is not 'Fail'"| p5["SendTo 🔒"]
  p5["SendTo 🔒"] -->|"when SendTo is Apprentice after saving"| p6["Address 🔒"]
  p6["Address 🔒"] --> p7["ConfirmAddress 🔒"]
  p7["ConfirmAddress 🔒"] --> p8["Check 🔒"]
  p8["Check 🔒"] -->|"after submitting the form and passing validation"| p9["Confirm 🔒"]
```

## Apply to withdraw from a standard

A user starts the process to withdraw from a standard, selects the standard and type of withdrawal, and reviews withdrawal requests.

```mermaid
flowchart LR
  p0["ChooseStandardForWithdrawal 🔒"] --> p1["TypeOfWithdrawal 🔒"]
  p1["TypeOfWithdrawal 🔒"] --> p2["WithdrawalApplications 🔒"]
```

## Add a new standard to an organisation

The user searches for a standard, selects versions, confirms and completes addition of a new standard for delivery.

```mermaid
flowchart LR
  p0["AddStandardSearch 🔒"] -->|"after submitting a valid search"| p1["AddStandardSearchResults 🔒"]
  p1["AddStandardSearchResults 🔒"] --> p2["AddStandardChooseVersions 🔒"]
  p2["AddStandardChooseVersions 🔒"] --> p3["AddStandardConfirm 🔒"]
  p3["AddStandardConfirm 🔒"] -->|"after saving the form"| p4["AddStandardConfirmation 🔒"]
```

## Pages

| Page | Route | Sign-in | Purpose |
| --- | --- | --- | --- |
| `Account.AccessDenied` | — | Unknown | Informs the user that they do not have access to the requested feature or privilege. |
| `Account.Callback` | — | Unknown | — |
| `Account.ChangeSignInDetails` | — | Yes | Lets the user change their sign-in details. |
| `Account.CreateAnAccount` | — | Yes | Allows a user to create an account by submitting their given and family name. |
| `Account.PostSignIn` | — | Unknown | Processes user sign-in and redirects based on the authentication result. |
| `Account.SignIn` | — | Unknown | Initiates the user sign-in flow. |
| `Account.SignedOut` | — | Unknown | Shows the user has signed out. |
| `Address` | `certificate/address/enter` | Yes | Displays or processes the certificate address entry for the user. |
| `Application.ApplicationCancelled` | `/Application/{id}/Cancelled` | Yes | Informs the user their application has been cancelled. |
| `Application.Applications` | `/Application` | Yes | Shows the user's applications or redirects depending on application status. |
| `Application.ConfirmCancelApplication` | `/Application/{id}/ConfirmCancel` | Yes | Allows the user to confirm if they want to cancel their application. |
| `Application.DeleteAnswer` | `/Application/DeleteAnswer` | Yes | Deletes an answer from an application page. |
| `Application.DeleteFile` | `Application/{Id}/SequenceNo/{sequenceNo}/Section/{sectionId}/Page/{pageId}/Question/{questionId}/Filename/{filename}/RedirectAction/{__redirectAction}` | Yes | Deletes a file uploaded for an application question. |
| `Application.Download` | `Application/{Id}/Section/{sectionId}/Page/{pageId}/Question/{questionId}/{filename}/Download` | Yes | Allows the user to download a file from an application question. |
| `Application.Feedback` | `/Application/{id}/Feedback` | Yes | Lets the user view and respond to application feedback. |
| `Application.FinancialExpiredRedir` | — | Yes | Informs the user that financial information has expired and provides an assessment URL. |
| `Application.NotSubmitted` | `/Application/{Id}/NotSubmitted` | Yes | Shows the user that their application has not been submitted. |
| `Application.Page` | `/Application/{Id}/Sequences/{sequenceNo}/Sections/{sectionNo}/Pages/{pageId}` | Yes | Displays and lets the user interact with a specific page in an application section. |
| `Application.SaveAnswers` | `/Application/{Id}/Sequences/{sequenceNo}/Sections/{sectionNo}/Pages/{pageId}` | Yes | Processes and saves answers the user submits for a particular application page. |
| `Application.SaveMultiplePageAnswers` | `/Application/{Id}/Sequences/{sequenceNo}/Sections/{sectionNo}/Pages/{pageId}/multiple` | Yes | Processes and saves multiple answers for pages that allow multiple answers in an application. |
| `Application.Section` | `/Application/{Id}/Sequences/{sequenceNo}/Sections/{sectionNo}` | Yes | Displays and manages an application section. |
| `Application.SequenceSignPost` | `/Application/{Id}` | Yes | Directs the user to the relevant sequence or next step in their application. |
| `Application.StartApplication` | `/Application` | Yes | Starts a new application for the user. |
| `Application.StartOrResumeApplication` | — | Yes | Starts or resumes a financial assessment application. |
| `Application.Submit` | `/Application/{Id}/Submit/{sequenceNo}` | Yes | Lets the user submit a completed application sequence. |
| `Application.Submitted` | `/Application/{Id}/Submitted` | Yes | Shows the user that their application has been successfully submitted. |
| `ApplicationController.Sequence` | `/Application/{Id}/Sequence/{sequenceNo}` | Yes | Displays a specific sequence in the user's application process. |
| `ApplicationController.StandardApplications` | `/Application/StandardApplications` | Yes | Shows the user's standard applications and financial assessment status. |
| `ApplyForWithdrawal.CheckWithdrawalRequest` | — | Yes | Lets the user confirm whether they want to continue with a withdrawal request. |
| `ApplyForWithdrawal.ChooseStandardForWithdrawal` | — | Yes | Lets the user select a standard from which they wish to withdraw. |
| `ApplyForWithdrawal.Index` | — | Yes | Shows the start page for withdrawal requests. |
| `ApplyForWithdrawal.TypeOfWithdrawal` | — | Yes | Lets the user select what they wish to withdraw from. |
| `ApplyForWithdrawalController.WithdrawalApplications` | `withdrawal/requests` | Yes | Displays a list of current withdrawal applications. |
| `ApplyToAssessStandard.GoToApplyToAssessStandard` | — | Unknown | Redirects the user to start an application to assess a standard. |
| `ApplyToAssessStandard.Index` | — | Unknown | Shows an entry page for applying to assess a standard. |
| `Back` | `certificate/declaration/back` | Yes | Lets the user go back from the declaration step to previous certificate-related pages. |
| `Certificate.Start` | `certificate` | Yes | Starts the process of creating a certificate for an apprentice. |
| `CertificateAddress.Address` | `certificate/address/enter` | Yes | Displays or processes the certificate address entry for the user. |
| `CertificateAddress.ConfirmAddress` | `certificate/address/confirm` | Yes | Lets the user confirm the certificate address details. |
| `CertificateAddress.PreviousAddress` | `certificate/address/select-previous` | Yes | Lets the user select a previously used address. |
| `CertificateAddress.Recipient` | `certificate/address/recipient` | Yes | Lets the user specify or confirm the certificate recipient details. |
| `CertificateCheck.Check` | `certificate/check` | Yes | Lets the user check and verify certificate details before final submission. |
| `CertificateConfirmation.Confirm` | `certificate/confirmation` | Yes | Displays confirmation after certificate submission. |
| `CertificateDate.Date` | `certificate/date` | Yes | Shows the page for entering the apprentice's achievement date. |
| `CertificateDeclaration.Declare` | `certificate/declaration` | Yes | Shows the page for making a declaration about the apprentice for the certificate. |
| `CertificateFamilyName.FamilyName` | `certificate/familyname` | Unknown | Lets the user enter the apprentice's last name for the certificate. |
| `CertificateGivenNames.GivenNames` | `certificate/givennames` | Unknown | Lets the user enter the apprentice's given (first and middle) names for the certificate. |
| `CertificateGrade.Grade` | `certificate/grade` | Yes | Allows the user to enter or view the certificate grade. |
| `CertificateHistory.ChangePageCertificateHistory` | — | Unknown | Shows a different page of certificate history results. |
| `CertificateHistory.Index` | — | Unknown | Displays the certificate history and allows searching, sorting, and paging. |
| `CertificateHistory.ResetSession` | — | Unknown | Resets the certificate history session and search filters. |
| `CertificateHistory.Search` | — | Unknown | Shows search results for the certificate history based on the search term. |
| `CertificateHistory.SortCertificateHistory` | — | Unknown | Sorts the certificate history based on the chosen sort column and direction. |
| `CertificateOption.Option` | `certificate/option` | Yes | Lets the user select an option for the certificate, if multiple options are available. |
| `CertificateOptionBack` | `certificate/option/back` | Yes | Handles the user request to go back from the certificate option selection page. |
| `CertificateSendTo.SendTo` | `certificate/sendto` | Yes | Lets the user choose the recipient of the certificate. |
| `CertificateVersion.Version` | `certificate/version` | Yes | Lets the user select the version for the certificate standard. |
| `CertificateVersionNotApproved.NotApprovedToAssess` | `certificate/version/not-approved` | Yes | Informs the user they are not approved to assess the selected standard version. |
| `Check` | `certificate/check` | Yes | Lets the user check and verify certificate details before final submission. |
| `ConfirmAddress` | `certificate/address/confirm` | Yes | Lets the user confirm the certificate address details. |
| `Dashboard.Index` | — | Yes | Displays the dashboard for the user, summarising relevant organisational and assessment data. |
| `Date` | `certificate/date` | Yes | Lets the user enter the day, month, and year of the apprentice's achievement date. |
| `Declare` | `certificate/declaration` | Yes | Lets the user confirm or make a declaration about the apprentice's completion. |
| `Grade` | `certificate/grade` | Yes | Allows the user to enter or view the certificate grade. |
| `Home.AccessDenied` | — | Unknown | Informs the user that they do not have access to the requested page. |
| `Home.Accessibility` | — | Unknown | Provides accessibility information about the website for users. |
| `Home.ContactUs` | — | Unknown | Allows users to view how they can contact support or the organisation. |
| `Home.CookieDetails` | — | Unknown | Shows detailed information about cookies used by the website. |
| `Home.Cookies` | — | Unknown | Lets the user specify consent for analytics and marketing cookies. |
| `Home.Index` | `/` | Unknown | Landing page for the website, introducing the service. |
| `Home.InvalidRole` | — | Yes | Informs the user that their role is not valid for accessing certain areas. |
| `Home.InvitePending` | — | Yes | Notifies users that their invitation is still pending for organisation access. |
| `Home.NotActivated` | — | Yes | Notifies users that their organisation is not yet activated. |
| `Home.NotRegistered` | — | Yes | Informs users that they are not registered with an organisation. |
| `Home.Privacy` | — | Unknown | Displays the privacy policy for the website. |
| `Home.Rejected` | — | Yes | Notifies the user that their registration or access request has been rejected. |
| `InviteUser.Invite` | `/ManageUsers/Invite` | Unknown | Allows an authorised user to invite a new contact to their organisation. |
| `InviteUser.Invited` | `/ManageUsers/{contactId}/Invited` | Unknown | Confirms that a user has been successfully invited to the organisation. |
| `ManageUsers.Index` | — | Unknown | Displays a list of users and their privileges for the organisation. |
| `ManageUsers.SetStatusAndNotify` | — | Unknown | Lets the admin approve or reject a user's status and sends a notification. |
| `OppFinder.ApplyFilters` | — | Unknown | Saves the selected sector and level filters to update the displayed list of standards. |
| `OppFinder.ApplyFiltersPartial` | — | Unknown | Applies filters for sector and level to update part of the standards list without reloading the full page. |
| `OppFinder.ChangePageApprovedStandards` | — | Unknown | Changes to a different page of approved standards in the opportunity finder. |
| `OppFinder.ChangePageApprovedStandardsPartial` | — | Unknown | Changes to a different page of approved standards in a partial update (e.g., AJAX). |
| `OppFinder.ChangePageInDevelopmentStandards` | — | Unknown | Changes to a different page of in-development standards in the opportunity finder. |
| `OppFinder.ChangePageInDevelopmentStandardsPartial` | — | Unknown | Changes to a different page of in-development standards in a partial update. |
| `OppFinder.ChangePageProposedStandards` | — | Unknown | Changes to a different page of proposed standards in the opportunity finder. |
| `OppFinder.ChangePageProposedStandardsPartial` | — | Unknown | Changes to a different page of proposed standards in a partial update. |
| `OppFinder.ContactUs` | — | Unknown | Provides information or a way to contact the service. |
| `OppFinder.Cookies` | — | Unknown | Allows the user to manage their cookie settings for analytics and marketing. |
| `OppFinder.ExpressionOfInterest` | — | Unknown | Allows users to submit an expression of interest for an apprenticeship standard. |
| `OppFinder.Index` | — | Unknown | Displays the main opportunity finder search page with filters and pagination options. |
| `OppFinder.Privacy` | — | Unknown | Displays privacy information related to the service. |
| `OppFinder.RefreshFiltersPartial` | — | Unknown | Refreshes the filter options for sector and level in a partial update. |
| `OppFinder.ResetFilters` | — | Unknown | Resets all applied sector and level filters in the opportunity finder. |
| `OppFinder.ResetFiltersPartial` | — | Unknown | Lets the user reset sector and level filters for assessment opportunities, showing them as partial UI. |
| `OppFinder.ResetSession` | — | Unknown | Resets the user's session state for searching assessment opportunities. |
| `OppFinder.Search` | — | Unknown | Lets the user search for assessment opportunities using a search term. |
| `OppFinder.SearchPartial` | — | Unknown | Provides filtered results for sectors and levels as part of a partial UI update during a search. |
| `OppFinder.ShowApprovedStandardDetails` | — | Unknown | Shows details for an approved apprenticeship standard. |
| `OppFinder.ShowApprovedStandardsPerPage` | — | Unknown | Lets the user select how many approved apprenticeship standards to show per page. |
| `OppFinder.ShowApprovedStandardsPerPagePartial` | — | Unknown | Provides partial UI update for setting the number of approved standards per page. |
| `OppFinder.ShowInDevelopmentStandardDetails` | — | Unknown | Displays details for a standard in development. |
| `OppFinder.ShowInDevelopmentStandardsPerPage` | — | Unknown | Lets the user select how many in-development apprenticeship standards to show per page. |
| `OppFinder.ShowInDevelopmentStandardsPerPagePartial` | — | Unknown | Provides partial UI update for setting the number of in-development standards per page. |
| `OppFinder.ShowProposedStandardDetails` | — | Unknown | Displays details for a proposed apprenticeship standard. |
| `OppFinder.ShowProposedStandardsPerPage` | — | Unknown | Lets the user select how many proposed apprenticeship standards to show per page. |
| `OppFinder.ShowProposedStandardsPerPagePartial` | — | Unknown | Provides partial UI update for setting the number of proposed standards per page. |
| `OppFinder.SortApprovedStandards` | — | Unknown | Lets the user sort approved apprenticeship standards. |
| `OppFinder.SortApprovedStandardsPartial` | — | Unknown | Updates the UI partially to reflect sorting of approved standards. |
| `OppFinder.SortInDevelopmentStandards` | — | Unknown | Lets the user sort the list of 'in development' standards according to specified columns and directions. |
| `OppFinder.SortInDevelopmentStandardsPartial` | — | Unknown | Lets the user sort a partial list of 'in development' standards according to specified columns and directions, returning a partial view. |
| `OppFinder.SortProposedStandards` | — | Unknown | Lets the user sort the list of 'proposed' standards according to specified columns and directions. |
| `OppFinder.SortProposedStandardsPartial` | — | Unknown | Lets the user sort a partial list of 'proposed' standards according to specified columns and directions, returning a partial view. |
| `Option` | `certificate/option` | Yes | Lets the user select an option for the certificate, if multiple options are available. |
| `Organisation.ApiSubscriptionRequestAccess` | — | Yes | Redirects users to request access for an API subscription for their organisation. |
| `Organisation.ChangeAddress` | — | Yes | Lets the user update the organisation's address details. |
| `Organisation.ChangeEmail` | — | Yes | Lets the user update the organisation's contact email address. |
| `Organisation.ChangePhoneNumber` | — | Yes | Lets the user update the organisation's phone number. |
| `Organisation.ChangeWebsite` | — | Yes | Lets the user update the organisation's website link. |
| `Organisation.Index` | — | Yes | Shows the homepage or profile page for the user's organisation. |
| `Organisation.OrganisationDetails` | — | Yes | Shows detailed information about the organisation and allows access to edit details. |
| `Organisation.RenewApiKey` | — | Yes | Lets the user view and renew the API key for their organisation. |
| `Organisation.SelectOrChangeContactName` | — | Yes | Lets the user select or change the primary contact for their organisation. |
| `OrganisationSearch.Confirm` | — | Yes | Lets the user confirm the organisation they have searched for and specify its type. |
| `OrganisationSearch.DealingWithRequest` | — | Yes | Handles a user's request to interact with an organisation, such as joining or creating it, after confirming details. |
| `OrganisationSearch.FromResults` | — | Yes | Lets the user return to the organisation search results, applying updated criteria or navigation. |
| `OrganisationSearch.Index` | — | Yes | Allows the user to enter information to search for an organisation. |
| `OrganisationSearch.NextResults` | — | Yes | Lets the user view the next set of organisation search results. |
| `OrganisationSearch.NoAccess` | — | Yes | Displays information when the user does not have access to a requested organisation. |
| `OrganisationSearch.OrganisationChosen` | — | Yes | Lets the user confirm their chosen organisation and specify its type as part of the access request process. |
| `OrganisationSearch.Results` | — | Yes | Shows the search results for organisations matching the criteria provided. |
| `OrganisationStandards.Index` | — | Yes | Displays the list of approved standards with versions for the user's organisation. |
| `OrganisationStandards.OrderPipeline` | — | Yes | Shows and allows ordering/filtering of the EPA pipeline by different columns. |
| `OrganisationStandards.Pipeline` | — | Yes | Displays the EPA pipeline and allows filtering by standard, provider, and estimated EPA date. |
| `PreviousAddress` | `certificate/address/select-previous` | Yes | Lets the user select a previously used address. |
| `Recipient` | `certificate/address/recipient` | Yes | Lets the user specify or confirm the certificate recipient details. |
| `RequestAccess.RequestAccess` | — | Yes | Allows a user to request access to a privilege. |
| `RequestAccess.RequestSent` | `/RequestAccess/RequestSent/{privilegeId}` | Yes | Shows confirmation that an access request for a privilege has been sent. |
| `Search.Index` | — | Unknown | Lets the user search for a learner by surname and unique learner number. |
| `Search.PrivatelyFundedDraft` | — | Unknown | Displays a message or handling for privately funded draft certificate results. |
| `Search.Result` | — | Unknown | Displays the selected learner’s result or lets the user select a result from multiple options. |
| `SendTo` | `certificate/sendto` | Yes | Lets the user choose the recipient of the certificate. |
| `StandardController.AddStandardChooseVersions` | `standard/add-standard/{search}/{referenceNumber}/choose-versions`, `standard/add-standard/choose-versions` | Yes | Allows the user to select versions of a standard and confirm understanding before adding it to their organisation's list. |
| `StandardController.AddStandardConfirm` | `standard/add-standard/{search}/{referenceNumber}/confirm`, `standard/add-standard/confirm` | Yes | Shows a confirmation step before adding the selected standard versions to the organisation. |
| `StandardController.AddStandardConfirmation` | `standard/add-standard/{referenceNumber}/confirmation` | Yes | Confirms that a new standard has been added for the organisation. |
| `StandardController.AddStandardSearch` | `standard/add-standard/{search?}`, `standard/add-standard` | Yes | Lets the user search for a standard they would like to add. |
| `StandardController.AddStandardSearchResults` | `standard/add-standard/{search}/results` | Yes | Displays the search results for adding a standard based on the user's search input. |
| `StandardController.ApplyStandardConfirm` | `standard/{id}/apply-standard/{search}/{referenceNumber}/confirm` | Yes | Lets the user confirm application for a selected standard. |
| `StandardController.ApplyStandardConfirmOfqual` | `standard/{id}/apply-standard/{search}/{referenceNumber}/confirm-ofqual` | Yes | Lets the user confirm application for a selected Ofqual standard. |
| `StandardController.ApplyStandardOfsShutterPage` | `standard/{id}/confirm-ofs` | Yes | Informs the user about special actions or information required for OfS-regulated apprenticeship standards during the application process. |
| `StandardController.ApplyStandardSearch` | `standard/{id}/apply-standard/{search?}`, `standard/{id}/apply-standard` | Yes | Allows the user to search for apprenticeship standards as part of the application process. |
| `StandardController.ApplyStandardSearchResults` | `standard/{id}/apply-standard/{search}/results` | Yes | Shows the results of the user's apprenticeship standard search during application. |
| `StandardController.OptInStandardVersion` | `standard/opt-in/{referenceNumber}/{version}`, `standard/opt-in` | Yes | Allows the user to opt in to a specific version of a standard. |
| `StandardController.OptInStandardVersionConfirmation` | `standard/opt-in/{referenceNumber}/{version}/confirmation` | Yes | Confirms to the user that they have successfully opted in to deliver a specific version of an apprenticeship standard. |
| `StandardController.OptOutStandardVersion` | `standard/opt-out/{referenceNumber}/{version}`, `standard/opt-out` | Yes | Allows the user to opt out of a specific version of a standard. |
| `StandardController.OptOutStandardVersionConfirmation` | `standard/opt-out/{referenceNumber}/{version}/confirmation` | Yes | Confirms to the user that they have opted out of delivering a specific version of an apprenticeship standard. |
| `StandardController.StandardDetails` | `standard/standard-details/{referenceNumber}` | Yes | Displays the detailed information for a particular apprenticeship standard and its versions. |
| `UserDetails.Details` | — | Unknown | Displays the details and assigned privileges for a specific user. |
| `UserDetails.EditPermissions` | `/ManageUsers/{contactId}/permissions` | Unknown | Allows editing of a user's permissions and privileges. |
| `UserDetails.Remove` | — | Unknown | Presents a confirmation prompt to remove a user from the organisation. |
| `UserDetails.RemoveConfirmed` | — | Unknown | Processes the user removal after confirmation. |
| `UserDetails.Removed` | — | Unknown | Shows a confirmation that a user has been removed from the organisation. |
| `Version` | `certificate/version` | Yes | Lets the user select the version for the certificate standard. |
| `choose` | — | Unknown | Lets the user choose a standard from a list when there are multiple possible results. |

## Form fields

Field definitions only: no values a user enters are recorded.

### `Account.CreateAnAccount`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `GivenName` | text | Given name | — | required | — |
| `FamilyName` | text | Family name | — | required | — |

### `Application.ConfirmCancelApplication`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `AreYouSure` | radios | Are you sure you want to cancel your application to assess this standard?! Warning If you select yes, we will not take into account any answers you entered as part of your application to assess If you | — | required | Yes, No |

### `ApplyForWithdrawal.CheckWithdrawalRequest`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Continue` | radios | Do you want to continue with this withdrawal request? | — | required; must be 'yes' or 'no' | Yes, No, return to your withdrawal requests |

### `ApplyForWithdrawal.TypeOfWithdrawal`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `TypeOfWithdrawal` | radios | What are you withdrawing from? | — | required; must be either 'StandardWithdrawal' or 'OrganisationWithdrawal' | — |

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
| `Day` | text | Day | — | required; must be a number; must be between 1 and 31; must form a valid date not in the future and not before 2017-01-01 | — |
| `Month` | text | Month | — | required; must be a number; must be between 1 and 12 | — |
| `Year` | text | Year | — | required; must be 4 characters; must be a number; must form a valid date not in the future and not before 2017-01-01 | — |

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
| `SearchString` | text | — | — | required; must be at least 2 characters | — |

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
| `StdCode` | radios | — | — | — | — |

### `StandardController.AddStandardChooseVersions`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SelectedVersions` | checkboxes | Select all that apply | — | required; must select at least one version | — |
| `IsConfirmed` | checkboxes | — | — | required; must confirm you have read the assessment plan | — |

### `StandardController.AddStandardSearch`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Search` | text | Which standard would you like to add? | — | required; must be at least 3 characters; must not be all whitespace | — |

### `StandardController.ApplyStandardSearch`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Search` | text | What standard are you applying for? | — | required; must be at least 3 characters | — |

### `UserDetails.EditPermissions`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `viewDashboard` | checkboxes | Permissions | — | — | View dashboard |

### `choose`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `StdCode` | radios | — | — | required | — |

