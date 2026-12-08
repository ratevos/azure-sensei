# Get Started with Microsoft Intune - Microsoft Intune

> Source: https://learn.microsoft.com/en-us/intune/fundamentals/get-started  
> Microsoft doc last updated: 2026-11-12


Microsoft Intune is a cloud-based service that helps you manage your devices and apps. For more information about what Microsoft Intune can do for your organization, see [What is Microsoft Intune](https://learn.microsoft.com/en-us/intune/fundamentals/what-is-intune).

This article provides an overview of the steps to start your Intune deployment.



Tip

As a companion to this article, the Microsoft 365 admin center also has some setup guidance. The guide customizes your experience based on your environment. To access this deployment guide, go to the [Microsoft Intune setup guide in the Microsoft 365 admin center](https://go.microsoft.com/fwlink/?linkid=2224812), and sign in with the **Global Reader** (at a minimum). For more information on these deployment guides and the roles needed, see [Advanced deployment guides for Microsoft 365 and Office 365 products](https://learn.microsoft.com/en-us/en-us/microsoft-365/enterprise/setup-guides-for-microsoft-365).

## Before you begin

- To help plan your Intune deployment, use the [Planning guide to move to Microsoft Intune](https://learn.microsoft.com/en-us/intune/fundamentals/planning-guide). It covers personal devices, licensing considerations, creating a rollout plan, communicating changes to your users, and more.

    The following articles are good resources:

    - [Move to cloud-native endpoints](https://learn.microsoft.com/en-us/intune/solutions/cloud-native-endpoints/overview)
    - [Planning guide to move to Microsoft Intune](https://learn.microsoft.com/en-us/intune/fundamentals/planning-guide)
    - [Deployment guide: Set up or move to Microsoft Intune](https://learn.microsoft.com/en-us/intune/fundamentals/setup-migration)
    - [Protection and configuration levels](https://learn.microsoft.com/en-us/intune/fundamentals/protection-configuration-levels)
    - [Zero Trust deployment approach](https://learn.microsoft.com/en-us/intune/fundamentals/zero-trust-deployment)
    - [Microsoft Intune fundamentals online training](https://learn.microsoft.com/en-us/en-us/training/paths/endpoint-manager-fundamentals/)
- Determine your license needs and any other prerequisites for your Intune deployment. The following list provides some of the most common prerequisites:

    - **[Intune subscription](https://learn.microsoft.com/en-us/intune/fundamentals/licensing)**: Included with some Microsoft 365 subscriptions. You also get access to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), which is a web-based console for managing your devices, apps, and users.
    - **[Microsoft 365 apps](https://www.microsoft.com/licensing/product-licensing/microsoft-365-apps)**: Included with Microsoft 365 and is used for productivity apps, including Outlook and Teams.
    - **[Microsoft Entra ID](https://www.microsoft.com/security/business/microsoft-entra-pricing)**: Microsoft Entra ID is used for the identity management for users, groups, and devices. It comes with your Intune subscription and possibly your Microsoft 365 subscription.

        Microsoft Entra ID P1 or P2, which might cost extra, give you more features commonly used by organizations, including Conditional Access, multifactor authentication (MFA), and dynamic groups.
    - **[Windows Autopilot](https://learn.microsoft.com/en-us/en-us/autopilot/requirements?tabs=licensing#licensing-requirements)**: Included with some Microsoft 365 subscriptions. Windows Autopilot gives you modern operating system deployment for currently supported versions of Windows client devices.
    - **Platform specific prerequisites**: Depending on the platforms of your devices, there are other requirements.

        For example, if you manage iOS/iPadOS and macOS devices, you need an Apple MDM push certificate and possibly an Apple token. If you manage Android devices, you might need a managed Google Play account. If you use certificate authentication, you might need a SCEP or PKCS certificate.

        For more information:

        - [**Android** enrollment guide](https://learn.microsoft.com/en-us/intune/device-enrollment/android/guide)
        - [**iOS/iPadOS** enrollment guide](https://learn.microsoft.com/en-us/intune/device-enrollment/apple/guide-ios-ipados)
        - [**macOS** enrollment guide](https://learn.microsoft.com/en-us/intune/device-enrollment/apple/guide-macos)
        - [**Windows** enrollment guide](https://learn.microsoft.com/en-us/intune/device-enrollment/windows/guide)
- Review and determine [Network endpoints](https://learn.microsoft.com/en-us/intune/fundamentals/endpoints) necessary for the successful deployment and management of Microsoft Intune. Review the IP addresses, port settings, and domain names that you need to configure to allow communication between managed devices and Intune services.

## Step 1 - Set up Intune

In this step:

**Confirm your devices are supported, create your Intune tenant, add users and groups, assign licenses**, and more.

This step focuses on setting up Intune and getting it ready for you to manage your user identities, apps, and devices. Intune uses many features in Microsoft Entra ID, including your domain, your users, and your groups.

For more information, see [Step 1 - Set up Microsoft Intune](https://learn.microsoft.com/en-us/intune/fundamentals/deploy-setup-step-1).

## Step 2 - Add and protect apps

In this step:

**On devices that will enroll** in Intune, create a baseline of apps that devices must have, and then assign these app policies during enrollment. On apps that need extra security, also use app protection policies.

**On devices that won't enroll** in Intune, use app protection policies and multifactor authentication:

- App protection policies help protect organization data on personal devices.
- MFA helps protect your organization's data from unauthorized access.

For more information, see [Step 2 - Add, configure, and protect apps with Intune](https://learn.microsoft.com/en-us/intune/fundamentals/deploy-protect-apps-step-2).

Every organization has a base set of apps that should be installed on devices. Before users enroll their devices, you can use Intune to assign these apps to their devices. During enrollment, the app policies are automatically deployed. When enrollment finishes, the apps install and are ready to use.

If you prefer, you can enroll your devices, and then assign apps. It's your choice. The next time users check for new apps, they'll see the new apps available.

If users with their own personal devices access organization resources, then you need to protect any apps that access your organization data by using mobile application management (MAM), at a minimum. You can create MAM policies for Outlook, Teams, SharePoint, and other apps. The [Microsoft Intune planning guide](https://learn.microsoft.com/en-us/intune/fundamentals/planning-guide) has some guidance on managing personal devices.

Note

MFA is a feature of Microsoft Entra ID that you enable in your Microsoft Entra tenant. Then, you configure MFA for your apps. For more information, see:

- [How it works: Microsoft Entra multifactor authentication](https://learn.microsoft.com/en-us/en-us/entra/identity/authentication/concept-mfa-howitworks)
- [Tutorial: Secure user sign-in events with Microsoft Entra multifactor authentication](https://learn.microsoft.com/en-us/en-us/entra/identity/authentication/tutorial-enable-azure-mfa)

## Step 3 - Check for compliance and turn on Conditional Access

In this step:

**Create a baseline of compliance policies** that devices must have, and then assign these compliance policies during enrollment.

**Enable Conditional Access** to enforce your compliance policies.

For more information, see [Step 3 – Plan for compliance policies](https://learn.microsoft.com/en-us/intune/fundamentals/deploy-compliance-step-3).

MDM solutions like Intune can set rules that devices should meet, and can report the compliance states of these rules. These rules are called compliance policies. When you combine compliance policies with Conditional Access, you can require devices meet certain security requirements before they can access your organization's data.

When users enroll their devices in Intune, the enrollment process can automatically deploy your compliance policies. When enrollment completes, admins can check the compliance status and get a list of devices that don't meet your rules.

If you prefer, you can enroll your devices before checking compliance. It's your choice. At the next Intune check-in, the compliance policies are assigned.

Note

Conditional Access is a feature of Microsoft Entra ID that you must enable in your Microsoft Entra tenant. You can create Conditional Access policies for your user identities, apps, and devices. For more information, see:

- [Learn about Conditional Access and Intune](https://learn.microsoft.com/en-us/intune/device-security/conditional-access-integration/overview)
- [App-based Conditional Access with Intune](https://learn.microsoft.com/en-us/intune/device-security/conditional-access-integration/app-based-policies)
- [Conditional Access scenarios](https://learn.microsoft.com/en-us/intune/device-security/conditional-access-integration/scenarios)

## Step 4 - Configure device features

In this step:

**Create baseline of security features and device features** that should be enabled or blocked. Assign these profiles during enrollment.

For more information, see [Step 4 - Create device configuration profiles to secure devices and access organization resources](https://learn.microsoft.com/en-us/intune/fundamentals/deploy-configuration-step-4).

Your organization can have a base set of device and security features that you should configure or block. Add these settings to device configuration and endpoint security profiles. Assign key security and device configuration policies to the appropriate user or device groups before enrollment so that Intune can automatically deliver and apply them as devices enroll and check in.

If you prefer, you can enroll your devices before creating the configuration profiles. At the next Intune check-in, the profiles are assigned.

In the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), create different profiles based on your device platform - Android, iOS/iPadOS, macOS, and Windows.

The following articles are good resources:

- [Apply features and settings on your devices using device profiles](https://learn.microsoft.com/en-us/intune/device-configuration/overview)
- [Use the settings catalog to configure settings](https://learn.microsoft.com/en-us/intune/device-configuration/settings-catalog)
- [Manage endpoint security in Microsoft Intune](https://learn.microsoft.com/en-us/intune/device-security/endpoint-security-policies)
- [Windows security baselines](https://learn.microsoft.com/en-us/en-us/windows/security/threat-protection/windows-security-baselines)

## Step 5 - Enroll your devices

In this step:

**Enroll your devices** in Intune.

For more information, see [Step 5 - Enrollment guidance: Enroll devices in Microsoft Intune](https://learn.microsoft.com/en-us/intune/device-enrollment/guide).

To fully manage devices, you must enroll the devices in Intune so they can receive the compliance and Conditional Access policies, app policies, device configuration policies, and security policies you create. As an admin, you create enrollment policies for your users and devices. Each device platform (Android, iOS/iPadOS, Linux, macOS, and Windows) has different enrollment options. Choose what's best for your environment, your scenarios, and how your devices are used.

Depending on the enrollment option you choose, users can enroll themselves. Or, you can automate enrollment so users only need to sign in to the device with their organization account.

When a device enrolls, the device is issued a secure MDM certificate. This certificate communicates with the Intune service.

Different platforms have different enrollment requirements. The following articles can help you learn more about device enrollment, including platform-specific guidance:

- [Enrollment guidance: Enroll devices in Microsoft Intune](https://learn.microsoft.com/en-us/intune/device-enrollment/guide)
- [Enrollment guide: Enroll Android devices](https://learn.microsoft.com/en-us/intune/device-enrollment/android/guide)
- [Enrollment guide: Enroll iOS/iPadOS devices](https://learn.microsoft.com/en-us/intune/device-enrollment/apple/guide-ios-ipados)
- [Enrollment guide: Enroll Linux desktop devices](https://learn.microsoft.com/en-us/intune/device-enrollment/guide-linux)
- [Enrollment guide: Enroll macOS devices](https://learn.microsoft.com/en-us/intune/device-enrollment/apple/guide-macos)
- [Enrollment guide: Enroll Windows devices](https://learn.microsoft.com/en-us/intune/device-enrollment/windows/guide)

## Cloud attach with Configuration Manager

Microsoft Configuration Manager helps protect on-premises Windows Server, devices, apps, and data. If you need to manage a combination of cloud and on-premises endpoints, you can cloud attach your Configuration Manager environment to Intune.

If you use Configuration Manager, then there are two steps to cloud attach your on-premises devices:

1. [Tenant attach](https://learn.microsoft.com/en-us/intune/configmgr/tenant-attach/prerequisites): Register your Intune tenant with your Configuration Manager deployment. Your Configuration Manager devices are shown in the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431). On these devices, you can run different actions, including installing apps and run Windows PowerShell scripts by using the web-based Intune admin center.
2. [Co-management](https://learn.microsoft.com/en-us/intune/configmgr/comanage/overview): Manage Windows client devices with Configuration Manager and Microsoft Intune. Configuration Manager manages some workloads, and Intune manages other workloads.

    For example, you can use Configuration Manager to manage Windows updates, and use Intune to manage compliance and Conditional Access policies.

If you currently use Configuration Manager, you get immediate value through tenant attach, and you get more value through co-management.

For guidance on the Microsoft Intune setup that's right for your organization, see [Deployment guide: Set up or move to Microsoft Intune](https://learn.microsoft.com/en-us/intune/fundamentals/setup-migration).
