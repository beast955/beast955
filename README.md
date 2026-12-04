<!-- Profile README for beast955. Artwork lives in this repository. -->

[![Signal Lab: Aayush Kathuria. Small experiments with real inputs.](./assets/signal-lab.svg)](https://github.com/beast955/liddy/releases)

**Hey, I’m Aayush.** I’m studying computer science (AI/ML) in India. My favorite projects start with a “wait, can this actually work?” and end with something you can try.

[LinkedIn](https://www.linkedin.com/in/aayush-kathuria-8a4a96325/) · [LeetCode](https://leetcode.com/u/incrediblebeast/) · [All repositories](https://github.com/beast955?tab=repositories)

---

## 01 / Liddy

**What if your laptop lid had buttons, without adding buttons?**

[Liddy](https://github.com/beast955/liddy) reads the MacBook’s built-in motion sensor and turns gentle taps on the display into shortcuts such as play/pause or switching desktops. I came up with the idea, refined the interface, and put out a macOS preview.

```text
a tap on the lid  →  a tiny vibration  →  a calibrated zone  →  a shortcut
```

[**Download the macOS preview ↗**](https://github.com/beast955/liddy/releases) · [Read the source ↗](https://github.com/beast955/liddy)

`Swift` `SwiftUI` `AppKit` `IOKit` · on-device classification

<details>
<summary>Pop the hood</summary>

The MacBook’s gyroscope picks up a tiny twist when you tap the display. During calibration, you show Liddy what a tap in each zone looks like. It learns those patterns locally and ignores taps it can’t classify confidently. The early prototype used Python, NumPy, and scikit-learn; the native app runs its classifiers in Swift.

[Prototype notes](https://github.com/beast955/liddy/blob/main/liddy.md) · [Native app notes](https://github.com/beast955/liddy/blob/main/LiddyApp/README.md)

</details>

## 02 / Other builds

- **[FDR Shield](https://github.com/Soul-Ninja/fdr-shield)** · Team FLUX hackathon prototype for reviewing and verifying fixed-deposit documents.
- **[Coding log](https://github.com/beast955/leetcode)** · My practice solutions as I get better at explaining why the code works.

<details>
<summary>∴ Signal Lab: secret input</summary>

```text
> tap upper-right
  shortcut fired
> knock on desk
  nice try.
```

</details>
