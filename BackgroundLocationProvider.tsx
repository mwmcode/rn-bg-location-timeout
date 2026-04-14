import { useEffect, useState } from 'react';
import BackgroundGeolocation, {
  Location,
  ProviderChangeEvent,
} from 'react-native-background-geolocation';
import { ConfigObject } from './config';
import { Text, View } from 'react-native';

export function BackgroundLocationProvider() {
  const [status, setStatus] = useState<number | undefined>();
  const [isReadying, setIsReadying] = useState<undefined | boolean>(true);
  const [location, setLocation] = useState<Location | undefined>();

  useEffect(() => {
    console.log('running useEffect...');

    const onLocationChange = async (loc: Location) => {
      const coords = loc?.coords;
      if (!coords) {
        console.error('[onLocation]: NO COORDS ', loc);
        return;
      }
      console.log('[onLocation]: ', coords?.latitude, coords?.longitude);

      const providerState = await BackgroundGeolocation.getProviderState();
      setLocation(loc);
      setStatus(providerState.status);
    };

    const onProviderChange = (event: ProviderChangeEvent) => {
      if (!('status' in event)) {
        console.error('[onProviderChange]: NO STATUS ', event);
        return;
      }
      console.log('[onProviderChange]: ', event);

      setStatus(event.status);
    };

    const onLocation = BackgroundGeolocation.onLocation(onLocationChange);
    const onProvider = BackgroundGeolocation.onProviderChange(onProviderChange);

    const initialize = async () => {
      try {
        console.log('initializing.....');

        const state = await BackgroundGeolocation.ready(ConfigObject);
        console.log('ready ✅');
        if (!state.enabled) await BackgroundGeolocation.start();
        console.log('started ✅');
        // -------
        // Timeout [Error: 408]
        // -------
        const start = performance.now();
        console.log('calling getCurrentPosition...');
        const newLocation = await BackgroundGeolocation.getCurrentPosition({
          samples: 2,
          persist: false
        });
        const duration = performance.now() - start;
        console.log(`getCurrentPosition call took ${duration.toFixed(2)}ms`);
        setLocation(newLocation);
        // --------
      } catch (error) {
        console.error('[BackgroundGeolocation] init error:', error);
      } finally {
        setIsReadying(false);
      }
    };

    initialize();

    return () => {
      onLocation.remove();
      onProvider.remove();
    };
  }, []);

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>
        {JSON.stringify(
          {
            status,
            isReadying,
            location,
          },
          null,
          2,
        )}
      </Text>
    </View>
  );
}
