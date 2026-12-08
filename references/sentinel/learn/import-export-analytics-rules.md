# Import and export Microsoft Sentinel analytics rules

> Source: https://learn.microsoft.com/en-us/azure/sentinel/import-export-analytics-rules  
> Microsoft doc last updated: unknown


Important

[**Custom detections**](https://learn.microsoft.com/en-us/en-us/defender-xdr/custom-detections-overview?toc=/azure/sentinel/TOC.json&amp;bc=/azure/sentinel/breadcrumb/toc.json) is now the best way to create new rules across Microsoft Sentinel SIEM Microsoft Defender XDR. With custom detections, you can reduce ingestion costs, get unlimited real-time detections, and benefit from seamless integration with Defender XDR data, functions, and remediation actions with automatic entity mapping. For more information, read [Custom detections are now the unified experience for creating detections in Microsoft Defender XDR](https://techcommunity.microsoft.com/blog/microsoftthreatprotectionblog/custom-detections-are-now-the-unified-experience-for-creating-detections-in-micr/4463875).

Important

Exporting and importing rules is in **PREVIEW**. See the [Supplemental Terms of Use for Microsoft Azure Previews](https://azure.microsoft.com/support/legal/preview-supplemental-terms/) for additional legal terms that apply to Azure features that are in beta, preview, or otherwise not yet released into general availability.

This article shows you how to export Microsoft Sentinel analytics rules to Azure Resource Manager (ARM) template JSON files and import rules from those files into other workspaces or tenants. Use this feature to manage your analytics rules as code, enabling version control and consistent deployment across environments.

## How ARM template export and import works for analytics rules

You can now export your analytics rules to Azure Resource Manager (ARM) template files, and import rules from these files, as part of managing and controlling your Microsoft Sentinel deployments as code. The export action will create a JSON file (named *Azure\_Sentinel\_analytic\_rule.json*) in your browser's downloads location, that you can then rename, move, and otherwise handle like any other file.

The exported JSON file is workspace-independent, so it can be imported to other workspaces and even other tenants. As code, it can also be version-controlled, updated, and deployed in a managed CI/CD framework.

The file includes all the parameters defined in the analytics rule, so for **Scheduled** rules it includes the underlying query and its accompanying scheduling settings, the severity, incident creation, event- and alert-grouping settings, assigned MITRE ATT&CK tactics, and more. Any type of analytics rule - not just **Scheduled** - can be exported to a JSON file.

## Export analytics rules to ARM templates

Perform the following steps to export an analytics rule to an ARM template file:

1. From the Microsoft Sentinel navigation menu, select **Analytics**.
2. Select the rule you want to export and click **Export** from the bar at the top of the screen.

    

    Note

    - You can select multiple analytics rules at once for export by marking the check boxes next to the rules and clicking **Export** at the end.
    - You can export all the rules on a single page of the display grid at once, by marking the check box in the header row (next to **SEVERITY**) before clicking **Export**. You can't export more than one page's worth of rules at a time, though.
    - Be aware that in this scenario, a single file (named *Azure\_Sentinel\_analytic\_**rules**.json*) will be created, and will contain JSON code for all the exported rules.

## Import analytics rules from ARM templates

Perform the following steps to import an analytics rule from an ARM template file:

1. Have an analytics rule ARM template JSON file ready.
2. From the Microsoft Sentinel navigation menu, select **Analytics**.
3. Click **Import** from the bar at the top of the screen. In the resulting dialog box, navigate to and select the JSON file representing the rule you want to import, and select **Open**.

    

    Note

    You can import **up to 50** analytics rules from a single ARM template file.
