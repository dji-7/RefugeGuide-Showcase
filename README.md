# Djibal Ramazani · iOS and web development

I build tools for people looking for guidance in the UK. I also work on OrbitalTech, a website for sharing software projects. These three short demos show how I approach offline reliability, language switching and accessibility.

![Illustrated starting states. An online saved guide, a housing topic in English and the OrbitalTech planet with motion enabled.](media/before.svg)

**[Download the interactive demos](https://github.com/dji-7/RefugeGuide-Showcase/archive/refs/heads/main.zip)** · Unzip the folder and open [index.html](index.html) in a browser. No sign-in, packages or server required.

These are standalone examples with fictional content. The illustrations show the demo states. The three original codebases remain private.

## RefugeGuide · SwiftUI and Firebase

What should a reader see if an editor withdraws a housing guide that their iPhone has saved? In RefugeGuide, I tested the sequence where the phone receives the update and then loses its connection. Opening the app again should keep the old copy hidden.

**Try it.** Select **Withdraw**, then **Reopen offline**. Reset and reopen offline without withdrawing to compare the two outcomes.

[SwiftUI example](SavedGuideDemo.swift) · Add the file to a SwiftUI app in Xcode 15 or later and open its preview. The example uses AppStorage for one flag. The [browser simulation](demo.js) reloads a serialised snapshot in memory. Refreshing the page clears it.

### Where Firebase fits

This simplified design separates receiving an update from deciding what to display. The demo simulates the update locally and makes no Firebase calls.

```mermaid
flowchart TD
  A["Content update via Firebase"] --> B["Save current guide status on device"]
  B --> C["Reopen offline"]
  C --> D{"Withdrawal received?"}
  D -->|Yes| E["Hide saved copy"]
  D -->|No| F["Show available saved copy"]
```

A device that has been offline since before a withdrawal cannot know about it yet. The example covers updates already received.

## RefugeGuide-Web · Localisation

A reader who switches language halfway through a search should keep their place. The demo keeps the selected topic independent of the language and updates the language attribute for screen readers.

**Try it.** Choose **Next topic**, then **Français**. The language topic becomes *Langue*. Switch back to English and check that the topic stays selected.

## OrbitalTech · Accessible motion

[Visit OrbitalTech](https://orbitaltech.dev/) · This design study explores how a moving satellite can respond to a visitor’s preferences. A manual pause survives changes to the device setting. With reduced motion enabled, the satellite stays still.

**Try it.** Pause the orbit, turn reduced motion on and off, then resume. The illustration uses an original planet graphic for this demo.

![Illustrated results. The withdrawn guide remains hidden offline, Housing becomes Logement and the orbit is paused.](media/after.svg)

## Testing the interactions

Run `node --test demo.test.js` with Node.js 20 or later. [The three tests](demo.test.js) use a small simulated DOM to check the state changes. They do not test browser layout, VoiceOver or a native iOS build.

For a manual check, navigate the demos with Tab and activate each button using the keyboard. Check that the focus indicator is visible and verify the language changes with a screen reader.
