# Brooke's homework hub

A homework site for Brooke, a 6th grader. It keeps the South America practice, Math practice, Advanced RLA weekly quizzes, and the My Grades page.

Answers and written work stay in that browser. Finished scores, and whether a practice is completed, sync between devices through Firebase. New math and social studies assignments get added to `index.html`. A new RLA week is one object at the top of `rla-weeks.js`. The page lists that file from newest to oldest and builds a lesson page and a quiz for each object.

Social Studies also includes the South America Review Game. It is a separate question set from the South America Practice Test, with its own id, `sa-review-game`.

RLA is 6th grade Advanced RLA with Mr. Frazier. Each week is a lesson page in the hub, with the class slides linked at the bottom of that page. Notes are taken by hand in a journal. The page does not collect them. The quiz for that week uses the same check, hint, wait, and score rules as the other practices. The week of Nov 30 is the research assignment, quiz id `rla-2026-11-30-quiz`.

Pushes to `main` publish this folder with GitHub Pages.

## Christmas Break Plan

The Break Plan screen (#break-plan) lists the break weekdays in date order: Dec 21, 22, 23, 24, 28, 29, 30, and 31. Weekends, Christmas Day, and New Year’s Day are off. Dec 21–23 keep two practices each. Dec 24 and Dec 28–31 each have a math practice, then Social Studies, then RLA. Its cards show live scores and a Passed badge from the same synced records, and a counter of how many of the 21 required practices are passed.

Integers & Rational Numbers, Ancient Rome, Europe Geography, and the Unit 3 review stay on their subject pages, with back links to those pages. Fractions, Decimals & Percents stays on the Math page. None of those are scheduled on the Break Plan.

The break quizzes and the plan live in break-quizzes.js and break-weekdays.js. Each quiz object has an id, a subject (math, social, or rla), and questions in the same format as the RLA weeks. The page adds a card to that subject's list and builds the quiz with the same check, hint, 2-minute wait, and 70% rules.

## Scores and completed practices

A practice moves into the Completed section when every question is finished and the score is at least 70%. That cutoff is `PASS_PERCENT` in `index.html`. Each question has two scored tries. A correct answer on the first or the second try counts the same. The choices are shuffled, and they lock after Check.

A wrong first try shows a hint that explains the method and does not give the final answer. She then waits 2 minutes, with the end time saved in this browser and in Firebase, before the second try unlocks. A second miss is saved as wrong and the solution appears. After the practice is finished, Retry missed questions is practice only and does not change the saved score.

There is no Mark as completed button.

The page never stores a password or a private token. Each practice is one record at `/hub/v1/items/<itemId>` with `completed`, `completedAt`, `attempts`, `lastScore`, `bestScore`, and `questions`. A question result is `first`, `second`, `wrong`, or `wait` while the 2 minute lockout is running (`lockoutUntil`). A score is the number correct, the total, a percent, and a timestamp. Her name and her written answers are not sent.

The database URL is already filled in at `firebaseDatabaseUrl` in `index.html`. Paste `database.rules.json` into the Realtime Database rules tab in the Firebase console and publish it. Until those rules are published, the database stays in test mode. Anything outside `/hub/v1/items/$itemId` is denied, and each record has to match the fields above.

Anyone who can view the website can see that URL and could change a score. They cannot see her name or her written answers. Those stay on each device. If the network fails, the page keeps working from this browser and tries again on its own.
