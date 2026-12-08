# User Experiences in Microsoft Defender for Endpoint on Android - Microsoft Defender for Endpoint

> Source: https://learn.microsoft.com/en-us/defender-endpoint/android-new-ux  
> Microsoft doc last updated: unknown


As part of our ongoing commitment to deliver exceptional user experiences, we're excited to announce a series of upcoming changes to the user interface and overall experience of our **Microsoft Defender for Endpoint** mobile app.

The new enhancements are designed to improve usability, streamline navigation, and ensure our app meets the evolving needs of our users.

## November 2025

In this release, it's easier for users to share feedback, including logs, with the Microsoft Defender team. The changes include:

- A new bottom pane that makes it easier for users to share feedback and logs
- A new **Send logs to Microsoft** option that enables users to quickly send logs to Microsoft

### Bottom pane experience

When users select **Help and Feedback** in the left navigation pane (Screen 1, accessible by tapping the profile picture), a new bottom feedback pane opens (Screen 2). This pane has been updated to improve readability and make it easier for users to share feedback.

The **Send feedback** option in the updated bottom pane enables users to share positive or negative feedback, along with Microsoft Defender and authenticator logs. These resources are accessible to the Microsoft Defender team. When a user selects **Send feedback**, they are redirected to a new screen (Screen 3) where they can include logs along with their feedback submission.



### One-click *Send Logs* experience

A new **Send logs to Microsoft** option has been added directly to the left navigation pane. This enables users to quickly send logs to Microsoft. It redirects them to the logs submission page (Screen 2).

This option is particularly useful when a support case has been created and a support engineer is assigned, providing a convenient way for users to submit logs. Because this option doesn't allow users to include written feedback, the Defender team doesn't have access to the logs unless an incident ID is explicitly shared by email or through a support request. This option collects logs from both the Defender and Authenticator apps.



## October 2025

We're pleased to introduce the new Onboarding screens that come up when the user starts onboarding after sign-in.

The primary changes are as follows:

- EULA screen revamp
- Permission consolidation screen changes
- Intermediate screens during permission flow

### EULA screen revamp



### Permission consolidation screen changes



#### New bottom sheet for permission information



### Optional VPN consent screen



### Intermediate screens that come up during the permission flow

These are the following screens that have been shifted from old Enterprise screen to new look and feel screens similar to the consumer screens.

#### Network Protection consent screen



#### Microsoft Defender Vulnerability Management consent screen



## May 2025

### Alerts for activities related to open wireless connection and certificates are now detected as events

Starting May 19, 2025, security operations center (SOC) analysts can now view the following as events instead of alerts:

- Connecting or disconnecting to open wireless networks
- Download, installation, and removal of self-signed certificates

These events can be viewed in the Timeline tab of a device page. For more information, see [Network protection](https://learn.microsoft.com/en-us/defender-endpoint/android-configure#configure-network-protection).

## April 2025

### Deploy Defender for Endpoint prerelease builds on Android devices using Google Play preproduction tracks

#### Set up a secure environment to test prerelease builds of Defender for Endpoint on Android

Learn the steps on how to set up your environment for prerelease testing of Defender for Endpoint on Android. These steps are for Android devices that are onboarded to Microsoft Defender for Endpoint through the following methods:

- Android Enterprise scenarios
- Mobile Application Management (MAM) enrollment scenarios

For more information, see [Deploy Defender for Endpoint prerelease builds on Android devices using Google Play preproduction tracks](https://learn.microsoft.com/en-us/defender-endpoint/mobile-pretest-android).

## March 2025

We're pleased to introduce the Device Protection feature card for our enterprise users which includes **App Security**, **Web Protection**, and **Security History** features are designed to be more user-friendly and accessible.

The updated **feature cards** also include recommendation cards, which prominently display any active alerts, ensuring you stay informed. Features are now displayed as tiles on L2 screens to improve user experience and navigation efficiency.

The primary changes are as follows:

- Main dashboard changes
- List the features inside one feature card
- Detailed feature experience
- Alerts

### Main dashboard changes

The following image shows the main Dashboard screen that appears to the enterprise's users as per our latest rollout of enhancements to the application. The following image illustrates the previous and new version of the main dashboard.



### List the features inside one Feature Card

The **App Security** and **Web Protection** features are now consolidated under a single feature card titled **Device Protection**. Previously, each functionality had its own separate card on the Dashboard screen. The following image displays the new version of the **Device Protection** feature card.



### Detailed feature experience

All the subordinating screens associated with the feature are updated.

1. **Web Protection**:

    
2. **App Security** and **App Scanning**:

    
3. **Threat found**:

    The following image highlights the 'Threat Found' feature, showcasing its functionality both before and after the recent update.

    
4. **Uninstall threat**:

    
5. **Security History**:

    

### Alerts

We added a new section to show **multiple alerts** together on dashboard.



## February 2025

### Defender for Endpoint on Android now supports Android 10 as the minimum version

Defender for Endpoint is ending support for Android 8, 8.1, and 9 on April 30, 2025. Moving forward, only devices running Android 10 and later are supported.

How does this change affect your organization's users?

- **New Users**: The application is no longer available for new installations on devices running below Android 10. When users with Android versions below 10 attempt to download the Microsoft Defender app, the Google Play Store notifies them that the device is incompatible.
- **Existing users**: The Microsoft Defender app continues to function for existing users on Android 8, 8.1, and 9 versions, but they don't receive updates from the Google Play store because they don't meet the minimum SDK version requirements. Any new updates on the app aren't available to users running an Android version prior to version 10.

After discontinuing support for deprecated versions, Microsoft no longer addresses bugs or provides maintenance for unsupported operating system versions. Any issues occurring on devices running Android version prior to version 10 won't be investigated.

## Key changes - January 2025

### Upgrading your experience: Upcoming enhancements you should know about

**Key changes**:

We're pleased to introduce the new dashboard for our enterprise users, which has been designed to be more user-friendly and accessible. The updated dashboard structure now includes recommendation cards for alerts and feature tiles.

Recommendation cards prominently display any active alerts, ensuring you stay informed. Additionally, features are now presented in the form of tiles, enhancing ease of use and navigation.

The following screenshot is an example of what the user sees in their dashboard:



**Recommendation cards for alerts**:

The structure of the dashboard has been updated to include a recommendation card that contains active alerts, if any. In case there are multiple alerts, resolving the top alert brings forward the next one.

Recommendation cards have been implemented to provide a more cohesive user experience. These cards are designed to display important alerts and notifications prominently on the dashboard, as shown in the following table:

| Card | Description |
| --- | --- |
|  | **Network protection**The user is advised to switch to a secure network. |
|  | **VPN option**The user is prompted to set up a VPN connection on their device. |
|  | **Malware detection**The user is prompted to take action on a detected threat. |

**Feature tiles**:

The current enterprise dashboard experience now features a tile view for your security team. The following table describes tiles your security team might see.

| Tile | Description |
| --- | --- |
|  | **Network protection**The user can see whether a connection is secured or unsecured. |
|  | **Web protection**The user can see whether web protection is enabled on a user's device. |
|  | **App security**The user can see whether any threats were found in apps installed on a user's device. |
