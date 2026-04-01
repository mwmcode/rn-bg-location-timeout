import BackgroundGeolocation, {
  Config,
} from 'react-native-background-geolocation';

// https://transistorsoft.github.io/react-native-background-geolocation/latest/interfaces/Config.html
export const ConfigObject: Config = {
  // https://transistorsoft.github.io/react-native-background-geolocation/latest/interfaces/AppConfig.html
  app: {
    preventSuspend: false,
    stopOnTerminate: false,
    startOnBoot: true,
    enableHeadless: true,
    backgroundPermissionRationale: {
      title: 'Background rationale',
      message: 'my-app needs background location location',
      positiveAction: 'grant it',
      negativeAction: 'cancel',
    },
  },
  // https://transistorsoft.github.io/react-native-background-geolocation/latest/interfaces/GeoConfig.html
  geolocation: {
    locationAuthorizationRequest: 'Always',
    useSignificantChangesOnly: true,
    desiredAccuracy: BackgroundGeolocation.DesiredAccuracy.Medium,
    showsBackgroundLocationIndicator: false,
    distanceFilter: 1000,
    stationaryRadius: 500,
    disableLocationAuthorizationAlert: true,
    locationAuthorizationAlert: {
      titleWhenNotEnabled: 'background-location not enabled',
      titleWhenOff: 'background-location off',
      instructions: 'grant location permission to my-app',
      cancelButton: 'cancel',
      settingsButton: 'settingsButton',
    },
  },
  // https://transistorsoft.github.io/react-native-background-geolocation/latest/interfaces/ActivityConfig.html
  activity: {
    disableMotionActivityUpdates: true, // not needed
  },
  // https://transistorsoft.github.io/react-native-background-geolocation/latest/interfaces/PersistenceConfig.html
  persistence: {
    maxRecordsToPersist: 25,
    locationTemplate:
      '{ "Latitude":<%= latitude %>, "Longitude":<%= longitude %> }',
  },
  // https://transistorsoft.github.io/react-native-background-geolocation/latest/interfaces/HttpConfig.html
  http: {
    url: 'https://example.com',
    autoSync: true,
    batchSync: false,
    maxBatchSize: 1,
    autoSyncThreshold: 1,
    rootProperty: 'Filters',
  },
  logger: {
    logMaxDays: 1,
    logLevel: BackgroundGeolocation.LogLevel.Debug,
  },
};
