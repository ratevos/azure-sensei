# Add Custom Settings for Windows Devices in Microsoft Intune - Microsoft Intune

> Source: https://learn.microsoft.com/en-us/intune/device-configuration/templates/configure-custom-settings-windows  
> Microsoft doc last updated: 2026-11-19


Note

Intune might support more settings than the settings listed in this article. Not all settings are documented, and won't be documented. To see the settings you can configure, create a device configuration policy, and select **Settings catalog**. For more information, go to [settings catalog](https://learn.microsoft.com/en-us/intune/device-configuration/settings-catalog).

This article describes some of the different custom settings you can control on Windows client devices. As part of your mobile device management (MDM) solution, use these settings to configure settings that aren't built into Intune.

For more information about custom profiles, see [Create a profile with custom settings](https://learn.microsoft.com/en-us/intune/device-configuration/templates/configure-custom-settings).

Add these settings to a device configuration profile in Intune, and then assign or deploy the profile to your Windows client devices.

This feature applies to:

- Windows

Windows client custom profiles use Open Mobile Alliance Uniform Resource Identifier (OMA-URI) settings to configure different features. Mobile device manufacturers typically use these settings to control features on the device.

Windows client makes many Configuration Service Provider (CSP) settings available, such as [Policy Configuration Service Provider (Policy CSP)](https://learn.microsoft.com/en-us/en-us/windows/configuration/provisioning-packages/how-it-pros-can-use-configuration-service-providers).

If you're looking for a specific setting, check the [Windows device restriction profile](https://learn.microsoft.com/en-us/intune/device-configuration/templates/ref-device-restrictions-windows) and the [Settings catalog](https://learn.microsoft.com/en-us/intune/device-configuration/settings-catalog) for many built-in settings. You might not need to enter custom values.

## Before you begin

- [Create a Windows custom profile](https://learn.microsoft.com/en-us/intune/device-configuration/templates/configure-custom-settings#create-the-profile).

## OMA-URI settings

**Add**: Enter the following settings:

- **Name**: Enter a unique name for the OMA-URI setting to help you identify it in the list of settings.
- **Description**: Enter a description that gives an overview of the setting and any other important details.
- **OMA-URI** (case sensitive): Enter the OMA-URI you want to use as a setting.
- **Data type**: Select the data type you use for this OMA-URI setting. Your options:

    - Base64 (file)
    - Boolean
    - String (XML file)
    - Date and time
    - String
    - Floating point
    - Integer
- **Value**: Enter the data value you want to associate with the OMA-URI you entered. The value depends on the data type you selected. For example, if you select **Date and time**, select the value from a date picker.

After you add settings, select **Export**. **Export** creates a list of all the values you added in a comma-separated values (`.csv`) file.

## Find the policies you can configure

For all configuration service providers (CSPs) that Windows client supports, see the [CSP reference](https://learn.microsoft.com/en-us/en-us/windows/client-management/mdm/configuration-service-provider-reference).

Not all settings are compatible with all Windows client versions. The [CSP reference](https://learn.microsoft.com/en-us/en-us/windows/client-management/mdm/configuration-service-provider-reference) lists the supported versions for each CSP.

Also, Intune doesn't support all the settings listed in [CSP reference](https://learn.microsoft.com/en-us/en-us/windows/client-management/mdm/configuration-service-provider-reference). To find out if Intune supports the setting you want, open the article for that setting. Each setting page shows its supported operation.

To work with Intune, the setting must support the **Add**, **Replace**, and **Get** operations. If the value returned by the **Get** operation doesn't match the value supplied by the **Add** or **Replace** operations, then Intune reports a compliance error.

Note

For settings created using a string, base64, or XML data type, the stored value is obscured. If the user who is accessing the value has any of the following permissions or roles, they can see the value:

- A Microsoft Intune role that has the **Device configurations** &gt; **Create**, **Read**, and **Update** permissions, like the **Policy and Profile manager** Intune built-in role.
- Intune Administrator Microsoft Entra role

For more information, see:

- [Built-in role permissions for Microsoft Intune](https://learn.microsoft.com/en-us/intune/fundamentals/role-based-access-control/ref-built-in-roles)
- [Microsoft Entra built-in roles - Intune Administrator](https://learn.microsoft.com/en-us/en-us/entra/identity/role-based-access-control/permissions-reference#intune-administrator)
