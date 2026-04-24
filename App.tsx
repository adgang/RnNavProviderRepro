/**
 * Minimal repro: native-stack + probe for `NavigationProvider` import path.
 *
 * @format
 */
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { ReactElement } from 'react';
import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { readNavigationProviderProbe } from './src/NavigationProviderProbe';

const Stack = createNativeStackNavigator();

function HomeScreen(): ReactElement {
  return (
    <View style={styles.center} testID="home-screen">
      <Text style={styles.title}>Home</Text>
      <Text style={styles.sub}>
        If `from native` is undefined and the app then red-screens in SceneView,
        you reproduced the Metro / barrel issue.
      </Text>
    </View>
  );
}

export default function App(): ReactElement {
  const probe = readNavigationProviderProbe();

  useEffect(() => {
    // #region agent log
    fetch('http://127.0.0.1:7795/ingest/c023c20b-69ac-469b-a84c-0464e4ea5525', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Debug-Session-Id': '1b2ef7',
      },
      body: JSON.stringify({
        sessionId: '1b2ef7',
        location: 'App.tsx:useEffect',
        message: 'NavigationProvider probe after mount',
        data: {
          typeofFromNative: probe.typeofFromNative,
          typeofFromCore: probe.typeofFromCore,
          sameReference: probe.sameReference,
        },
        timestamp: Date.now(),
        runId: 'repro',
        hypothesisId: 'H1-native-barrel-vs-core',
      }),
    }).catch(() => {});
    // #endregion
  }, [probe.sameReference, probe.typeofFromCore, probe.typeofFromNative]);

  return (
    <SafeAreaProvider>
      <View style={styles.banner} testID="probe-banner">
        <Text style={styles.probeLine} testID="probe-native">
          typeof NavigationProvider (from @react-navigation/native):{' '}
          {probe.typeofFromNative}
        </Text>
        <Text style={styles.probeLine} testID="probe-core">
          typeof NavigationProvider (from @react-navigation/core):{' '}
          {probe.typeofFromCore}
        </Text>
        <Text style={styles.probeLine} testID="probe-same-ref">
          same reference: {String(probe.sameReference)}
        </Text>
      </View>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: true }}>
          <Stack.Screen name="Home" component={HomeScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  banner: {
    paddingTop: 48,
    paddingHorizontal: 12,
    paddingBottom: 8,
    backgroundColor: '#111',
  },
  probeLine: { color: '#fff', fontSize: 12, marginBottom: 4 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 20, fontWeight: '600' },
  sub: {
    marginTop: 12,
    paddingHorizontal: 16,
    textAlign: 'center',
    fontSize: 13,
  },
});
