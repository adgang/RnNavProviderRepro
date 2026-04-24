# RnNavProviderRepro

Minimal React Native app to **demonstrate** a Metro / workspace edge case where
`NavigationProvider` imported from `@react-navigation/native` can be **`undefined` at runtime**
while the same symbol from `@react-navigation/core` is a function. Unpatched
`@react-navigation/native-stack` (e.g. **7.14.11**) imports `NavigationProvider` from `native`,
which can trigger a red box such as **invalid element type … expected a string … got: undefined**
inside `SceneView` when the bad bundle wins.

## Pinned versions

See `package.json`. Notably: `@react-navigation/native-stack` **7.14.11** (upstream line that
re-exports from `@react-navigation/native`), `@react-navigation/native` **7.2.2**,
`@react-navigation/core` **7.17.2**, `react-native-screens` **4.24.0**.

## What you should see

- **Healthy bundle:** lines for `@react-navigation/native` and **`native-repro-alias`** show
  **`function`**, core is **`function`**, and the stack **Home** screen works. **`native === core`**
  and **`native === alias`** can both be **`true`**: that means one coherent module graph (normal).
  **`native === alias` false** means Metro loaded two different instances for the two package names
  (a situation where some monorepo bugs show up more often).
- **Reproduced issue:** the primary native line shows **`undefined`** (alias may differ), core is
  still **`function`**, then the app may crash when native stack mounts.

`src/NavigationProviderProbe.ts` imports `NavigationProvider` from **core**, **`@react-navigation/native`**, and
**`@react-navigation/native-repro-alias`** (a second physical install via the `npm:` alias in `package.json`).
`src/pullDuplicateNative.ts` is imported from **`index.js`** so Metro always pulls that duplicate into the graph.

## Metro layout

By default this app uses a **stricter** resolver (`disableHierarchicalLookup`, package exports, optional
`contribs/node_modules` on the path) and watches **only this project directory** (not all of `contribs/`).

That combination plus the **duplicate `@react-navigation/native`** install is meant to raise the odds of
hitting the real failure mode. It is still **not guaranteed** on every machine.

To use **stock** Metro (often shows only the “healthy” banner):

```sh
yarn start:vanilla-metro
```

If you still see **`Unable to resolve module "index"`** (or similar):

1. Stop every Metro / Expo dev server, then start again **from** `contribs/RnNavProviderRepro`
   (`yarn start` or the command above).
2. Ensure nothing else is bound to **8081** (or pass `--port` to both Metro and `run-ios` /
   `run-android` so they match).
3. Try `yarn start --reset-cache`.

### iOS: pin Metro host/port (`jsLocation`)

`ios/RnNavProviderRepro/AppDelegate.swift` reads **`RCTMetroHostPort`** from `Info.plist` (DEBUG only)
and assigns **`RCTBundleURLProvider.sharedSettings().jsLocation`**, matching the usual fix when Metro
runs on a non-default port (e.g. **8088**).

- Default in this template: **`127.0.0.1:8088`** — start Metro with  
  `yarn start --port 8088` (or align the plist value with whatever port you use).
- For stock **8081**, remove the `RCTMetroHostPort` entry from `Info.plist` or set it to
  **`127.0.0.1:8081`**.

## Run

Prerequisites: [React Native environment](https://reactnative.dev/docs/set-up-your-environment).

```sh
cd contribs/RnNavProviderRepro
yarn install
yarn start
```

In another terminal (after `pod install` in `ios/` on first clone for iOS):

```sh
yarn ios
# or
yarn android
```

## Tests

```sh
yarn test
```

---

_Generated project shell and RN “Getting Started” tips: [reactnative.dev](https://reactnative.dev)._
