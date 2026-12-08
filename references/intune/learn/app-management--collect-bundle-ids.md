# Get App Bundle ID - Microsoft Intune

> Source: https://learn.microsoft.com/en-us/intune/app-management/collect-bundle-ids  
> Microsoft doc last updated: 2024-04-30


When you add an app to Intune or use the built-in apps, the bundle ID of the app is also added. This bundle ID identifies the app, and you can use the bundle ID in your policies.

For example, you can use the bundle ID in an Intune device configuration profile to allow or block specific apps.

Applies to:

- Android
- iOS/iPadOS
- macOS
- Windows

This article lists the steps to get the app bundle IDs using the Intune admin center.

## Get the app bundle ID

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).
2. Select **Apps** &gt; **All Apps**.
3. Select **Columns**.

    
4. In the list, select **App identifier** &gt; **Apply**.

    
5. The **App identifier** column shows the bundle ID of the app.
