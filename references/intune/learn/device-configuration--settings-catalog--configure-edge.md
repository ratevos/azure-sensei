# Deploy Microsoft Edge policy using settings catalog in Microsoft Intune - Microsoft Intune

> Source: https://learn.microsoft.com/en-us/intune/device-configuration/settings-catalog/configure-edge  
> Microsoft doc last updated: 2026-04-30


Using the [settings catalog](https://learn.microsoft.com/en-us/intune/device-configuration/settings-catalog) in Microsoft Intune, you can create and manage Microsoft Edge policy settings on your Windows and macOS devices. The Microsoft Edge settings are ADMX-backed policy settings, similar to on-premises Group Policy Objects (GPO).

With these settings, you can control how Microsoft Edge works and configure Microsoft Edge features for users in your organization. For example, you can:

- Allow specific extensions
- Add download restrictions
- Use autofill
- Show the favorites bar
- And more...

These settings are created in an Intune policy, and then deployed to devices in your organization.

This article shows you how to configure Microsoft Edge policy settings using the [settings catalog](https://learn.microsoft.com/en-us/intune/device-configuration/settings-catalog) in Microsoft Intune.

This article applies to:

- Windows
- macOS
- Microsoft Edge version 77 and newer

    For Microsoft Edge version 45 and earlier, go to [Microsoft Edge Browser device restrictions](https://learn.microsoft.com/en-us/intune/device-configuration/templates/ref-device-restrictions-windows#microsoft-edge-legacy-version-45-and-older).

Tip

- For information on adding the Microsoft Edge version 77+ app on Windows client, go to [Add Microsoft Edge app on Windows client devices](https://learn.microsoft.com/en-us/intune/app-management/deployment/add-edge-windows).
- For information on adding and configuring Microsoft Edge version 77+ app on macOS, go to [Add Microsoft Edge app](https://learn.microsoft.com/en-us/intune/app-management/deployment/add-edge-macos), and [Configure Microsoft Edge app using plist](https://learn.microsoft.com/en-us/en-us/DeployEdge/configure-microsoft-edge-on-mac).
- For a list of the Microsoft Edge updates, including new policies, go to the [Release notes for Microsoft Edge](https://learn.microsoft.com/en-us/en-us/deployedge/microsoft-edge-relnote-stable-channel#policy-updates).

## Prerequisites

**Roles requirements**

> 
> To configure the settings catalog policy, at a minimum, sign in to the Intune admin center with the **Policy and Profile Manager** role. For more information on the built-in roles in Intune, go to [Role-based access control (RBAC) with Microsoft Intune](https://learn.microsoft.com/en-us/intune/fundamentals/role-based-access-control/overview).

## Create a policy for Microsoft Edge

This section shows you how to create, search, and configure Microsoft Edge settings using the settings catalog.

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).
2. Select **Devices** &gt; **Manage devices** &gt; **Configuration** &gt; **Create** &gt; **New policy**.
3. Enter the following properties:

    - **Platform**: Select **macOS** or **Windows 10 and later**.
    - **Profile type**: Select **Settings catalog**.
4. Select **Create**.
5. In **Basics**, enter the following properties:

    - **Name**: Enter a descriptive name for the profile. Name your profiles so you can easily identify them later. For example, a good profile name is **Edge on Windows client devices**.
    - **Description**: Enter a description for the profile. This setting is optional, but recommended.
6. Select **Next**.
7. In **Configuration settings**, select **Add settings**, and search for Edge:

    

    Select the **Microsoft Edge** category. The settings with `(User)` in the name apply to all users signed in to the device. The other settings apply to the device, even if no one is signed in.

    
8. In search, find a specific Microsoft Edge setting you want to configure. For example, search for `home page`, and select the **Configure the home page URL** setting:

    

    Note

    For a list of the available settings, go to [Microsoft Edge – Policies](https://learn.microsoft.com/en-us/en-us/DeployEdge/microsoft-edge-policies) and [Microsoft Edge – Update policies](https://learn.microsoft.com/en-us/en-us/DeployEdge/microsoft-edge-update-policies).
9. Close the settings picker. Set the **Configure the home page URL** setting to **Enabled**, and set its value to a URL, like `https://www.bing.com`:

    
10. Select **Next**. In **Scope tags**, select **Next**.

    Scope tags are optional, and this example doesn't use them. To learn more about scope tags, and what they do, go to [Use role-based access control (RBAC) and scope tags for distributed IT](https://learn.microsoft.com/en-us/intune/fundamentals/role-based-access-control/scope-tags).
11. In **Assignments**, select **Next**.

    Assignments are optional, and this example doesn't use them. In production, select **Add groups**. Select a Microsoft Entra group that includes users or devices that should receive this policy. For information and guidance on assigning policies, go to [Assign user and device profiles in Intune](https://learn.microsoft.com/en-us/intune/device-configuration/assign-device-profile).

    
12. In **Review + create**, the summary of your changes is shown. Select **Create**.

    When you create the profile, your policy is automatically assigned to the users or groups you chose. If you didn't choose any users or groups, then your policy is created, but it isn't deployed.

    In **Devices** &gt; **Configuration**, your new Microsoft Edge policy is shown in the list.
