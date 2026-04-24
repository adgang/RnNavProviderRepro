/**
 * Minimal repro: native-stack + probe for `NavigationProvider` import path.
 *
 * @format
 */
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { ReactElement } from 'react';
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

  return (
    <SafeAreaProvider>
      <View style={styles.banner} testID="probe-banner">
        <Text style={styles.probeLine} testID="probe-native">
          typeof NavigationProvider (from @react-navigation/native):{' '}
          {probe.typeofFromNative}
        </Text>
        <Text style={styles.probeLine} testID="probe-native-alias">
          typeof NavigationProvider (from native-repro-alias):{' '}
          {probe.typeofFromNativeAlias}
        </Text>
        <Text style={styles.probeLine} testID="probe-core">
          typeof NavigationProvider (from @react-navigation/core):{' '}
          {probe.typeofFromCore}
        </Text>
        <Text style={styles.probeLine} testID="probe-same-ref">
          native === core (same object): {String(probe.sameReference)} — usually
          true when healthy.
        </Text>
        <Text style={styles.probeLine} testID="probe-same-ref-alias">
          native === alias install (same object):{' '}
          {String(probe.sameReferenceNativeVsAlias)} — true means Metro deduped
          both specifiers to one module; false means two instances (riskier for
          duplicate-react-style bugs).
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
