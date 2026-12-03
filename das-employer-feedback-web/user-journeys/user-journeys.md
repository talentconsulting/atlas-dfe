# User journeys: SkillsFundingAgency/das-employer-feedback-web

Generated from `main/src`: 12 pages, 19 transitions, 4 journeys. 🔒 means sign-in is required. Dotted arrows return to a hub.

## Give Feedback on a Training Provider

Search for a training provider, confirm the provider, complete the feedback survey, review answers, and submit.

```mermaid
flowchart LR
  p0["ProviderSearch 🔒"] --> p1["ProviderConfirm 🔒"]
  p1["ProviderConfirm 🔒"] -->|"after the provider is confirmed"| p2["StartFeedback 🔒"]
  p2["StartFeedback 🔒"] --> p3["QuestionOne 🔒"]
  p3["QuestionOne 🔒"] -->|"after completing question one and not returning to review answers"| p4["QuestionTwo 🔒"]
  p4["QuestionTwo 🔒"] -->|"after successful form validation and not returning to review answers"| p5["QuestionThree 🔒"]
  p5["QuestionThree 🔒"] -->|"after completing question three"| p6["ReviewAnswers 🔒"]
  p6["ReviewAnswers 🔒"] -->|"after successful feedback submission"| p7["FeedbackConfirmation 🔒"]
```

## Resubmit Feedback After Already Submitted

Attempt to submit feedback for a provider for which feedback was already submitted, and receive a notification.

```mermaid
flowchart LR
  p0["ProviderSearch 🔒"] --> p1["ProviderConfirm 🔒"]
  p1["ProviderConfirm 🔒"] -->|"after the provider is confirmed"| p2["StartFeedback 🔒"]
  p2["StartFeedback 🔒"] --> p3["QuestionOne 🔒"]
  p3["QuestionOne 🔒"] -->|"after completing question one and not returning to review answers"| p4["QuestionTwo 🔒"]
  p4["QuestionTwo 🔒"] -->|"after successful form validation and not returning to review answers"| p5["QuestionThree 🔒"]
  p5["QuestionThree 🔒"] -->|"after completing question three"| p6["ReviewAnswers 🔒"]
  p6["ReviewAnswers 🔒"] -->|"if feedback has already been submitted"| p7["FeedbackAlreadySubmitted 🔒"]
```

## Give Provider Feedback

Choose a provider and complete the feedback survey until submission.

```mermaid
flowchart LR
  p0["ProviderSearch 🔒"] --> p1["ProviderConfirm 🔒"]
  p1["ProviderConfirm 🔒"] -->|"after the provider is confirmed"| p2["StartFeedback 🔒"]
  p2["StartFeedback 🔒"] --> p3["QuestionOne 🔒"]
  p3["QuestionOne 🔒"] -->|"after completing question one and not returning to review answers"| p4["QuestionTwo 🔒"]
  p4["QuestionTwo 🔒"] -->|"after successful form validation and not returning to review answers"| p5["QuestionThree 🔒"]
  p5["QuestionThree 🔒"] -->|"after completing question three"| p6["ReviewAnswers 🔒"]
  p6["ReviewAnswers 🔒"] -->|"after successful feedback submission"| p7["FeedbackConfirmation 🔒"]
```

## Review and Edit Feedback Before Submission

Review and optionally edit any survey answer before submitting feedback.

Complete the sections in any order, returning to the hub.

```mermaid
flowchart LR
  p0["QuestionOne 🔒"] -->|"after completing question one and not returning to review answers"| p1["QuestionTwo 🔒"]
  p1["QuestionTwo 🔒"] -->|"after successful form validation and not returning to review answers"| p2["QuestionThree 🔒"]
  p2["QuestionThree 🔒"] -->|"after completing question three"| p3["ReviewAnswers 🔒"]
  p3["ReviewAnswers 🔒"] --> p0["QuestionOne 🔒"]
  p0["QuestionOne 🔒"] -.->|"when returning to review answers"| p3["ReviewAnswers 🔒"]
  p3["ReviewAnswers 🔒"] --> p1["QuestionTwo 🔒"]
  p1["QuestionTwo 🔒"] -.->|"if the user chooses to return to review answers"| p3["ReviewAnswers 🔒"]
  p3["ReviewAnswers 🔒"] --> p2["QuestionThree 🔒"]
  p2["QuestionThree 🔒"] -.->|"after completing question three"| p3["ReviewAnswers 🔒"]
  p3["ReviewAnswers 🔒"] -->|"after successful feedback submission"| p4["FeedbackConfirmation 🔒"]
```

## Pages

| Page | Route | Sign-in | Purpose |
| --- | --- | --- | --- |
| `Home.Index` | — | No | Shows the application's home page, or redirects to an accounts page when not running locally or in development. |
| `ProviderController.ClearFilters` | `providers/clearfilters` | Yes | Clears any applied filters from the provider search. |
| `ProviderController.ProviderConfirm` | `providers/{providerId}` | Yes | Allows the user to confirm that a displayed training provider is the correct one to leave feedback for. |
| `ProviderController.ProviderSearch` | `providers` | Yes | Lets the user search for and filter training providers by name and feedback status. |
| `ProviderController.SortProviders` | `providers/sort` | Yes | Sorts the list of training providers based on selected sort criteria. |
| `QuestionsController.QuestionOne` | `question-one` | Yes | Allows the user to answer the first question of the provider feedback survey. |
| `QuestionsController.QuestionThree` | `question-three` | Yes | Allows the user to give an overall rating for a training provider's training and service. |
| `QuestionsController.QuestionTwo` | `question-two` | Yes | Allows the user to provide feedback on weaknesses for the provider. |
| `QuestionsController.StartFeedback` | `landing` | Yes | Shows the start page for giving feedback about a provider. |
| `ReviewAnswersController.FeedbackAlreadySubmitted` | `feedback-submitted` | Yes | Informs the user that feedback has already been submitted. |
| `ReviewAnswersController.FeedbackConfirmation` | `feedback-confirmation` | Yes | Confirms to the user that their feedback was submitted successfully. |
| `ReviewAnswersController.ReviewAnswers` | `review-answers` | Yes | Lets the user review their feedback answers before final submission. |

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

