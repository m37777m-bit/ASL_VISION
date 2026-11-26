## ASL Fingerspelling Tutor

> A computer vision learning app that shows a letter, watches the learner attempt it, and gives specific feedback about what to adjust.

## Project vision

Build an interactive sign language learning app in three stages: a local computer vision engine, a machine learning recognition and coaching system, and a browser application anyone can access.

The initial scope assumes American Sign Language (ASL) and focuses on the fingerspelling alphabet. Full ASL vocabulary, grammar, and conversation are future expansions. The language choice should be confirmed before collecting training data or creating lessons.

**The defining feature is actionable feedback:** help a learner understand what to change, beyond displaying a predicted letter.

## Current status and expectations

- **Status:** Planning; no application code or trained model has been built as part of this README.
- **Timeline:** Start during winter break and continue over multiple months as time allows. There is no fixed completion deadline.
- **Approach:** Complete small, demonstrable milestones and understand each component before expanding.
- **First milestone:** Open the webcam and reliably draw the detected hand landmarks.
- **First complete learning experience:** Teach one letter, assess an attempt, give a useful correction, and confirm when the learner improves it.
- **Technology choices:** The stack below is the intended direction. Exact versions and model choices will be selected during implementation.

## Learning experience

1. Choose a letter or begin a guided lesson.
2. Watch a clear visual demonstration and read brief instructions.
3. Attempt the letter in front of the camera.
4. Receive one specific, supported correction at a time.
5. Hold an accepted attempt briefly to complete the exercise.
6. Repeat or move to the next letter.

Example feedback might be “Extend your index finger” or “Move your hand fully into view.” Letter-specific instructions must be checked against reliable ASL instruction before being used.

| Result | Meaning | App behavior |
| --- | --- | --- |
| Accepted | The visible attempt meets the exercise criteria. | Confirm after a short stable hold. |
| Needs adjustment | A reliable observation identifies a specific mismatch. | Give an actionable correction. |
| Cannot assess | Tracking, visibility, or recognition is uncertain. | Ask the learner to reposition or try again. |

## Stage 1 — Local computer vision engine

**Goal:** Understand hand tracking and build the first useful local exercise.

**Planned tools:** Python, OpenCV, MediaPipe, and NumPy.

- [ ] Set up the project, Python environment, and dependency list.
- [ ] Open the webcam and display a live video feed.
- [ ] Detect a hand and draw its landmarks and connections.
- [ ] Handle no hand detected and camera access failures.
- [ ] Understand landmark coordinates, handedness, and mirrored previews.
- [ ] Calculate finger bends, relative distances, and orientation features.
- [ ] Normalize position and scale while preserving orientation information needed to distinguish letters.
- [ ] Select one initial letter using a reliable ASL reference.
- [ ] Show a reference visual and compare observable features with the requested letter.
- [ ] Give at least one useful correction for a visible mistake.
- [ ] Require a stable accepted attempt before completing the exercise.
- [ ] Expand to a small set of letters after the first exercise works.

**Done when:** A learner can complete a local exercise from demonstration through correction and confirmation. Missing or unclear tracking produces “Cannot assess.”

## Stage 2 — ML classifier and data pipeline

**Goal:** Expand recognition toward all 26 letters and improve reliable coaching.

## Data and recognition

- [ ] Define labels, metadata, recording procedures, and dataset storage.
- [ ] Obtain permission for contributed recordings and check external dataset licenses.
- [ ] Collect examples from multiple people, sessions, distances, and lighting conditions.
- [ ] Include realistic beginner mistakes and non-target hand poses for evaluation.
- [ ] Save landmark features and the labels needed to reproduce experiments.
- [ ] Keep training, validation, and test groups separate by signer; keep recordings and adjacent frames together to avoid leakage.
- [ ] Train a simple baseline before choosing a more complex model.
- [ ] Evaluate individual letters and inspect which letters are confused.
- [ ] Add rejection for uncertain or unsupported attempts and smooth predictions over time.
- [ ] Expand toward the 24 static letters.
- [ ] Add recorded landmark sequences and motion recognition for J and Z.
- [ ] Save preprocessing settings, model versions, and evaluation results together.

## Coaching

Recognition asks “Which letter does this resemble?” Coaching asks “The learner is trying to sign this letter; what should they adjust?” These are separate responsibilities.

- [ ] Define acceptable feature ranges for each supported letter.
- [ ] Have teaching references and correction rules reviewed by a qualified ASL instructor or fluent signer where possible.
- [ ] Use observable finger bends, thumb placement, relative positions, orientation, and motion where tracking supports them.
- [ ] Avoid treating model confidence as a measure of signing correctness.
- [ ] Give one clear correction at a time and account for acceptable variation.
- [ ] Evaluate whether corrections identify the actual mistake and help the learner improve.
- [ ] Use “Cannot assess” for occlusion or ambiguous observations.

**Done when:** Supported letters work on held-out signers, limitations are documented, and the coaching gives useful corrections on evaluated mistakes. Full stage completion includes motion handling for J and Z; static recognition is an earlier milestone.

## Stage 3 — Browser application

**Goal:** Make the learning experience available through a web link.

**Planned tools:** React, browser camera APIs, MediaPipe for web, and TensorFlow.js if compatible with the selected model. WebAssembly may be used through the inference runtime; custom WebAssembly development is not a prerequisite.

- [ ] Build a lesson interface with demonstration, camera preview, and feedback.
- [ ] Add clear camera permission and camera-error handling.
- [ ] Run browser hand tracking.
- [ ] Port preprocessing and verify that browser features match Python features.
- [ ] Export or adapt the model and compare browser predictions with local predictions.
- [ ] Preserve correction logic, uncertainty handling, and stable-hold behavior.
- [ ] Measure responsiveness and test supported browsers and devices.
- [ ] Process camera frames on-device by default; make any recording or upload explicit and optional.
- [ ] Add practice sessions and a way to track completed lessons.
- [ ] Deploy a working demo and document supported letters and known limitations.

**Done when:** A new user can open the app, enable their camera, follow a lesson, receive useful feedback, and complete an exercise without installing Python.

## How the pieces fit

| Component | Responsibility |
| --- | --- |
| Camera capture | Supply frames. |
| Hand tracking | Estimate landmarks and handedness. |
| Feature processing | Calculate normalized measurements while retaining relevant orientation and motion. |
| Classifier | Predict a supported letter or reject an uncertain attempt. |
| Coaching logic | Compare the attempt with the requested letter and choose a supported correction. |
| Lesson interface | Show examples, instructions, feedback, and completion. |

Keep feature processing and coaching separate from the camera and interface so they are easier to evaluate and later move into the browser.

## Evidence of success

Set numerical acceptance targets after measuring the first baseline. Do not promise an accuracy percentage before evaluation.

Record recognition performance per letter on held-out signers, false acceptance of incorrect attempts, rejection of valid attempts, tracking failures, response latency, and correction usefulness. A successful demo should show both a correct attempt and a mistake that the app helps a learner fix.

Single-camera tracking has limits when fingers overlap or depth is ambiguous. Document which features can be assessed reliably and avoid unsupported corrections.

## Future ideas — optional

- Personalized practice for commonly missed letters.
- Quizzes and spaced review.
- Fingerspelling short words after individual letters work.
- Additional ASL vocabulary with appropriate teaching references and tracking requirements.

These ideas do not block the three core stages. Automatic translation of unrestricted signing and full conversational ASL instruction are outside the initial scope.

## Working across busy weeks

At the end of each session, check off completed items and leave a restart note. Keep the next action small enough for one session. A completed milestone should have a working demonstration or a recorded result.

## Restart note

- **Last worked on:** Not started.
- **Currently working:** Planning and README 


## Session log

| Date | What changed | Evidence or result | Next small action |
| --- | --- | --- | --- |
| 2026-11-25 | Documented the vision, expectations, and three-stage roadmap. | Planning README created. | Set up Python and webcam capture. |

## Reference starting points

- [MediaPipe Hand Landmarker](https://ai.google.dev/edge/mediapipe/solutions/vision/hand_landmarker)
- [MediaPipe Python guide](https://ai.google.dev/edge/mediapipe/solutions/vision/hand_landmarker/python)
- [MediaPipe web guide](https://ai.google.dev/edge/mediapipe/solutions/vision/hand_landmarker/web_js)
- [ASL University fingerspelling reference](https://www.lifeprint.com/asl101/fingerspelling/abc.htm)

Lesson visuals must be original, used with permission, or appropriately licensed. Add exact setup commands and run instructions once implementation exists.