import UIKit
import React
import React_RCTAppDelegate
import ReactAppDependencyProvider

/// Info.plist key: `RCTMetroHostPort` (e.g. `127.0.0.1:8088`). When set, pins the JS packager so the
/// simulator/device does not rely on discovery on the default port — same idea as setting
/// `RCTBundleURLProvider.sharedSettings().jsLocation` in other apps (e.g. monorepo Metro on 8088).
private let kRCTMetroHostPortInfoPlistKey = "RCTMetroHostPort"

@main
class AppDelegate: UIResponder, UIApplicationDelegate {
  var window: UIWindow?

  var reactNativeDelegate: ReactNativeDelegate?
  var reactNativeFactory: RCTReactNativeFactory?

  func application(
    _ application: UIApplication,
    didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]? = nil
  ) -> Bool {
#if DEBUG
    if let hostPort = Bundle.main.object(forInfoDictionaryKey: kRCTMetroHostPortInfoPlistKey) as? String {
      let trimmed = hostPort.trimmingCharacters(in: .whitespacesAndNewlines)
      if !trimmed.isEmpty {
        RCTBundleURLProvider.sharedSettings().jsLocation = trimmed
      }
    }
#endif

    let delegate = ReactNativeDelegate()
    let factory = RCTReactNativeFactory(delegate: delegate)
    delegate.dependencyProvider = RCTAppDependencyProvider()

    reactNativeDelegate = delegate
    reactNativeFactory = factory

    window = UIWindow(frame: UIScreen.main.bounds)

    factory.startReactNative(
      withModuleName: "RnNavProviderRepro",
      in: window,
      launchOptions: launchOptions
    )

    return true
  }
}

class ReactNativeDelegate: RCTDefaultReactNativeFactoryDelegate {
  override func sourceURL(for bridge: RCTBridge) -> URL? {
    self.bundleURL()
  }

  override func bundleURL() -> URL? {
#if DEBUG
    RCTBundleURLProvider.sharedSettings().jsBundleURL(forBundleRoot: "index")
#else
    Bundle.main.url(forResource: "main", withExtension: "jsbundle")
#endif
  }
}
