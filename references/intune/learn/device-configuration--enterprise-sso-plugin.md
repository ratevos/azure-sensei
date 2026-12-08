# Single sign-on (SSO) for iOS/iPadOS and macOS - Microsoft Intune

> Source: https://learn.microsoft.com/en-us/intune/device-configuration/enterprise-sso-plugin  
> Microsoft doc last updated: 2026-02-10


Apple devices can use single sign-on (SSO) to access devices, apps, and websites using their Microsoft Entra ID. SSO lets users sign in and get access without entering their credentials each time.

This feature applies to:

- iOS/iPadOS
- macOS

Devices and most apps, including Line of Business (LOB) apps, require some level of user authentication. In many cases, the authentication requires users to enter the same credentials repeatedly.

Admins can use Microsoft Intune to create and deploy SSO policies. Developers can create apps that support and use single sign-on (SSO). When you combine the Intune SSO policies with apps that support SSO, then the number of credential prompts for apps and websites is reduced.

To configure SSO for Apple devices in Intune, you have the following options:

- **Platform SSO** - Part of the [Microsoft Enterprise SSO plug-in](https://learn.microsoft.com/en-us/en-us/entra/identity-platform/apple-sso-plugin) in Microsoft Entra ID and includes the SSO app extension. Applies to macOS devices.
- **SSO app extension** - Part of the [Microsoft Enterprise SSO plug-in](https://learn.microsoft.com/en-us/en-us/entra/identity-platform/apple-sso-plugin) in Microsoft Entra ID. Applies to iOS/iPadOS and macOS devices.
- **Single sign-on template** - A template in Intune. Applies to iOS/iPadOS devices.

This article provides an overview of the SSO options available for Apple devices in Intune, and their supported platforms.

::: zone pivot="all,macos"

## Platform SSO

This feature applies to:

- macOS

The [Microsoft Enterprise SSO plug-in](https://learn.microsoft.com/en-us/en-us/entra/identity-platform/apple-sso-plugin) includes two SSO features - **Platform SSO** and the **SSO app extension**. This section focuses on **Platform SSO**.

On macOS devices, users normally sign in with a local account. Then, they sign in to apps and websites with their Microsoft Entra ID.

With Platform SSO:

- Organizations can:

    - Choose the authentication method that meets your business need. Your options are Secure Enclave passwordless passkey authentication, Microsoft Entra user account & password, or smart card authentication.
    - Use the SSO app extension, as the SSO app extension is part of Platform SSO. Specifically, you:

        - Use the SSO app extension to sign in to apps and websites with Microsoft Entra ID.
        - Use Platform SSO to enhance your SSO configuration. You can configure different authentication methods, create new organizational users at sign in, and assign authorization modes for users.
- End users:

    - Get a more secure sign-in experience as Microsoft Entra ID integrates with the Microsoft Enterprise SSO plug-in.
    - Get a single sign-on experience when combined with the SSO app extension. The SSO app extension allows using Touch ID and passkeys with Microsoft Entra ID.
    - Can sign in with their Microsoft Entra user account and minimize the number of times they need to enter their Microsoft Entra credentials on their macOS devices.

For more information on Platform SSO and to get started, go to [Configure Platform SSO for macOS devices in Intune](https://learn.microsoft.com/en-us/intune/device-configuration/settings-catalog/configure-platform-sso-macos).

### Platform SSO feature summary

The following table summarizes the Platform SSO features in Intune. Use this information to determine if Platform SSO is right for your organization.

| Feature | Details |
| --- | --- |
| **Platform support** |  iOS/iPadOS  macOS 13.0 and newer |
| **Supported enrollment types** |  Device enrollment Automated Device Enrollment (supervised)  User enrollment  Direct enrollment (Apple Configurator) |
| **Supported authentication types** |  Secure Enclave (UserSecureEnclaveKey)  Password (Microsoft Entra ID)  Smartcard |
| **Supported app types** |  Microsoft 365 apps Apps, websites or services integrated with Microsoft Entra ID  Apps, websites or services that support Apple Enterprise SSO and are integrated with on-premises Active Directory |
| **Intune admin center policy type** | **Settings catalog** policy at:**Devices** &gt; **Manage devices** &gt; **Configuration** &gt; **Create** &gt; **New policy** &gt; **macOS** for platform &gt; **Settings catalog** for profile type &gt; **Authentication** &gt; **Extensible Single Sign On (SSO)** |
| **Recommendation** |  Recommended.  Use Platform SSO, as it also includes the SSO app extension. You can use the SSO app extension on its own, but it's not preferred.  To use Platform SSO, you must use only Platform SSO. Don't create a separate SSO app extension policy. |

::: zone-end

::: zone pivot="all,ios-ipados,macos"

## SSO app extension

This feature applies to:

- iOS/iPadOS
- macOS

The [Microsoft Enterprise SSO plug-in](https://learn.microsoft.com/en-us/en-us/entra/identity-platform/apple-sso-plugin) includes two SSO features - **Platform SSO** and the **SSO app extension**. This section focuses on the **SSO app extension**.

The SSO app extension provides SSO to apps, websites, and accounts that use Microsoft Entra ID for authentication, including:

- Microsoft 365 apps
- Apps that are developed to look for the user credential store in single sign-on on the device
- On-premises Active Directory accounts across all apps that support Apple's Enterprise SSO feature

**For iOS/iPadOS devices**, the SSO app extension is available by itself. So, you can configure and use the SSO app extension for your apps & websites.

**For macOS devices**, the SSO app extension is available by itself and is also included in Platform SSO. So, you can configure and use only the SSO app extension if you don't want to use Platform SSO. If you use Platform SSO, then you only configure Platform SSO, as it includes the SSO app extension.

The SSO app extension is a redirect-type SSO app extension. It's available for Intune, Jamf Pro, and other MDM solutions. In Intune, the SSO app extension uses a device configuration policy with Microsoft Entra ID as the SSO app extension type.

These settings configure redirect-type and credential-type SSO app extensions. Specifically:

- The **redirect** type is designed for modern authentication protocols, such as OpenID Connect, OAuth, and SAML2. You can choose between the Microsoft Entra SSO extension ([Microsoft Enterprise SSO plug-in](https://learn.microsoft.com/en-us/en-us/entra/identity-platform/apple-sso-plugin) and a generic redirect extension.
- The **credential** type is designed for challenge-and-response authentication flows. You can choose between a Kerberos-specific credential extension provided by Apple, and a generic credential extension.

    The SSO app extension should work with any non-Microsoft or partner MDM. The extension must be deployed as a kerberos SSO extension, or deployed as a custom configuration profile with all the required properties configured.

For more information on the SSO app extension, go to:

- iOS/iPadOS:

    - [Use the SSO app extension on iOS/iPadOS devices in Intune](https://learn.microsoft.com/en-us/intune/device-configuration/settings-catalog/configure-enterprise-sso-plugin-ios)
    - [SSO app extension settings list - iOS/iPadOS in Intune](https://learn.microsoft.com/en-us/intune/device-configuration/templates/ref-device-features-apple)
- macOS:

    - [Use the SSO app extension on macOS devices in Intune](https://learn.microsoft.com/en-us/intune/device-configuration/templates/configure-enterprise-sso-plugin-macos)
    - [SSO app extension settings list - macOS in Intune](https://learn.microsoft.com/en-us/intune/device-configuration/templates/ref-device-features-apple)

### SSO app extension feature summary

The following table summarizes the SSO app extension features in Intune. Use this information to determine if this SSO option is right for your organization.

| Feature | Details |
| --- | --- |
| **Platform support** |  iOS/iPadOS 13.0 and newer  macOS 10.15 and newer |
| **Supported enrollment types** | iOS/iPadOS: Device enrollment Automated Device Enrollment (supervised)  User enrollment  Direct enrollment (Apple Configurator) macOS:  User approved device enrollment  Automated Device Enrollment (supervised) Direct enrollment (Apple Configurator) |
| **Supported authentication types** |  Redirect-type SSO app extension, including Microsoft Entra ID  Credential app extension  Apple's built-in Kerberos extension |
| **Supported app types** |  Microsoft 365 apps Apps, websites or services integrated with Microsoft Entra ID  Apps, websites or services that support Apple's Enterprise SSO and are integrated with on-premises Active Directory |
| **Intune admin center policy type** | **Device Features** template at: **Devices** &gt; **Manage devices** &gt; **Configuration** &gt; **Create** &gt; **New policy** &gt; **iOS/iPadOS** or **macOS** for platform &gt; **Templates** &gt; **Device features** for profile type &gt; **Single sign-on app extension** |
| **Recommendation** |  Recommended on iOS/iPadOS.  Not preferred on macOS devices.  On macOS devices, you can use the SSO app extension by itself. But, we recommend you use Platform SSO instead. If you're also using Platform SSO for macOS, then don't create a separate SSO app extension policy. The SSO app extension is included in the Platform SSO configuration. |

::: zone-end

::: zone pivot="all,ios-ipados"

## Single sign-on template

Note

Instead of these SSO settings, Apple recommends you use the SSO app extension (in this article).

Applies to:

- iOS 7.0 and newer
- iPadOS 13.0 and newer

This single sign-on policy is based on Kerberos. Kerberos is a network authentication protocol that uses secret key cryptography to authenticate client-server applications. The Intune policy settings define Kerberos account information when accessing servers or specific apps, and handle Kerberos challenges for web pages and native apps.

For a list of the settings you can configure in Intune, go to [Single sign-on on iOS/iPadOS](https://learn.microsoft.com/en-us/intune/device-configuration/templates/ref-device-features-apple).

To use single sign-on, be sure you have:

- An app that's developed to look for the user credential store in single sign-on on the device.
- Intune configured for iOS/iPadOS device single sign-on.

### Single sign-on feature summary

The following table summarizes the Single sign-on features in Intune. Use this information to determine if this SSO option is right for your organization.

| Feature | Details |
| --- | --- |
| **Platform support** |  iOS 7.0 and newer iPadOS 13.0 and newer  macOS |
| **Supported enrollment types** |  Device enrollment Automated Device Enrollment (supervised)  User enrollment  Direct enrollment (Apple Configurator) |
| **Supported authentication types** | Can only use Kerberos SSO authentication.  - Enter Kerberos account information for when users access servers or apps. - Isn't an Apple implementation of Kerberos. - Handles Kerberos challenges for web pages and apps |
| **Supported app types** | Website and native apps that support Kerberos authentication. App must be coded to look for the user credential store in single sign-on on the device. |
| **Intune admin center policy type** | **Device Features** template at: **Devices** &gt; **Manage devices** &gt; **Configuration** &gt; **Create** &gt; **New policy** &gt; **iOS/iPadOS** for platform &gt; **Templates** &gt; **Device features** for profile type &gt; **Single sign-on** |
| **Recommendation** |  Not recommended. Instead, Microsoft recommends using the SSO app extension (in this article). |

::: zone-end

## SSO app extension vs SSO template

The **Single sign-on app extension** feature is different than the **Single sign-on** feature. Use the following table to compare.

| - | Single sign-on app extension | Single sign-on |
| --- | --- | --- |
| **Supported platforms** |  iOS/iPadOS 13.0 and newer  macOS 10.15 and newer |  iOS 7.0 and newer  iPadOS 13.0 and newer  macOS |
| **Description** | Define extensions for use by identity providers or organizations to deliver a seamless enterprise sign-on experience. It uses the Apple operating system to authenticate. | Define Kerberos account information for when users access servers or apps. |
| **Authentication** | From an app development perspective, can use any type of redirect SSO or credential SSO authentication. | From an app development perspective, can only use Kerberos SSO authentication. |
| **Apple implementation** | Developed by Apple and built into the iOS/iPadOS 13.0+ and macOS 10.15+ platforms. The built-in Kerberos extension can be used to sign users into native apps and websites that support Kerberos authentication. | Not an Apple implementation of Kerberos. |
| **Recommendation** | Recommended. Provides an improved end-user experience. It handles Kerberos challenges for web pages, supports password changes, and behaves better in enterprise networks.  When deciding to use Kerberos in the **SSO app extension** or **Single sign-on** template, we recommend using the SSO app extension due to improved performance and capabilities. | Not recommended. It does handle Kerberos challenges for web pages. |
