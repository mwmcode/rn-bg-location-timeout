import { useCallback, useEffect, useState } from 'react';
import { Button, StyleSheet, View } from 'react-native';
import BackgroundGeolocation, {
  AuthorizationStatus,
} from 'react-native-background-geolocation';
import { BackgroundLocationProvider } from './BackgroundLocationProvider';
import { ConfigObject } from './config';

export default function App() {
  const [hasRequestedIt, setHasRequestedIt] = useState(false);

  useEffect(() => {
    const onProvider = BackgroundGeolocation.onProviderChange(event => {
      console.log('[onProvider] - ', event);
    });

    return () => {
      onProvider.remove();
    };
  }, []);

  const requestLocationPermission = useCallback(async () => {
    await BackgroundGeolocation.setConfig(ConfigObject);
    let permission: AuthorizationStatus =
      BackgroundGeolocation.AUTHORIZATION_STATUS_NOT_DETERMINED;

    try {
      permission = await BackgroundGeolocation.requestPermission();
      console.log('granted ', { permission });
    } catch (err) {
      console.log({ err });
    } finally {
      setHasRequestedIt(true);
    }
  }, []);

  return (
    <View style={styles.container}>
      {!hasRequestedIt ? (
        <Button
          title="request permission"
          onPress={async () => await requestLocationPermission()}
        />
      ) : (
        <BackgroundLocationProvider />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
