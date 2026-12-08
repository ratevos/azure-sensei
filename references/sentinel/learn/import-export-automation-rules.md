# Import and export Microsoft Sentinel automation rules

> Source: https://learn.microsoft.com/en-us/azure/sentinel/import-export-automation-rules  
> Microsoft doc last updated: unknown


Manage your Microsoft Sentinel automation rules as code! You can now export your automation rules to Azure Resource Manager (ARM) template files, and import rules from these files, as part of your program to manage and control your Microsoft Sentinel deployments as code. The export action creates a JSON file in your browser's downloads location. You can then rename, move, and otherwise handle the file like any other file.

The exported JSON file is workspace-independent, so it can be imported to other workspaces and even other tenants. As code, it can also be version-controlled, updated, and deployed in a managed CI/CD framework.

The exported JSON file includes all the parameters defined in the automation rule. Rules of any trigger type can be exported to a JSON file.

This section explains how to export and import Microsoft Sentinel automation rules.

Important

After **March 31, 2027**, Microsoft Sentinel will no longer be supported in the Azure portal and will be available only in the Microsoft Defender portal. All customers using Microsoft Sentinel in the Azure portal will be [redirected to the Defender portal and will use Microsoft Sentinel in the Defender portal only](https://learn.microsoft.com/en-us/azure/sentinel/overview#microsoft-sentinel-in-the-azure-portal-retirement-timeline).

If you're still using Microsoft Sentinel in the Azure portal, we recommend that you start planning your [transition to the Defender portal](https://learn.microsoft.com/en-us/azure/sentinel/move-to-defender) to ensure a smooth transition and take full advantage of the [unified security operations experience offered by Microsoft Defender](https://learn.microsoft.com/en-us/en-us/defender-xdr/isoc-overview).

Note

To open the automation page in the [Microsoft Defender portal](https://security.microsoft.com/), use the path for your package:

- In Microsoft Sentinel in the Defender portal: **Microsoft Sentinel** &gt; **Configuration** &gt; **Automation**.
- In ISOC main navigation menu: **Automation**.

## Export automation rules to ARM templates

To export one or more automation rules to a JSON file, perform the following steps:

1. For Microsoft Sentinel in the [Azure portal](https://portal.azure.com), select **Automation** from the navigation menu.
2. Select the rule (or rules—see note) you want to export, and select **Export** from the bar at the top of the screen.

    

    Find the exported file in your Downloads folder. It has the same name as the automation rule, with a .json extension.

    Note

    - You can select multiple automation rules at once for export by marking the check boxes next to the rules and selecting **Export** at the end.
    - You can export all the rules on a single page of the display grid at once, by marking the check box in the header row before clicking **Export**. You can't export more than one page's worth of rules at a time, though.
    - When you export multiple rules at once, a single file (named *Azure\_Sentinel\_automation\_rules.json*) is created, and contains JSON code for all the exported rules.

## Import automation rules from ARM templates

To import automation rules from an ARM template JSON file, perform the following steps:

1. Have an automation rule ARM template JSON file ready.
2. For Microsoft Sentinel in the [Azure portal](https://portal.azure.com), select **Automation** from the navigation menu.
3. Select **Import** from the bar at the top of the screen. In the resulting dialog box, navigate to and select the JSON file representing the rule you want to import, and select **Open**.

    

    Note

    You can import **up to 50** automation rules from a single ARM template file.

## Troubleshooting

If you have any issues importing an exported automation rule, consult the troubleshooting table in this section.

| Behavior (with*error*) | Reason | Suggested action |
| --- | --- | --- |
| **Imported automation rule is disabled**-*and*-**The rule's *analytics rule* condition displays "Unknown rule"** | The rule contains a condition that refers to an analytics rule that doesn't exist in the target workspace. | 1. Export the referenced analytics rule from the original workspace and import it to the target one.<br>2. Edit the automation rule in the target workspace, choosing the now-present analytics rule from the drop-down.<br>3. Enable the automation rule. |
| **Imported automation rule is disabled**-*and*-**The rule's *custom details key* condition displays "Unknown custom details key"** | The rule contains a condition that refers to a [custom details key](https://learn.microsoft.com/en-us/azure/sentinel/surface-custom-details-in-alerts) that isn't defined in any analytics rules in the target workspace. | 1. Export the referenced analytics rule from the original workspace and import it to the target one.<br>2. Edit the automation rule in the target workspace, choosing the now-present analytics rule from the drop-down.<br>3. Enable the automation rule. |
| **Deployment failed in target workspace, with error message: "*Automation rules failed to deploy.*"**Deployment details contain the reasons listed in the **Reason** column for failure. | The playbook was moved.-*or*-The playbook was deleted.-*or*-The target workspace doesn't have access to the playbook. | Make sure the playbook exists, and that the target workspace has the right access to the resource group that contains the playbook. |
| **Deployment failed in target workspace, with error message: "*Automation rules failed to deploy.*"**Deployment details contain the reasons listed in the **Reason** column for failure. | The automation rule was past its defined expiration date when you imported it. | **If you want the rule to remain expired in its original workspace:**<br>1. Edit the JSON file that represents the exported automation rule.<br>2. Find the expiration date (that appears immediately after the string `"expirationTimeUtc":`) and replace it with a new expiration date (in the future).<br>3. Save the file and re-import it into the target workspace.<br><br>**If you want the rule to return to active status in its original workspace:**<br>1. Edit the automation rule in the original workspace and change its expiration date to a date in the future.<br>2. Export the rule again from the original workspace.<br>3. Import the newly exported version into the target workspace. |
| **Deployment failed in target workspace, with error message:"*The JSON file you attempted to import has an invalid format. Please check the file and try again.*"** | The imported file isn't a valid JSON file. | Check the file for problems and try again. For best results, export the original rule again to a new file, then try the import again. |
| **Deployment failed in target workspace, with error message:"*No resources found in the file. Please ensure the file contains deployment resources and try again.*"** | The list of resources under the "resources" key in the JSON file is empty. | Check the file for problems and try again. For best results, export the original rule again to a new file, then try the import again. |
