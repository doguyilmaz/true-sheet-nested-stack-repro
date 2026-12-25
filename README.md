# TrueSheet: hidden sheet comes back over another screen

Repro for https://github.com/lodev09/react-native-true-sheet/issues/1139 (Android, 4.2.3).

```sh
bun install
bun run android
```

1. Press "1. Open the sheet".
2. Press "2. Go to Other" in the sheet. The sheet is hidden.
3. Press "3. Back to Menu, on Details".

Expected: Details without a sheet. Actual: the sheet of Form is shown over Details.

Everything is in `App.tsx`.
