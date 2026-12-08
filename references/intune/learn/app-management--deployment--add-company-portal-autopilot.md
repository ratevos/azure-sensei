# Add and assign the Windows Company Portal app for Intune managed devices - Microsoft Intune

> Source: https://learn.microsoft.com/en-us/intune/app-management/deployment/add-company-portal-autopilot  
> Microsoft doc last updated: 2025-01-06


To manage devices and install apps, your users can optionally use the Company Portal app. You can assign the Windows Company Portal app directly from Intune using [Microsoft Store app (new)](https://learn.microsoft.com/en-us/intune/app-management/deployment/add-microsoft-store) apps.

## Prerequisites

You can choose to install the **Company Portal** app using the steps below. The Company Portal app will be installed in device context (also known as system-context) when assigned to the Windows Autopilot group and will be installed on the device before the user logs in.

## Create and Assign the Company Portal app

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) with your admin account.
2. Select **Apps** &gt; **All Apps** &gt; **Create**.
3. In **Select app type** pane, select **Microsoft Store app (new)** under the **Store app** section.
4. Choose **Select** at the bottom of the page to begin creating an app from the Microsoft Store.
5. Select **Search the Microsoft Store app (new)**.
6. Enter the text **Company Portal**, select **Company Portal**, then choose **Select** at the bottom of the page.
7. Change **Install behavior** to **System**, then select **Next**.
8. Select scope tags as necessary, then select **Next**.
9. To [Assign](https://learn.microsoft.com/en-us/intune/app-management/deployment/assign-groups) the Company Portal app as a required app to your selected device groups, select &gt; **Add Group** (below **Required**) and then select a device group to assign the app. After you've created all the necessary assignments, select **Next**.
10. Review your settings and select **Create**.
