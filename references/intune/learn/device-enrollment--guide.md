# Device Enrollment Guide for Microsoft Intune - Microsoft Intune

> Source: https://learn.microsoft.com/en-us/intune/device-enrollment/guide  
> Microsoft doc last updated: 2026-11-11


Microsoft Intune, together with Microsoft Entra ID, facilitates a secure, streamlined process for registering and enrolling devices that want access to your internal resources. After users and devices are registered in your Microsoft Entra ID (also called a *tenant*), you can use Intune for its endpoint management capabilities. The process that enables device management for a device is called *device enrollment*.

During enrollment, Intune installs a Mobile Device Management (MDM) certificate on the enrolling device. The MDM certificate communicates with the Intune service, and enables Intune to start enforcing your organization's policies, like:

- Enrollment policies that limit the number or type of devices someone can enroll.
- Compliance policies that help users and devices meet your rules.
- Configuration policies that configure work-appropriate features and settings on devices.



Typically, policies are deployed during enrollment. Some groups, depending on their roles in your organization, can require stricter policies than others. Many organizations start by creating a baseline of required policies for users and devices. Then, add to this baseline as needed for different groups and use cases.

You can enroll devices running on the following platforms. For a list of supported versions, go to [Supported operating systems](https://learn.microsoft.com/en-us/intune/fundamentals/ref-supported-platforms).

- Android
- iOS/iPadOS
- Linux
- macOS
- Windows
- Windows Server Insider Preview (nonproduction testing only)

Enrollment is enabled for these platforms by default, except Windows Server, which is blocked by default. You can restrict specific platforms from enrolling by using an Intune [enrollment restriction policy](https://learn.microsoft.com/en-us/intune/device-enrollment/restrictions).

This article describes the supported device scenarios and enrollment prerequisites, has information about using other MDM providers, and includes links to platform-specific enrollment guidance.

## Supported device scenarios

Microsoft Intune enables mobile device management for:

- Personal devices, including personally owned phones, tablets, and PCs.
- Corporate-owned devices, including phones, tablets, and PCs owned by your organization and distributed to employees and students for use at work or school.

### Personal devices

You can MDM enroll devices in bring-your-own-device (BYOD) scenarios in Intune. The supported enrollment methods enable employees and students to use their personal devices for work or school tasks.

As the admin, you add device users in the Microsoft Intune admin center, configure their enrollment experience, and set up Intune policies. In the Intune Company Portal app, the device user starts and completes the enrollment.

To determine if enrolling personal devices in Intune is right for your organization, see [Intune planning guide: Personal devices vs Organization-owned devices](https://learn.microsoft.com/en-us/intune/fundamentals/planning-guide#personal-devices-vs-organization-owned-devices).

Note

Intune marks devices that are [Microsoft Entra registered](https://learn.microsoft.com/en-us/en-us/entra/identity/devices/concept-device-registration) as personally owned devices.

### Corporate-owned devices

Microsoft Intune offers more granular settings and policies for devices classified as **corporate-owned** or **organization-owned**. More password settings are available for corporate-owned devices. So, you can enforce stricter password requirements.

Microsoft Intune automatically marks devices that meet certain criteria as corporate-owned. For more information, see [Identify devices as corporate-owned](https://learn.microsoft.com/en-us/intune/device-enrollment/add-corporate-identifiers).

## Prerequisites

- Intune is set up, and ready to enroll users and devices. Ensure:

    - The [MDM Authority](https://learn.microsoft.com/en-us/intune/fundamentals/setup-mdm-authority) is set to Intune, even when using [co-management](https://learn.microsoft.com/en-us/intune/configmgr/comanage/overview) with Intune + Configuration Manager.
    - [Intune licenses are assigned](https://learn.microsoft.com/en-us/intune/fundamentals/assign-licenses).

    For more information, see [Intune setup deployment guide](https://learn.microsoft.com/en-us/intune/fundamentals/setup-migration).
- Your devices [are supported](https://learn.microsoft.com/en-us/intune/fundamentals/ref-supported-platforms). This requirement includes devices that are co-managed, or Microsoft Entra hybrid joined devices.
- Sign in as a member of the **Policy and Profile Manager** built-in Intune role. For information on the permissions in this role, see [Built-in role permissions for Microsoft Intune - Policy and Profile manager](https://learn.microsoft.com/en-us/intune/fundamentals/role-based-access-control/ref-built-in-roles#policy-and-profile-manager).

    Some enrollment platforms might require a more privileged Microsoft Entra role, like the **Intune Administrator** built-in role. For information, see [Microsoft Entra built-in roles - Intune Administrator](https://learn.microsoft.com/en-us/en-us/entra/identity/role-based-access-control/permissions-reference#intune-administrator).
- Different platforms can have other requirements. For example, iOS/iPadOS and macOS devices require an [MDM push certificate from Apple](https://learn.microsoft.com/en-us/intune/device-enrollment/apple/create-mdm-push-certificate). The following table lists other platform requirements.

    | Platform | Other requirements |
    | --- | --- |
    | Android | none |
    | Android Enterprise | none |
    | iOS/iPadOS | [MDM push certificate](https://learn.microsoft.com/en-us/intune/device-enrollment/apple/create-mdm-push-certificate)Apple ID |
    | Linux | none |
    | macOS | [MDM push certificate](https://learn.microsoft.com/en-us/intune/device-enrollment/apple/create-mdm-push-certificate) |
    | Windows | none |
- Your user groups and device groups are ready to receive your enrollment policies. If you didn't review or create your group structure and want guidance, see [Planning Guide: Step 4 - Review existing policies and infrastructure](https://learn.microsoft.com/en-us/intune/fundamentals/planning-guide#step-4---review-existing-policies-and-infrastructure).
- If you're bulk enrolling devices, consider creating the **Device enrollment manager** (DEM) account. The DEM account can enroll up to 1,000 mobile devices. Use this account to enroll and configure the devices before giving them to users. The DEM account is an Intune permission that applies to a Microsoft Entra user account. This type of account isn't compatible with all enrollment methods, like Apple automated device enrollment.

    For more information, see [Enroll devices using a DEM account](https://learn.microsoft.com/en-us/intune/device-enrollment/setup-enrollment-manager).

## Unenroll from existing MDM and factory reset

If devices are currently enrolled in another MDM provider, unenroll the devices from the existing MDM provider. Typically, unenrolling doesn't remove existing features and settings you configured. Most MDM providers have remote actions that remove organization-specific data from devices. Before enrolling in Intune, you can remove organization-specific data from these devices. But, it isn't required.

Depending on the platform, a factory reset might be required before enrolling in Intune.

| Platform | Factory reset required? |
| --- | --- |
| Android Enterprise personally owned devices with a work profile (BYOD) | No |
| Android Enterprise corporate-owned work profile (COPE) | Yes |
| Android Enterprise fully managed (COBO) | Yes |
| Android Enterprise dedicated devices (COSU) | Yes |
| Android device administrator (DA) | No |
| iOS/iPadOS | Yes |
| Linux | No |
| macOS | Yes |
| Windows | No |

On the platforms that don't require a factory reset, when these devices enroll in Intune, they start receiving your Intune policies. If you don't configure a setting in Intune, then Intune doesn't change or update that setting. So, it's possible previously configured settings remain configured on devices.

## Choose your platform enrollment guide

There's an enrollment guide for every platform. Choose your scenario, and get started:

- [Application management without enrollment](https://learn.microsoft.com/en-us/intune/app-management/protection/mam-without-enrollment)
- [Android](https://learn.microsoft.com/en-us/intune/device-enrollment/android/guide)
- [Apple mobile](https://learn.microsoft.com/en-us/intune/device-enrollment/apple/guide-ios-ipados)
- [Linux](https://learn.microsoft.com/en-us/intune/device-enrollment/guide-linux)
- [macOS](https://learn.microsoft.com/en-us/intune/device-enrollment/apple/guide-macos)
- [Windows](https://learn.microsoft.com/en-us/intune/device-enrollment/windows/guide)
- [Windows Server Insider Preview (nonproduction testing only)](https://learn.microsoft.com/en-us/intune/solutions/end-to-end-guides/windows-server-endpoints-get-started#phase-2---enroll-a-test-server)

## Download the visual enrollment guide

There's also a visual guide of the different enrollment options for each platform:

[!\[Screenshot shows a visual representation of Intune enrollment options by platform.\](https://learn.microsoft.com/en-us/intune/device-enrollment/media/guide/msft-intune-enrollment-options-thumb-landscape.png)](https://download.microsoft.com/download/e/6/2/e6233fdd-a956-4f77-93a5-1aa254ee2917/msft-intune-enrollment-options.pdf)[Download PDF version](https://download.microsoft.com/download/e/6/2/e6233fdd-a956-4f77-93a5-1aa254ee2917/msft-intune-enrollment-options.pdf) | [Download Visio version](https://download.microsoft.com/download/e/6/2/e6233fdd-a956-4f77-93a5-1aa254ee2917/msft-intune-enrollment-options.vsdx)

## Pilot groups

When assigning your policies, start small, and use a staged approach. Assign the enrollment policy to a pilot or test group. After initial testing, add more users to the pilot group. Then, assign the enrollment policy to more pilot groups.

For more information and suggestions, see [Planning guide: Step 5 - Create a rollout plan](https://learn.microsoft.com/en-us/intune/fundamentals/planning-guide#step-5---create-a-rollout-plan).

## Mobile device record cleanup

The MDM certificate renews automatically as long as enrolled devices are communicating with the Microsoft Intune service. The MDM certificate doesn't renew for devices that are wiped, or devices that fail to sync with Microsoft Intune for an extended period of time. Microsoft Intune deletes idle devices from record 180 days after the MDM certificate expires.

## Reporting and troubleshooting

- [Incomplete user enrollments](https://learn.microsoft.com/en-us/intune/device-enrollment/monitor-reports)
- [Troubleshoot device enrollment](https://learn.microsoft.com/en-us/en-us/troubleshoot/mem/intune/troubleshoot-device-enrollment-in-intune)
