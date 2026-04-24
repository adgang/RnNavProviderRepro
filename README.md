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

- **Healthy bundle:** top banner shows `typeof … (from @react-navigation/native): function`,
  `same reference: true` (or false depending on deduping), and the stack **Home** screen works.
- **Reproduced issue:** first line shows **`undefined`**, core is still **`function`**, then the app
  may crash when native stack mounts.

`src/NavigationProviderProbe.ts` performs the two imports and returns `typeof` plus reference equality.

## Metro layout

`metro.config.js` watches the **parent** `contribs/` folder, disables hierarchical lookup, and sets
`nodeModulesPaths` / `extraNodeModules` similar to a small monorepo. That increases the chance the
resolver hits the failure mode; if your machine shows `function` everywhere, try nesting the app
deeper in a workspace or aligning versions with the project where you first saw the bug.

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
