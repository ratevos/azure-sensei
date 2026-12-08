# Copilot in Intune shows device information and helps troubleshoot - Microsoft Intune

> Source: https://learn.microsoft.com/en-us/intune/copilot/troubleshoot-devices  
> Microsoft doc last updated: 2026-05-26


Microsoft Security Copilot is a generative-AI security analysis tool that can help your organization get information quickly. Copilot is [built into Microsoft Intune](https://learn.microsoft.com/en-us/intune/copilot). It can help IT admins manage and troubleshoot devices.

Copilot uses your Intune data. Admins can only access the data that they have permissions to, which includes the [role based access control (RBAC) roles](https://learn.microsoft.com/en-us/intune/fundamentals/role-based-access-control/overview) and [scope tags](https://learn.microsoft.com/en-us/intune/fundamentals/role-based-access-control/scope-tags) assigned to them. For more information, see [Copilot in Intune FAQ](https://learn.microsoft.com/en-us/intune/copilot/faq).

With Copilot in Intune, you can:

- Get more information about a specific device, including installed apps, group membership, and more.
- Compare devices to see the similarities and differences between them, like the compliance policies, hardware, and device configurations assigned to both devices.
- Use the error analyzer prompt to enter an error code, get more information about the error, and get a possible resolution.

This article describes how to use Copilot to manage and troubleshoot device issues in Intune.

## Before you begin

To use Copilot in Intune, make sure Copilot is enabled. For more information, see:

- [Copilot in Intune](https://learn.microsoft.com/en-us/intune/copilot#before-you-begin)
- [Get started with Microsoft Security Copilot](https://learn.microsoft.com/en-us/en-us/copilot/security/get-started-security-copilot)

## Use a suggested prompt

To troubleshoot devices, you can use Copilot Chat to get more information about a device. For example, you can get a list of installed apps, compare devices, and get information about an error code.

The prompts include:

- Summarize this device.
- Analyze an error code.
- Compare this device with another device.
- Show apps on this device.
- Show policies on this device.
- Show group memberships.
- Show the primary user of this device.

As you type your question in Copilot Chat, an intelligent search matches your request to available prompts built into Intune. These prompts are shown as suggestions that you can select. You can also ask questions about a Microsoft Surface device, or troubleshoot issues in a Windows 365 Cloud PC.

## Get details and troubleshoot a device

This section guides you through some Copilot prompts that you can use.

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).
2. Select **Devices** &gt; **All devices**.
3. Select **Copilot**:

    
4. Copilot Chat opens and shows some prompts that you can use that apply to all devices. Select a prompt to get more information. For example, select **Show me all non-compliant devices**:

    

    The results show all noncompliant devices in your organization, including the device name, device ID, and more.

Let's walk through some other prompts.

### Summarize a device

In your Copilot Chat session, enter `summarize` and select the **Summarize an Intune device** prompt.



When you submit the prompt, it asks for the device name or ID. The summary includes device-specific information, like the operating system, whether the device is registered in Microsoft Entra ID, malware counts, any noncompliant policies, group membership, and more.

### Compare devices

In your Copilot Chat session, enter `compare` and select the **Compare two Intune devices** prompt.



With this prompt, you can compare a working/healthy device with a non-working/unhealthy device. This comparison helps you identify the differences between the two devices and troubleshoot the nonworking device.

When you submit the prompt, it asks for the device names or IDs to compare:



The results show the differences and similarities between the two devices.

### Show policies assigned to this device

In the admin center, go to **Devices** &gt; **All devices** and select any device. In your Copilot Chat session, enter `show policies` and select the **Show me device configuration policies assigned to a device** prompt.



Select the type of policies to show for the device:



This prompt shows all the policies that are assigned to the device. Use this prompt to show configuration profiles, compliance policies, and app configuration policies.
