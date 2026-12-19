import SwiftUI

/// A fictional guide with a persisted withdrawal flag for an isolated demo.
/// Reopening offline simulates losing the connection without a network request.
struct SavedGuideDemo: View {
    @AppStorage("showcase.guide.withdrawn") private var withdrawn = false
    @State private var offline = false

    var body: some View {
        Form {
            Section("Saved guides") {
                Label(offline ? "Offline" : "Online",
                      systemImage: offline ? "wifi.slash" : "wifi")
                if withdrawn {
                    Text("Guide withdrawn. The saved copy is unavailable.")
                } else {
                    Text("Finding a home")
                    Text("Sample housing guide").foregroundStyle(.secondary)
                }
            }
            Section("Demo controls") {
                Button("Receive withdrawal") { withdrawn = true }
                    .disabled(offline || withdrawn)
                Button("Reopen offline") { offline = true }
                    .disabled(offline)
                Button("Reset demo") {
                    offline = false
                    withdrawn = false
                }
            }
        }
    }
}

#Preview {
    SavedGuideDemo()
}
