# Go to the Action center to view and approve your automated investigation and remediation tasks - Microsoft Defender XDR

> Source: https://learn.microsoft.com/en-us/defender-xdr/m365d-action-center  
> Microsoft doc last updated: unknown


Important

As of September 1, 2026, automated Investigation and Response (AIR) will no longer run as a separate investigation experience or be available for manual triggering in Microsoft Defender for Endpoint alerts and remediations.

- AIR detection and response capabilities for Defender for Endpoint are already included in Microsoft Defender for Endpoint's default antivirus protection stack and run automatically. For on-demand investigations, run a full antivirus scan as needed.
- This change applies only to Microsoft Defender for Endpoint. AIR capabilities for Defender for Office 365 remain available.

The Action center provides a "single pane of glass" experience for incident and alert tasks such as:

- Approving pending remediation actions.
- Viewing an audit log of already approved remediation actions.
- Reviewing completed remediation actions.

Because the Action center provides a comprehensive view of Microsoft Defender XDR at work, your security operations team can operate more effectively and efficiently.

## How the unified Action center works

The unified Action center ([Action center](https://security.microsoft.com/action-center)) lists pending and completed remediation actions for your devices, email & collaboration content, and identities in one location.



The unified Action center brings together remediation actions across Microsoft Defender for Endpoint and Microsoft Defender for Office 365. It defines a common language for all remediation actions and provides a unified investigation experience. Your security operations team has a "single pane of glass" experience to view and manage remediation actions.

You can use the unified Action center if you have appropriate permissions and one or more of the following subscriptions:

- [Microsoft Defender for Endpoint](https://learn.microsoft.com/en-us/en-us/defender-endpoint/microsoft-defender-endpoint)
- [Microsoft Defender for Office 365](https://learn.microsoft.com/en-us/en-us/defender-office-365/mdo-about)
- [Microsoft Defender XDR](https://learn.microsoft.com/en-us/defender-xdr/microsoft-365-defender)

Tip

To learn more, see [Microsoft Defender XDR prerequisites](https://learn.microsoft.com/en-us/defender-xdr/prerequisites).

You can navigate to the list of actions pending approval in two different ways:

- Go to the [Action center in the Microsoft Defender portal](https://security.microsoft.com/action-center); or
- In the [Microsoft Defender portal](https://security.microsoft.com) homepage, in the Automated investigation & response card, select **View pending actions**.

## Use the Action center

Use the following steps to open and work with the Action center:

1. Go to [Microsoft Defender portal](https://go.microsoft.com/fwlink/p/?linkid=2077139) and sign in.
2. In the navigation pane under **Actions and submissions**, choose **Action center**. Or, in the Automated investigation & response card in the homepage, select **View pending actions**.
3. Use the **Pending actions** and **History** tabs. The following table summarizes what you'll see on each tab:

    | Tab | Description |
    | --- | --- |
    | **Pending** | Displays a list of actions that require attention. You can approve or reject actions one at a time, or select multiple actions if they have the same type of action (like Quarantine file).  Make sure to review and approve (or reject) pending actions as soon as possible so that your automated investigations can complete in a timely manner. |
    | **History** | Serves as an audit log for actions that were taken, such as:<br>    - Remediation actions that were taken as a result of automated investigations<br>    - Remediation actions that were taken on suspicious or malicious email messages, files, or URLs<br>    - Remediation actions that were approved by your security operations team<br>    - Commands that were run and remediation actions that were applied during Live Response sessions<br>    - Remediation actions that were taken by your antivirus protection<br><br> Provides a way to undo certain actions (see [Undo completed actions](https://learn.microsoft.com/en-us/defender-xdr/m365d-autoir-actions#undo-completed-actions)). |
4. You can customize, sort, filter, and export data in the Action center.

    

    - Select a column heading to sort items in ascending or descending order.
    - Use the time period filter to view data for the past day, week, 30 days, or 6 months.
    - Choose the columns that you want to view.
    - Specify how many items to include on each page of data.
    - Use filters to view just the items you want to see.
    - Select **Export** to export results to a .csv file.

## Actions tracked in the Action center

All actions, whether they're pending approval or were already taken, are tracked in the Action center. Available actions include the following:

- Collect investigation package
- Isolate device (this action can be undone)
- Offboard machine
- Release code execution
- Release from quarantine
- Request sample
- Restrict code execution (this action can be undone)
- Run antivirus scan
- Stop and quarantine
- Contain devices from the network

In addition to remediation actions that are taken automatically as a result of [automated investigations](https://learn.microsoft.com/en-us/defender-xdr/m365d-autoir), the Action center also tracks actions your security team has taken to address detected threats, and actions that were taken as a result of threat protection features in Microsoft Defender XDR. For more information about automatic and manual remediation actions, see [Remediation actions](https://learn.microsoft.com/en-us/defender-xdr/m365d-remediation-actions).

## View action source details

The Action center includes an **Action source** column that tells you where each action came from. The following table describes possible **Action source** values:

| Action source value | Description |
| --- | --- |
| **Manual device action** | A manual action taken on a device. Examples include [device isolation](https://learn.microsoft.com/en-us/en-us/defender-endpoint/respond-machine-alerts#isolate-devices-from-the-network) or [file quarantine](https://learn.microsoft.com/en-us/en-us/defender-endpoint/respond-file-alerts#stop-and-quarantine-files). |
| **Manual email action** | A manual action taken on email. An example includes soft-deleting email messages or [remediating an email message](https://learn.microsoft.com/en-us/en-us/defender-office-365/remediate-malicious-email-delivered-office-365). |
| **Automated device action** | An automated action taken on an entity, such as a file or process. Examples of automated actions include sending a file to quarantine, stopping a process, and removing a registry key. (See [Remediation actions in Microsoft Defender for Endpoint](https://learn.microsoft.com/en-us/en-us/defender-endpoint/manage-auto-investigation#remediation-actions).) |
| **Automated email action** | An automated action taken on email content, such as an email message, attachment, or URL. Examples of automated actions include soft-deleting email messages, blocking URLs, and turning off external mail forwarding. (See [Remediation actions in Microsoft Defender for Office 365](https://learn.microsoft.com/en-us/en-us/defender-office-365/air-remediation-actions).) |
| **Advanced hunting action** | Actions taken on devices or email with [advanced hunting](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-overview). |
| **Explorer action** | Actions taken on email content with [Explorer](https://learn.microsoft.com/en-us/en-us/defender-office-365/threat-explorer-real-time-detections-about). |
| **Manual live response action** | Actions taken on a device with [live response](https://learn.microsoft.com/en-us/en-us/defender-endpoint/live-response). Examples include deleting a file, stopping a process, and removing a scheduled task. |
| **Live response action** | Actions taken on a device with [Microsoft Defender for Endpoint APIs](https://learn.microsoft.com/en-us/en-us/defender-endpoint/api/management-apis#microsoft-defender-for-endpoint-apis). Examples of actions include isolating a device, running an antivirus scan, and getting information about a file. |

## Required permissions for Action center tasks

To perform tasks, such as approving or rejecting pending actions in the Action center, you need specific permissions. You have the following options:

- [Microsoft Entra permissions](https://learn.microsoft.com/en-us/en-us/entra/identity/role-based-access-control/manage-roles-portal): Membership in the following Microsoft Entra roles gives users the required permissions *and* permissions for other features in Microsoft 365:

    - *Microsoft Defender for Endpoint remediation (devices)*: Membership in the **Security Administrator** role.
    - *Microsoft Defender for Office 365 remediation (Office content and email)*:

        - Membership in the **Security Administrator** role.

        *and*

        - Membership in a role group in [Email & collaboration permissions](https://learn.microsoft.com/en-us/en-us/defender-office-365/mdo-portal-permissions) with the **Search and Purge** role assigned. By default, this role is assigned only to the **Data Investigator** and **Organization Management** role groups in Email & collaboration permissions. You can add users to those role groups, or you can [create a new role group in Email & collaboration permissions](https://learn.microsoft.com/en-us/en-us/defender-office-365/mdo-portal-permissions#create-email--collaboration-role-groups-in-the-microsoft-defender-portal) with the **Search and Purge** role assigned, and add the users to the custom role group.
- [Email & collaboration permissions in the Microsoft Defender portal](https://learn.microsoft.com/en-us/en-us/defender-office-365/mdo-portal-permissions):

    - *Microsoft Defender for Office 365 remediation (Office content and email)*:

        - Membership in the **Security Administrator** role group

        *and*

        - Membership in a role group in [Email & collaboration permissions](https://learn.microsoft.com/en-us/en-us/defender-office-365/mdo-portal-permissions) with the **Search and Purge** role assigned. By default, this role is assigned only to the **Data Investigator** and **Organization Management** role groups in Email & collaboration permissions. You can add users to those role groups, or you can [create a new role group in Email & collaboration permissions](https://learn.microsoft.com/en-us/en-us/defender-office-365/mdo-portal-permissions#create-email--collaboration-role-groups-in-the-microsoft-defender-portal) with the **Search and Purge** role assigned, and add the users to the custom role group.
- [Microsoft Defender XDR Unified role based access control (URBAC)](https://learn.microsoft.com/en-us/defender-xdr/manage-rbac)

    - *Microsoft Defender for Endpoint remediation*: **Security operations \ Security data \ Response (manage)**.
    - *Microsoft Defender for Office 365 remediation* (Office content and email, if **Email & collaboration** &gt; **Defender for Office 365** permissions is **Active**. Affects the Defender portal only, not PowerShell):
        - *Read access for email and Teams message headers*: **Security operations/Raw data (email & collaboration)/Email & collaboration metadata (read)**.
        - *Remediate malicious email*: **Security operations/Security data/Email & collaboration advanced actions (manage)**.

    Tip

    Membership in the **Security Administrator** role group Email & collaboration permissions doesn't grant access to the Action center or Microsoft Defender XDR capabilities. For those, you need to be a member of the **Security Administrator** role in [Microsoft Entra permissions](https://learn.microsoft.com/en-us/en-us/entra/identity/role-based-access-control/manage-roles-portal).
- [Defender for Endpoint permissions](https://learn.microsoft.com/en-us/en-us/defender-endpoint/rbac):

    - *Microsoft Defender for Endpoint remediation (devices)*: Membership in the **Active remediation actions** role.
