import UIKit
import WebKit
import Capacitor

/// Okno aplikacji: strona VAREN zaczyna się POD paskiem statusu iPhone'a (godzina, bateria),
/// a sam pasek ma granatowe tło marki z białymi ikonami. Dół zostaje na całą wysokość —
/// strony same omijają pasek gestów (menu dolne w panelu i Strefie).
/// Zgł. Adrian 30.11.2026: nagłówek panelu chował się pod godziną i baterią.
final class VarenRootViewController: UIViewController {
    let bridgeViewController = CAPBridgeViewController()

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = UIColor(red: 0x15 / 255.0, green: 0x22 / 255.0, blue: 0x35 / 255.0, alpha: 1)

        addChild(bridgeViewController)
        let content = bridgeViewController.view!
        content.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(content)
        NSLayoutConstraint.activate([
            content.topAnchor.constraint(equalTo: view.safeAreaLayoutGuide.topAnchor),
            content.leadingAnchor.constraint(equalTo: view.leadingAnchor),
            content.trailingAnchor.constraint(equalTo: view.trailingAnchor),
            content.bottomAnchor.constraint(equalTo: view.bottomAnchor),
        ])
        bridgeViewController.didMove(toParent: self)
    }

    override var preferredStatusBarStyle: UIStatusBarStyle { .lightContent }

    var webView: WKWebView? { bridgeViewController.bridge?.webView }
}
