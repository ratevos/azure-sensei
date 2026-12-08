# Create a Windows Health Monitoring profile in Microsoft Intune - Microsoft Intune

> Source: https://learn.microsoft.com/en-us/intune/device-configuration/templates/configure-health-monitoring-windows  
> Microsoft doc last updated: 2025-02-19


Microsoft can collect event data, and provide recommendations to improve performance on your Windows devices. [Endpoint analytics](https://learn.microsoft.com/en-us/intune/endpoint-analytics) analyzes this data, and can recommend software, help improve startup performance, and fix common support issues.

In Intune, you can create a Windows Health Monitoring device configuration profile to enable this data collection, and then deploy this profile to your devices.

To help optimize your Windows devices, use this profile as part of your mobile device management (MDM) solution.

This feature applies to:

- Windows devices enrolled in Intune

This article shows you how to create the profile, and enable the monitoring.

## Before you begin

- Endpoint Analytics has its own prerequisites. For more information, including enrollment requirements, see [Endpoint Analytics Overview](https://learn.microsoft.com/en-us/intune/endpoint-analytics).
- If you use co-management, then to use this profile, the Device Configuration workload must be in Intune. For more information on these features, go to [What is co-management?](https://learn.microsoft.com/en-us/intune/configmgr/comanage/overview) and [Switch Configuration Manager workloads to Intune](https://learn.microsoft.com/en-us/intune/configmgr/comanage/how-to-switch-workloads).
- Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) with an account that has the **[Policy and Profile Manager](https://learn.microsoft.com/en-us/intune/fundamentals/role-based-access-control/ref-built-in-roles#policy-and-profile-manager)** built-in role. For more information on the built-in roles, go to [Role-based access control for Microsoft Intune](https://learn.microsoft.com/en-us/intune/fundamentals/role-based-access-control/overview).

## Create the profile

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).
2. Select **Devices** &gt; **Manage devices** &gt; **Configuration** &gt; **Create** &gt; **New policy**.
3. Enter the following properties:

    - **Platform**: Select **Windows 10 and later**.
    - **Profile type**: Select **Templates** &gt; **Windows health monitoring**.

    Note

    If you don't see **Windows health monitoring** in the list, then:

    1. Go to **Reports** &gt; **Endpoint Analytics** &gt; **Settings**.
    2. Select **Intune data collection policy**.
4. Select **Create**.
5. In **Basics**, enter the following properties:

    - **Name**: Enter a descriptive name for the profile. Name your policies so you can easily identify them later. For example, a good profile name is **Windows devices: Windows Health Monitoring profile**.
    - **Description**: Enter a description for the profile. This setting is optional, but recommended.
6. Select **Next**.
7. In **Configuration settings**, configure the following settings:

    - **Health monitoring**: This setting turns on health monitoring to track events. Your options:

        - **Not configured**: Intune doesn't change or update this setting.
        - **Enable**: Event information is collected from the devices, and sent to Microsoft for analytics and insights.
        - **Disable**: Event information isn't collected from the devices.

        [DeviceHealthMonitoring/AllowDeviceHealthMonitoring CSP](https://learn.microsoft.com/en-us/en-us/windows/client-management/mdm/policy-csp-devicehealthmonitoring#allowdevicehealthmonitoring)
    - **Scope**: Choose the event information you want collected and evaluated. Your option:

        - **Endpoint analytics**

        [DeviceHealthMonitoring/ConfigDeviceHealthMonitoringScope CSP](https://learn.microsoft.com/en-us/en-us/windows/client-management/mdm/policy-csp-devicehealthmonitoring#configdevicehealthmonitoringscope)
8. Select **Next**.
9. In **Assignments**, select the devices or device groups that will receive your profile. For more information on assigning profiles, go to [Assign user and device profiles](https://learn.microsoft.com/en-us/intune/device-configuration/assign-device-profile).

    Select **Next**.
10. In **Applicability Rules**, use the **Rule**, **Property**, and **Value** options to define how this profile applies within assigned groups. Intune applies the profile to devices that meet the rules you enter. For more information about applicability rules, go to [Applicability rules](https://learn.microsoft.com/en-us/intune/device-configuration/create-device-profile#applicability-rules).

    Select **Next**.
11. In **Review + create**, review your settings. When you select **Create**, your changes are saved, and the profile is assigned. The policy is also shown in the profiles list.

The next time each device checks in, the policy is applied.
