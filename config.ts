import BackgroundGeolocation, {
  Config,
} from 'react-native-background-geolocation';


export const ConfigObject: Config = {
  startOnBoot: true,
  locationAuthorizationRequest: 'Always',
  useSignificantChangesOnly: true,
  disableMotionActivityUpdates: true,
  desiredAccuracy: BackgroundGeolocation.DESIRED_ACCURACY_MEDIUM, // 👶 ⚙️
  enableHeadless: true,
  stopOnTerminate: false,
  distanceFilter: 1000,
  stationaryRadius: 500,
  preventSuspend: false,
  heartbeatInterval: 2500,
  disableLocationAuthorizationAlert: true,
  locationAuthorizationAlert: {
    titleWhenNotEnabled: 'titleWhenNotEnabled',
    titleWhenOff: 'titleWhenOff',
    instructions: 'instructions here',
    cancelButton: 'cancel',
    settingsButton: 'settings',
  },
  backgroundPermissionRationale: {
    title: 'title',
    message: 'message here',
    positiveAction: 'si si',
    negativeAction: 'cancel',
  },
  locationTimeout: 60,
  logLevel: BackgroundGeolocation.LOG_LEVEL_VERBOSE,
  logMaxDays: 3,
  maxRecordsToPersist: 100,
  showsBackgroundLocationIndicator: false,
  autoSync: true,
  autoSyncThreshold: 1,
  batchSync: true,
  maxBatchSize: 1,
};
