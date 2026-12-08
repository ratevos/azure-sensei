# Create an ISOC workspace in the Microsoft Defender portal - Microsoft Defender XDR

> Source: https://learn.microsoft.com/en-us/defender-xdr/onboard-isoc-workspace  
> Microsoft doc last updated: 2026-10-26


Use this procedure to create an Integrated Security Operations Center (ISOC) workspace in the Microsoft Defender portal for capabilities that require a workspace.

Before you begin, review the eligibility and workspace requirements in [ISOC in Microsoft Defender](https://learn.microsoft.com/en-us/defender-xdr/isoc-overview).

An ISOC workspace follows the same data residency and retention behavior as an Azure Log Analytics workspace. For more information, see:

- [Geographical availability and data residency in Microsoft Sentinel](https://learn.microsoft.com/en-us/en-us/azure/sentinel/geographical-availability-data-residency#data-storage-location).
- [Manage data retention in a Log Analytics workspace](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/logs/data-retention-configure#configure-the-default-analytics-retention-period-of-analytics-tables).

## Prerequisites

Before you begin, make sure the following requirements are met:

- Your tenant is [eligible for ISOC](https://learn.microsoft.com/en-us/defender-xdr/isoc-overview).
- You have an active Azure subscription.
- You have the **Security Administrator** role in Microsoft Entra ID.
- You have one of the following permission configurations on the Azure subscription:
    - Unconditional **Owner**.
    - **User Access Administrator** and **Microsoft Sentinel Contributor**.

## Create an ISOC workspace

1. Sign in to the [Microsoft Defender portal](https://security.microsoft.com/).
2. Go to **Setup & configuration** &gt; **Settings** &gt; **Microsoft Sentinel** &gt; **SIEM workspaces**.
3. Select **+ Create workspace**.
4. In **Subscriptions**, select the Azure subscription where you want to create the workspace.

    

    The portal checks whether you have the required permissions on the selected subscription.
5. After the permissions check succeeds, review the workspace details.

    The setup provides values for the resource group, workspace, and region.
6. To change the workspace configuration, select the edit icon next to **Workspace details**.
7. Update the resource group, workspace name, region, or tags as needed.
8. Select **Connect**.

The Defender portal creates the required Azure resources and connects the new workspace to the Defender portal.

Provisioning can take several minutes. During provisioning, the setup shows the following states:

- **Creating resources** - The required Azure resources are being deployed.
- **Connecting the workspace** - The newly created workspace is being connected to the Defender portal.

When provisioning is complete, a confirmation dialog appears and the workspace is listed on the **SIEM workspaces** page.
