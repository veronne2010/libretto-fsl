import { registerWebModule, NativeModule } from 'expo';

// LibrettoWidgetModule is not available on the web platform.
class LibrettoWidgetModule extends NativeModule<{}> {}

export default registerWebModule(LibrettoWidgetModule, 'LibrettoWidgetModule');
