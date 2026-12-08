# Subscribe to Microsoft Defender Experts Hunting - Microsoft Defender XDR

> Source: https://learn.microsoft.com/en-us/defender-xdr/defender-experts/defender-experts-hunting-onboarding  
> Microsoft doc last updated: unknown


**Applies to:**

- [Microsoft Defender](https://learn.microsoft.com/en-us/defender-xdr/microsoft-365-defender)

To get started with the Microsoft Defender Experts Hunting service, onboard to the service, set up notification contacts, and configure Defender Experts Notifications.

## Onboard to Defender Experts Hunting

If you're new to Microsoft Defender and Defender Experts Hunting:

1. When you receive your welcome email, select **Log into Microsoft Defender**.
2. Sign in if you already have a Microsoft account. If you don't have a Microsoft account, create one.
3. The Microsoft Defender quick tour introduces you to the security suite, where the capabilities are, and how important they are. Select **Take a quick tour**.
4. Read the short descriptions about what the Microsoft Defender Experts service is and the capabilities it provides. Select **Next**. You see the welcome page:

    

## Tell us who to contact for important matters

Defender Experts Hunting lets you set up **Notification contacts**. These contacts are the individuals or groups within your organization that Microsoft needs to notify if there are critical incidents or service updates:

- **Incident notification contacts** – These contacts are persons or teams that Microsoft can notify for any critical incidents or hunting clarifications that require immediate response.

    You can designate the call priority of your incident notification contacts. In an event of a critical incident, Microsoft reaches out to the primary contact first by using the phone number you provided, and then the backup contact if needed.
- **Service review notification contacts** – These contacts are persons or teams that Microsoft can engage with for service updates, reports, and opportunities for feedback.

Set up your notification contacts in the setup wizard when you first onboard to the service, or from the Microsoft Defender portal navigation menu by going to **System** &gt; **Settings** &gt; **Defender Experts** &gt; **Notification contacts**.

## Receive Defender Experts notifications

The Defender Experts Notifications service includes:

- Threat monitoring and analysis, reducing dwell time and the risk to your business
- Hunter-trained artificial intelligence to discover and target both known attacks and emerging threats
- Identification of the most pertinent risks, helping SOCs maximize their effectiveness
- Help in scoping compromises and as much context as can be quickly delivered to enable a swift SOC response

The following screenshot shows a sample Defender Experts Notification:



### Where to find Defender Experts Notifications

You can receive Defender Experts Notifications from Defender Experts through the following channels:

- The Defender portal's [Incidents](https://security.microsoft.com/incidents) page
- The Defender portal's [Alerts](https://security.microsoft.com/alerts) page
- OData alerting [Get alerts API](https://learn.microsoft.com/en-us/en-us/defender-endpoint/api/get-alerts) and [SIEM integration REST API](https://learn.microsoft.com/en-us/en-us/defender-endpoint/configure-siem)
- [DeviceAlertEvents](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-migrate-from-mde#map-devicealertevents-table) table in Advanced hunting
- Your email if you [configure an email notifications rule](https://learn.microsoft.com/en-us/defender-xdr/defender-experts/defender-experts-hunting-onboarding#set-up-defender-experts-email-notifications)
- Your Microsoft Teams if you set up Defender Experts Teams notifications

### Filter to view just the Defender Experts Notifications

You can filter your incidents and alerts if you want to only see the Defender Experts Notifications among the many alerts. To filter incidents and alerts to show only Defender Experts Notifications:

1. On the navigation menu, go to **Incidents & alerts** &gt; **Incidents** &gt; select the  icon.
2. Scroll down to **Service/detection sources** then select the **Microsoft Defender Experts** checkboxes under *Microsoft Defender for Endpoint* and *Microsoft Defender*.
3. Select **Apply**.

### Set up Defender Experts email notifications

You can set up Microsoft Defender to notify you or your staff by using an email about new incidents or updates to existing incidents, including those observed by Microsoft Defender Experts. [Learn more about getting incident notifications by email](https://learn.microsoft.com/en-us/defender-xdr/m365d-notifications-incidents).

1. In the Microsoft Defender navigation pane, select **Settings** &gt; **Microsoft Defender** &gt; **Email notifications** &gt; **Incidents**.
2. Update your existing email notification rules or create a new one. For more information, see [Auditing](https://learn.microsoft.com/en-us/defender-xdr/defender-experts/defender-experts-mdr-auditing).
3. On the rule's **Notification settings**page, make sure to configure the following values:
    - **Source** – Choose **Microsoft Defender Experts** under **Microsoft Defender** and **Microsoft Defender for Endpoint**.
    - **Alert severity** – Choose the alert severities that trigger an incident notification. For example, if you only want to be informed about high-severity incidents, select High.

### Set up Defender Experts Teams notifications

You can use Microsoft Teams, in addition to email, to receive Defender Experts Notifications.

Important

To set up Teams notifications, you must have a **Security Administrator** role or higher, and a Microsoft Teams license.

When Teams notifications are enabled:

- A dedicated Defender Experts team and a **Hunting notifications** channel are automatically created.
- Notifications are posted directly into the channel.
- Incident updates appear as replies in the same thread.
- Each notification includes the incident title, incident ID, and a direct link to the Defender portal.

Note

Teams notifications are a one-way notification experience. Defender Experts have access to messages in the channel but don't monitor or respond to messages posted there. To communicate with Defender Experts, use **Ask Defender Experts** in the Defender portal.

**To set up Teams notifications:**

1. In the Microsoft Defender portal, go to **Settings** &gt; **Defender Experts**.
2. Select **Teams**.
3. Turn on **Notify me on Teams**.
4. Select **Save**. Any notification contacts you added during notification contact setup are also added automatically as members of the Teams channel.
5. To add additional SOC team members to the created channel, go to **Microsoft Teams** &gt; **Defender Experts team** &gt; **More options (...)** &gt; **Manage team** &gt; **Add member**.

After setup, the system creates the Defender Experts team and the **Hunting notifications** channel, and provides a link to open the Teams channel. A welcome message appears in Teams confirming the setup is complete.

Tip

If the setup fails, see [Configuring the Microsoft Defender Experts app in Teams](https://learn.microsoft.com/en-us/defender-xdr/defender-experts/defender-experts-teams-app-permissions) for troubleshooting guidance.

### Generate sample Defender Experts Notifications

You can generate a sample Defender Experts Notification to start experiencing the Defender Experts Hunting service without waiting for an actual critical activity in your environment. By generating a sample notification, you can also test any email notifications configured in the Microsoft Defender portal for this service. You can also test the configuration of playbooks (if configured for such notifications) and rules in your Security Information and Event Management (SIEM) environment.

A sample Defender Experts Notification appears in your **Incidents** page with the title *Defender Experts: Test Notification from Microsoft Defender Experts*. The notification's title, summary, and recommendations are placeholder text, while the other elements such as alerts are randomly generated from events present in your tenant and aren't actually impacted.



**To generate a sample notification:**

1. In your Microsoft Defender navigation pane, go to **Settings** &gt; **Defender Experts** and then select **Sample notifications**.
2. Select **Generate a sample notification**. A green status message appears, confirming that your sample notification is ready for review.
3. Under **Recently generated Defender Experts Notification**, select a link from the list to view its corresponding generated sample notification. The most recent sample appears at the top of the list. Selecting a link redirects you to the **Incidents** page.

    
