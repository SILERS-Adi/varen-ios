import UIKit
import WebKit
import Capacitor

class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options connectionOptions: UIScene.ConnectionOptions) {
        guard let windowScene = scene as? UIWindowScene else { return }

        window = UIWindow(windowScene: windowScene)
        window?.rootViewController = CAPBridgeViewController()
        window?.makeKeyAndVisible()

        SceneDelegateProxy.shared.scene(scene, willConnectTo: session, options: connectionOptions)

        // Aplikacja uruchomiona z Universal Linka (np. kod QR „Połącz z aplikacją”).
        if let activity = connectionOptions.userActivities.first(where: { $0.activityType == NSUserActivityTypeBrowsingWeb }),
           let url = activity.webpageURL {
            openInWebView(url, attempts: 20)
        }
    }

    /// Universal Link otwiera adres w oknie aplikacji (tylko domeny z allowNavigation — reszta i tak nie przejdzie).
    private func openInWebView(_ url: URL, attempts: Int) {
        guard url.scheme == "https" else { return }
        if let webView = (window?.rootViewController as? CAPBridgeViewController)?.bridge?.webView {
            webView.load(URLRequest(url: url))
        } else if attempts > 0 {
            DispatchQueue.main.asyncAfter(deadline: .now() + 0.25) { [weak self] in self?.openInWebView(url, attempts: attempts - 1) }
        }
    }

    func scene(_ scene: UIScene, openURLContexts URLContexts: Set<UIOpenURLContext>) {
        SceneDelegateProxy.shared.scene(scene, openURLContexts: URLContexts)
    }

    func scene(_ scene: UIScene, continue userActivity: NSUserActivity) {
        SceneDelegateProxy.shared.scene(scene, continue: userActivity)
        if userActivity.activityType == NSUserActivityTypeBrowsingWeb, let url = userActivity.webpageURL {
            openInWebView(url, attempts: 20)
        }
    }
}
