# Independent phone and laptop acceptance

The main run47588426338 completed phone acceptance at01:04:39UTC, then reached its configured45minute job limit before laptop acceptance could finish. No native assertion failure was reported before cancellation. The earlier exact PR passed the combined suite, so removing checks or retrying the same constrained job is not the correction.

The existing native acceptance body now runs unchanged in independent phone and laptop matrix jobs. Each retains its original viewport, touch/reduced-motion behaviour and45minute ceiling. The required `preview` check runs even after a matrix failure or cancellation, and fails unless both device jobs succeeded. Screenshots have distinct device artifact names and one-day retention.

Only after that required check passes may the main-only package job stage the public files and archive the verified metadata. The existing publisher still checks the current source, original domain, artifact identity and exact live entry/metadata. Its deployment permissions and commands are unchanged. No public page, control or application code is modified.

Before/after parsed-workflow comparison confirms every original native assertion remains. Archive/privacy tests and extracted inline JavaScript syntax pass locally. Both device jobs must pass for the exact updated candidate before merge; this document does not claim their result in advance.
