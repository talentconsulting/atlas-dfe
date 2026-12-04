# User journeys: SkillsFundingAgency/das-employer-feedback-web

Generated from `main/src`: 12 pages, 19 transitions, 4 journeys. 🔒 means sign-in is required. Dotted arrows return to a hub.

## Give Feedback on a Training Provider

A user searches for a training provider, starts the feedback process, answers all required questions, reviews their answers, and submits feedback.

```mermaid
flowchart LR
  p0["ProviderSearch 🔒"] --> p1["ProviderConfirm 🔒"]
  p1["ProviderConfirm 🔒"] -->|"when provider confirmation is valid and user selects 'Yes'"| p2["StartFeedback 🔒"]
  p2["StartFeedback 🔒"] --> p3["QuestionOne 🔒"]
  p3["QuestionOne 🔒"] -->|"after answering question one"| p4["QuestionTwo 🔒"]
  p4["QuestionTwo 🔒"] -->|"after saving the question two form"| p5["QuestionThree 🔒"]
  p5["QuestionThree 🔒"] -->|"after answering question three"| p6["ReviewAnswers 🔒"]
  p6["ReviewAnswers 🔒"] -->|"after successfully submitting feedback"| p7["FeedbackConfirmation 🔒"]
```

## Review and Edit Feedback Before Submission

A user reviews and edits their answers before submitting feedback.

Complete the sections in any order, returning to the hub.

```mermaid
flowchart LR
  p0["ReviewAnswers 🔒"] --> p1["QuestionOne 🔒"]
  p1["QuestionOne 🔒"] -.->|"if returning to review answers"| p0["ReviewAnswers 🔒"]
  p0["ReviewAnswers 🔒"] --> p2["QuestionTwo 🔒"]
  p2["QuestionTwo 🔒"] -.->|"if the user chooses to return to review answers"| p0["ReviewAnswers 🔒"]
  p0["ReviewAnswers 🔒"] --> p3["QuestionThree 🔒"]
  p3["QuestionThree 🔒"] -.->|"after answering question three"| p0["ReviewAnswers 🔒"]
  p0["ReviewAnswers 🔒"] -->|"after successfully submitting feedback"| p4["FeedbackConfirmation 🔒"]
```

## Clear Provider Search Filters

A user clears filters from the provider search to view an updated list.

```mermaid
flowchart LR
  p0["ProviderSearch 🔒"] --> p1["ClearFilters 🔒"]
  p1["ClearFilters 🔒"] -->|"after clearing search filters"| p0["ProviderSearch 🔒"]
```

## Give Feedback to a Provider

A user searches for a provider, confirms the provider, answers questions, reviews answers, and submits feedback.

```mermaid
flowchart LR
  p0["ProviderSearch 🔒"] --> p1["ProviderConfirm 🔒"]
  p1["ProviderConfirm 🔒"] -->|"when provider confirmation is valid and user selects 'Yes'"| p2["StartFeedback 🔒"]
  p2["StartFeedback 🔒"] --> p3["QuestionOne 🔒"]
  p3["QuestionOne 🔒"] -->|"after answering question one"| p4["QuestionTwo 🔒"]
  p4["QuestionTwo 🔒"] -->|"after saving the question two form"| p5["QuestionThree 🔒"]
  p5["QuestionThree 🔒"] -->|"after answering question three"| p6["ReviewAnswers 🔒"]
  p6["ReviewAnswers 🔒"] -->|"after successfully submitting feedback"| p7["FeedbackConfirmation 🔒"]
```

## Pages

| Page | Route | Sign-in | Purpose |
| --- | --- | --- | --- |
| `Home.Index` | — | No | Displays the home page or redirects depending on environment. |
| `ProviderController.ClearFilters` | `providers/clearfilters` | Yes | Allows the user to clear provider search filters. |
| `ProviderController.ProviderConfirm` | `providers/{providerId}` | Yes | Lets the user confirm if the selected training provider is correct before giving feedback. |
| `ProviderController.ProviderSearch` | `providers` | Yes | Lets the user search for providers and filter by training provider and feedback status. |
| `ProviderController.SortProviders` | `providers/sort` | Yes | Enables sorting of provider search results. |
| `QuestionsController.QuestionOne` | `question-one` | Yes | Allows the user to answer the first feedback question about provider strengths. |
| `QuestionsController.QuestionThree` | `question-three` | Yes | Lets the user rate the provider's training and service overall. |
| `QuestionsController.QuestionTwo` | `question-two` | Yes | Lets the user provide feedback about weaknesses. |
| `QuestionsController.StartFeedback` | `landing` | Yes | Starts the feedback process for a selected provider. |
| `ReviewAnswersController.FeedbackAlreadySubmitted` | `feedback-submitted` | Yes | Informs the user that feedback has already been submitted. |
| `ReviewAnswersController.FeedbackConfirmation` | `feedback-confirmation` | Yes | Confirms that the user's feedback has been submitted. |
| `ReviewAnswersController.ReviewAnswers` | `review-answers` | Yes | Allows the user to review their provided answers before submission. |

## Form fields

Field definitions only: no values a user enters are recorded.

### `ProviderController.ProviderConfirm`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Confirmed` | radios | Is this the training provider you want to give feedback on? | — | required | Yes, No, select a different training provider |

### `ProviderController.ProviderSearch`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `SelectedProviderName` | select | Training provider | — | — | — |
| `SelectedFeedbackStatus` | select | Feedback status | — | — | — |

### `QuestionsController.QuestionThree`

| Field | Type | Label | Required | Rules | Options |
| --- | --- | --- | --- | --- | --- |
| `Rating` | radios | How would you rate?: $"{ }'s") training and service overall? | — | required | — |

