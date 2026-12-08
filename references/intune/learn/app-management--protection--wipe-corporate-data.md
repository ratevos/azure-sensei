# How to Wipe Only Corporate Data From Apps - Microsoft Intune

> Source: https://learn.microsoft.com/en-us/intune/app-management/protection/wipe-corporate-data  
> Microsoft doc last updated: 2026-11-16


When a device is lost or stolen, or if the employee leaves your company, you want to make sure company app data is removed from the device. You might not want to remove personal data on the device, especially if the device is an employee-owned device.

Note

The iOS/iPadOS, Android, and Windows platforms are the only platforms currently supported for wiping corporate data from Intune managed apps. Intune managed apps are applications that include the Intune App SDK, and have at least one enabled and licensed user account in your organization. You must deploy Application Protection Policies to enable app selective wipe on Android and iOS.

Note

For iOS 16 and later devices, the *Device Name* value for all selective wipe actions and status is a generic device name. For more information, see [Apple Developer documentation](https://developer.apple.com/documentation/uikit/uidevice/1620015-name).

To selectively remove company app data, create a wipe request by using the steps in this article. After the request is finished, the next time the app runs on the device, company data is removed from the app.

You can also configure a selective wipe of your company data as a new action when the conditions of Application Protection Policies Access settings aren't met. This feature helps you automatically protect and remove sensitive company data from applications based on preconfigured criteria.

Important

Contacts synced directly from the app to the native address book are removed. Any contacts synced from the native address book to another external source can't be wiped. Currently, this condition only applies to the Microsoft Outlook app.

## Create a device based wipe request

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).
2. Select **Apps** &gt; **App selective wipe** &gt; **Create wipe request**.

    The **Create wipe request** pane is displayed.
3. Select **Select user**, choose the user whose app data you want to wipe, and choose **Select** at the bottom of the **Select user** pane.

    
4. Select **Select the device**, choose the device, and select **Select** at the bottom of the **Select Device** pane.

    
5. Select **Create** to make a wipe request.

The service creates and tracks a separate wipe request for each protected app on the device, and the user associated with the wipe request.



## Create a user based wipe request

When you add a user to the User-level wipe, you automatically send wipe commands to all apps on all the user's devices. The user continues to get wipe commands at every check-in from all devices. To re-enable a user, you must remove them from the list.

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).
2. Select **Apps** &gt; **App selective wipe** &gt; **User-Level Wipe**.
3. Select **Add**. The **Select user** pane displays.
4. Choose the user whose app data you want to wipe, and select **Select**.

## Monitor your wipe requests

You can view a summarized report that shows the overall status of the wipe request. It includes the number of pending requests and failures. Completed wipe request entries remain in the report for four days after completion. If a wipe request isn't marked as completed but remains in a pending state, the request stays in the report for a total number of days equal to the sum of the value of Offline grace period wipe data plus four days for the record to be deleted, which by default, is 94 days.

- On the **Apps** &gt; **App selective wipe** pane, you can see the list of your requests grouped by users. Because the system creates a wipe request for each protected app running on the device, you might see multiple requests for a user. The status indicates whether a wipe request is **pending**, **failed**, or **successful**.

    

You can see the device name and its device type, which can be helpful when reading the reports.

Important

The user must open the app for the wipe to occur. The wipe can take up to 30 minutes after the request was made.

## Delete a device wipe request

Wipes with pending status are displayed until you manually delete them. To manually delete a wipe request:

1. Go to the **Client Apps - App selective wipe** pane.
2. From the list, right-click on the wipe request you want to delete, then choose **Delete wipe request**.

    
3. You're prompted to confirm the deletion. Choose **Yes** or **No**, then select **OK**.

## Delete a user wipe request

User wipe requests remain in the list until an administrator removes them. To remove a user from the list:

1. On the **Client Apps - App selective wipe** pane, select **User-Level Wipe**.
2. In the list, right-click the user you want to delete, and then select **Delete**.
