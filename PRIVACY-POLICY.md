# MindQuest Privacy Policy

**Effective date:** 4 December 2026  
**Application:** MindQuest (Мозговой вызов)  
**Developer:** Er. Tapan Jatakia (C. Eng.)

## 1. Overview

MindQuest is designed as a free, offline-first puzzle and trivia application. The application does not require an account, advertising identifier, standalone MindQuest analytics service, cloud profile, or application backend. The RuStore Reviews SDK may make a native service request after several completed rounds to check whether RuStore's optional in-app review form is eligible to appear. The resolved SDK dependency graph also includes RuStore-maintained analytics and metrics components. Their SDK-internal processing is controlled by RuStore; the public integration guide does not specify a complete event or data-field inventory. MindQuest does not pass gameplay answers or scores to those components.

This policy describes the intended behaviour of the application build distributed with this document. If a future release adds a data-processing feature, this policy and the in-app disclosures must be reviewed before that feature is enabled.

## 2. Information handled by the application

MindQuest stores gameplay preferences and best-score records locally on the device when platform storage is available. These may include:

- Interface language;
- Question-bank region and question language;
- Selected category, difficulty and round length;
- Best-score records associated with game settings;
- A local completed-round counter used only to determine when the RuStore review eligibility request may be attempted.

The game does not ask players to provide their name, postal address, phone number, account credentials, contacts, precise location, photographs, microphone recordings, or payment information.

The application is not designed to transmit these preferences or scores to the developer. Local storage can be cleared by uninstalling the application or using the device's application-storage controls; exact behaviour depends on the operating system and backup settings.

## 3. Network access and third parties

The Android application loads bundled application files and question content locally. Ordinary gameplay does not require an internet connection. The native RuStore Reviews SDK may contact RuStore after at least three verified completed rounds, subject to a local once-per-24-hour attempt limit, to request eligibility information for RuStore's optional in-app review form. RuStore controls whether the form is displayed. The app does not send gameplay answers, scores, settings or question history through this review request. The SDK's service request is separate from the WebView: the WebView Content Security Policy continues to prohibit all network connections (connect-src 'none').

The app does not integrate advertising networks, a standalone MindQuest analytics product, social login, or remote game APIs. The Reviews SDK's resolved dependencies include RuStore analytics and metrics modules. RuStore controls their SDK-internal operation and may process technical, application and account-related information needed to provide its SDK services under its own privacy terms. The publicly available integration guide does not enumerate every field or event handled by these internal modules; users should therefore treat the RuStore SDK request path as third-party service processing, not as a purely local operation. MindQuest does not provide gameplay answers, scores, settings or question history to those modules. The distribution platform (for example, RuStore or GitHub) may independently process information under its own privacy terms when a user visits its store, downloads the app, or uses its services. Such platform processing is outside the application's local gameplay storage.

## 4. Children and families

MindQuest is intended to be suitable for a broad audience. It does not intentionally collect personal information from children or other players. Parents and guardians should supervise device-level permissions, backups, and app installation in accordance with their family's needs.

## 5. Data retention and security

Preferences and scores remain in application storage until changed, cleared, or removed with the app data/uninstallation, subject to operating-system behaviour. The application uses local storage for game functionality; users should protect access to their devices and keep their operating systems updated.

No software can guarantee absolute security. If a future release changes the data-handling model, the relevant retention, transfer, security and user-control details will be documented before release.

## 6. Your choices and rights

You can change or reset in-app settings where those controls are provided and can clear application data through your device settings. Depending on your location, privacy laws may provide additional rights. Because the current application design does not send gameplay preferences or scores to the developer, the developer ordinarily does not hold a remote copy of those local records to retrieve, export, or delete.

For questions, concerns, or a privacy request, contact the developer using the details below.

## 7. Changes to this policy

The policy version and effective date will be updated when material changes are made. The current policy should be reviewed from the in-app privacy link or the repository.

## 8. Contact information

**The Contact Information of the App Developer and the Support Team is:**

- **Name:** Er. Tapan Jatakia (C. Eng.)
- **Email:** ertapanjatakia@yandex.com (for Russia); tapan_ditu_17.20@outlook.com (for regions except Russia)
- **Phone Number:** +91 9664332984
- **Website:** https://linktr.ee/ertapanjatakia

**The Contact Information of the Data Protection Officer (DPO) is:**

- **Name:** Er. Tapan Jatakia (C. Eng.)
- **Email:** cyber.litigation.advisor@gmail.com
- **Phone Number:** +91 9664332984
- **Website:** https://linktr.ee/ertapanjatakia
