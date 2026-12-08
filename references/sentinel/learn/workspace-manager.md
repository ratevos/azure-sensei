# Manage multiple Microsoft Sentinel workspaces with workspace manager

> Source: https://learn.microsoft.com/en-us/azure/sentinel/workspace-manager  
> Microsoft doc last updated: unknown


Learn how to centrally manage multiple Microsoft Sentinel workspaces within one or more Azure tenants with workspace manager. This article takes you through provisioning and usage of workspace manager. Whether you're a global enterprise or a Managed Security Services Provider (MSSP), workspace manager helps you operate at scale efficiently.

Here are the active content types supported with workspace manager:

- Analytics rules
- Automation rules (excluding Playbooks)
- Parsers, Saved Searches and Functions
- Hunting queries
- Workbooks

Important

Support for workspace manager is currently in PREVIEW. The [Azure Preview Supplemental Terms](https://azure.microsoft.com/support/legal/preview-supplemental-terms/) include additional legal terms that apply to Azure features that are in beta, preview, or otherwise not yet released into general availability.

If you onboard Microsoft Sentinel to the Microsoft Defender portal, see [Microsoft Defender multitenant management](https://learn.microsoft.com/en-us/en-us/defender-xdr/mto-overview).

## Prerequisites

- You need at least two Microsoft Sentinel workspaces. One workspace to manage from and at least one other workspace to be managed.
- The [Microsoft Sentinel Contributor role assignment](https://learn.microsoft.com/en-us/en-us/azure/role-based-access-control/built-in-roles#microsoft-sentinel-contributor) is required on the central workspace (where workspace manager is enabled on), and on the member workspace(s) the contributor needs to manage. To learn more about roles in Microsoft Sentinel, see [Roles and permissions in Microsoft Sentinel](https://learn.microsoft.com/en-us/azure/sentinel/roles).
- Enable Azure Lighthouse if you're managing workspaces across multiple Microsoft Entra tenants. To learn more, see [Manage Microsoft Sentinel workspaces at scale](https://learn.microsoft.com/en-us/en-us/azure/lighthouse/how-to/manage-sentinel-workspaces).

## Workspace manager considerations

Configure a central workspace to be the environment where you consolidate content items and configurations to be published at scale to member workspaces. Create a new Microsoft Sentinel workspace or utilize an existing one to serve as the central workspace.

Depending on your scenario, consider these architectures:

- **Direct-link** is the least complex setup. Control all member workspaces with only one central workspace.
- **Co-Management** supports scenarios where more than one central workspace needs to manage a member workspace. For example, workspaces simultaneously managed by an in-house SOC team and an MSSP.
- **N-Tier** supports complex scenarios where a central workspace controls another central workspace. For example, a conglomerate that manages multiple subsidiaries, where each subsidiary also manages multiple workspaces.



## Enable workspace manager on the central workspace

Enable the central workspace once you have decided which Microsoft Sentinel workspace should be the workspace manager.

1. Navigate to the **Settings** blade in the parent workspace, and toggle **On** the workspace manager configuration setting to "Make this workspace a parent".
2. Once enabled, a new menu **Workspace manager (preview)** appears under **Configuration**.

    

## Onboard member workspaces

Member workspaces are the set of workspaces managed by workspace manager. Onboard some or all of the workspaces in the tenant, and across multiple tenants as well (if Azure Lighthouse is enabled).

1. Navigate to workspace manager and select "Add workspaces" 
2. Select the member workspace(s) you would like to onboard to workspace manager. 
3. Once successfully onboarded, the **Members** count increases and your member workspaces are reflected in the **Workspaces** tab. 

## Create a workspace manager group

Workspace manager groups allow you to organize workspaces together based on business groups, verticals, geography, etc. Use groups to pair content items relevant to the workspaces.

Tip

Make sure you have at least one active content item deployed in the central workspace. Having at least one active content item deployed allows you to select content items from the central workspace to be published in the member workspace(s) in the subsequent steps.

1. To create a group:

    - To add one workspace, select **Add** &gt; **Group**.
    - To add multiple workspaces, select the workspaces and **Add** &gt; **Group from selected**. 
2. On the **Create or update group** page, enter a **Name** and **Description** for the group. 
3. In the **Select workspaces** tab, select **Add** and select the member workspaces that you would like to add to the group.
4. In the **Select content** tab, you have 2 ways to add content items.

    - Method 1: Select the **Add** menu and choose **All content**. All active content currently deployed in the central workspace is added. This list is a point-in-time snapshot that selects only active content, not templates.
    - Method 2: Select the **Add** menu and choose **Content**. A **Select content** window opens to custom select the content added. 
5. Filter the content as needed before you **Review + create**.
6. Once created, the **Group count** increases and your groups are reflected in the **Groups tab**.

## Publish the group definition

After you create the group, the selected content items haven't been published to the member workspace(s) yet.

Note

The publish action will fail if the maximum publish operations are exceeded. Consider splitting up member workspaces into additional groups if you approach this limit.

1. Select the group &gt; **Publish content**.

    

    To bulk publish, multi-select the desired groups and select **Publish**. 
2. The **Last publish status** column updates to reflect **In progress**. 
3. If successful, the **Last publish status** updates to reflect **Succeeded**. The selected content items now exist in the member workspaces. 

    If just one content item fails to publish for the entire group, the **Last publish status** updates to reflect **Failed**.

### Troubleshooting

Each publish attempt has a link to help with troubleshooting if content items fail to publish.

1. Select the **Failed** hyperlink to open the job failure details window. A status for each content item and target workspace pair is displayed.
2. Filter the **Status** for failed item pairs.

    

Common reasons for failure include:

- Content items referenced in the group definition no longer exist at the time of publish (have been deleted).
- Permissions have changed at the time of publish. For example, the user is no longer a Microsoft Sentinel Contributor or doesn't have sufficient permissions on the member workspace anymore.
- A member workspace has been deleted.

### Known limitations

Be aware of the following limitations when using workspace manager:

- The maximum published operations per group is 2000. *Published operations* = (*member workspaces*) \* (*content items*).For example, if you have 10 member workspaces in a group and you publish 20 content items in that group,*published operations* = *10* \* *20* = *200*.
- Playbooks attributed or attached to analytics and automation rules aren't currently supported.
- Workbooks stored in bring-your-own-storage aren't currently supported.
- Workspace manager only manages content items published from the central workspace. It doesn't manage content created locally from member workspace(s).
- Currently, deleting content residing in member workspace(s) centrally via workspace manager isn't supported.

### Workspace manager API reference

- [Workspace Manager Assignment Jobs](https://learn.microsoft.com/en-us/en-us/rest/api/securityinsights/workspace-manager-assignment-jobs)
- [Workspace Manager Assignments](https://learn.microsoft.com/en-us/en-us/rest/api/securityinsights/workspace-manager-assignments)
- [Workspace Manager Configurations](https://learn.microsoft.com/en-us/en-us/rest/api/securityinsights/workspace-manager-configurations)
- [Workspace Manager Groups](https://learn.microsoft.com/en-us/en-us/rest/api/securityinsights/workspace-manager-groups)
- [Workspace Manager Members](https://learn.microsoft.com/en-us/en-us/rest/api/securityinsights/workspace-manager-members)
