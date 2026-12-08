# Enroll a Windows device - Microsoft Intune

> Source: https://learn.microsoft.com/en-us/intune/device-enrollment/windows/quickstart-first-device  
> Microsoft doc last updated: 2026-01-20


Enrollment ensures that all devices trying to access data within your organization are secure and compliant with your policies and requirements. Upon enrollment, the device gets access to resources like work email, files, VPN, and Wi-Fi. Employees and students who want remote access to work or school resources can also enroll their devices into Microsoft Intune.

This article is [part of an Evaluate and Try series](https://learn.microsoft.com/en-us/intune/fundamentals/try-overview) that helps you evaluate Microsoft Intune's capabilities.

In this article, you:

- Try out the device user experience by enrolling a device running Windows into Microsoft Intune.
- Try out the admin user experience by verifying the enrollment in the Microsoft Intune admin center.

## Prerequisites

**Licensing requirements**

> 
> - A Microsoft Intune subscription. [Sign up for a free trial account](https://learn.microsoft.com/en-us/intune/fundamentals/free-trial-sign-up).
> 

**Roles requirements**

> 
> Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) with the following role:
> 
> - Built-in **[Intune Administrator](https://learn.microsoft.com/en-us/en-us/entra/identity/role-based-access-control/permissions-reference#intune-administrator)** Microsoft Entra role
> 

**Device configuration requirements**

> 
> To complete this step, you must:
> 
> - Complete the evaluation step for [setting up automatic enrollment in Intune](https://learn.microsoft.com/en-us/intune/device-enrollment/windows/quickstart-automatic-mdm).
> - Be using a [supported Windows version](https://learn.microsoft.com/en-us/intune/fundamentals/ref-supported-platforms).
> 

## Enroll device

These steps guide you through using the Settings app on a Windows device to enroll the device into Intune.

1. On the device, open the Settings app, and select **Accounts**.
2. Select **Access work or school**.
3. Select **Connect** to add a work or school account.

    
4. Enter the username and password for your work account. If you followed the [create a user and assign a license](https://learn.microsoft.com/en-us/intune/fundamentals/tenant-administration/quickstart-create-user) evaluation step, you can use the user account that you created.
5. Wait for your device to finish registering. When you see the **You're all set!** screen, select **Done**. Your work account should now be visible under **Accounts**.

    

    If you followed the previous steps, but still can't access your work or school email account and files, see [Troubleshoot Windows device access](https://learn.microsoft.com/en-us/intune/user-help/troubleshooting/troubleshoot-device-access-windows).

When the device is enrolled in Intune, it starts to receive the Intune policies you create. [Common questions, answers, and scenarios with policies and profiles in Microsoft Intune](https://learn.microsoft.com/en-us/intune/device-configuration/troubleshoot-device-profiles) provides more information about how policies and profiles work in Intune.

## Confirm device enrollment

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).
2. Select **Devices** &gt; **All devices** to view the enrolled devices in Intune.
3. Verify that you have an additional device enrolled within Intune.

## Clean up resources

To unenroll the device, see [Remove your Windows device from management](https://learn.microsoft.com/en-us/intune/user-help/unenrollment/unenroll-windows).
