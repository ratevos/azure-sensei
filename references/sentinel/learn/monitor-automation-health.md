# Monitor the Health of your Microsoft Sentinel Automation Rules and Playbooks

> Source: https://learn.microsoft.com/en-us/azure/sentinel/monitor-automation-health  
> Microsoft doc last updated: unknown


To ensure proper functioning and performance of your security orchestration, automation, and response operations in your Microsoft Sentinel service, keep track of the health of your automation rules and playbooks by monitoring their execution logs.

Set up notifications of health events for relevant stakeholders, who can then take action. For example, define and send email or Microsoft Teams messages, create new tickets in your ticketing system, and so on.

This article describes how to use Microsoft Sentinel's health monitoring features to keep track of your automation rules and playbooks's health from within Microsoft Sentinel. For more information, see [Auditing and health monitoring in Microsoft Sentinel](https://learn.microsoft.com/en-us/azure/sentinel/health-audit).

## Use the SentinelHealth data table

To get automation health data from the *SentinelHealth* data table, first turn on the Microsoft Sentinel health feature for your workspace. For more information, see [Turn on health monitoring for Microsoft Sentinel](https://learn.microsoft.com/en-us/azure/sentinel/enable-monitoring).

Once the health feature is turned on, the *SentinelHealth* data table is created at the first success or failure event generated for your automation rules and playbooks.

### Understanding SentinelHealth table events

The following types of automation health events are logged in the *SentinelHealth* table:

- **Automation rule run**: Logged whenever an automation rule's conditions are met, causing it to run. Besides the fields in the basic *SentinelHealth* table, these events include [extended properties unique to the running of automation rules](https://learn.microsoft.com/en-us/azure/sentinel/health-table-reference#automation-rules), including a list of the playbooks called by the rule. The following sample query displays these events:

    ```kusto
    SentinelHealth
    | where OperationName == "Automation rule run"
    ```
- **Playbook was triggered**: Logged whenever a playbook is triggered on an incident manually from the portal or through the API. Besides the fields in the basic *SentinelHealth* table, these events include [extended properties unique to the manual triggering of playbooks](https://learn.microsoft.com/en-us/azure/sentinel/health-table-reference#playbooks). The following sample query displays these events:

    ```kusto
    SentinelHealth
    | where OperationName == "Playbook was triggered"
    ```

For more information, see [SentinelHealth table columns schema](https://learn.microsoft.com/en-us/azure/sentinel/health-table-reference#sentinelhealth-table-columns-schema).

### Statuses, errors and suggested steps

For the **Automation rule run** status, you might see the following statuses:

- **Success**: Rule executed successfully, triggering all actions.
- **Partial success**: Rule executed and triggered at least one action, but some actions failed.
- **Failure**: Automation rule didn't run any action due to one of the following reasons:

    - Conditions evaluation failed.
    - Conditions met, but the first action failed.

For the **Playbook was triggered** status, you might see the following statuses:

- **Success**: Playbook was triggered successfully.
- **Failure**: Playbook couldn't be triggered.

    Note

    **Success** means only that the automation rule successfully triggered a playbook. It doesn't tell you when the playbook started or ended, the results of the actions in the playbook, or the final result of the playbook.

    To find this information, query the Logic Apps diagnostics logs. For more information, see Get the complete automation picture.

### Error descriptions and suggested actions

The following table describes common automation rule and playbook errors and recommended actions to resolve them.

| Error description | Suggested actions |
| --- | --- |
| **Could not add task: *&lt;TaskName&gt;*.**Incident/alert was not found. | Make sure the incident/alert exists and try again. |
| **Could not add task: *&lt;TaskName&gt;*.**Incident already contains the maximum allowed number of tasks. | If this task is required, see if there are any tasks that can be removed or consolidated, then try again. |
| **Could not modify property: *&lt;PropertyName&gt;*.**Incident/alert was not found. | Make sure the incident/alert exists and try again. |
| **Could not modify property: *&lt;PropertyName&gt;*.**Too many requests, exceeding throttling limits. |  |
| **Could not trigger playbook: *&lt;PlaybookName&gt;*.**Incident/alert was not found. | If the error occurred when trying to trigger a playbook on demand, make sure the incident/alert exists and try again. |
| **Could not trigger playbook: *&lt;PlaybookName&gt;*.**Either the playbook was not found, or Microsoft Sentinel was missing permissions on it. | Edit the automation rule, find and select the playbook in its new location, and save. Make sure Microsoft Sentinel has [permission to run this playbook](https://learn.microsoft.com/en-us/azure/sentinel/tutorial-respond-threats-playbook?tabs=LAC#respond-to-incidents). |
| **Could not trigger playbook: *&lt;PlaybookName&gt;*.**Contains an unsupported trigger type. | Make sure your playbook starts with the [correct Logic Apps trigger](https://learn.microsoft.com/en-us/azure/sentinel/playbook-triggers-actions#microsoft-sentinel-triggers-summary): Microsoft Sentinel Incident or Microsoft Sentinel Alert. |
| **Could not trigger playbook: *&lt;PlaybookName&gt;*.**The subscription is disabled and marked as read-only. Playbooks in this subscription cannot be run until the subscription is re-enabled. | Re-enable the Azure subscription in which the playbook is located. |
| **Could not trigger playbook: *&lt;PlaybookName&gt;*.**The playbook was disabled. | Enable your playbook, in Microsoft Sentinel in the Active Playbooks tab under Automation, or in the Logic Apps resource page. |
| **Could not trigger playbook: *&lt;PlaybookName&gt;*.**Invalid template definition. | There is an error in the playbook definition. Go to the Logic Apps designer to fix the issues and save the playbook. |
| **Could not trigger playbook: *&lt;PlaybookName&gt;*.**Access control configuration restricts Microsoft Sentinel. | Logic Apps configurations allow restricting access to trigger the playbook. This restriction is in effect for this playbook. Remove this restriction so Microsoft Sentinel is not blocked. [Restrict access by IP address range](https://learn.microsoft.com/en-us/en-us/azure/logic-apps/logic-apps-securing-a-logic-app?tabs=azure-portal#restrict-access-by-ip-address-range) |
| **Could not trigger playbook: *&lt;PlaybookName&gt;*.**Microsoft Sentinel is missing permissions to run it. | Microsoft Sentinel requires [permissions to run playbooks](https://learn.microsoft.com/en-us/azure/sentinel/tutorial-respond-threats-playbook?tabs=LAC#respond-to-incidents). |
| **Could not trigger playbook: *&lt;PlaybookName&gt;*.**Playbook wasn’t migrated to new permissions model. Grant Microsoft Sentinel permissions to run this playbook and resave the rule. | Grant Microsoft Sentinel [permissions to run this playbook](https://learn.microsoft.com/en-us/azure/sentinel/tutorial-respond-threats-playbook?tabs=LAC#respond-to-incidents) and resave the rule. |
| **Could not trigger playbook: *&lt;PlaybookName&gt;*.**Too many requests, exceeding workflow throttling limits. | The number of waiting workflow runs has exceeded the maximum allowed limit. Try increasing the value of `'maximumWaitingRuns'` in [trigger concurrency configuration](https://learn.microsoft.com/en-us/en-us/azure/logic-apps/logic-apps-workflow-actions-triggers#change-waiting-runs-limit). |
| **Could not trigger playbook: *&lt;PlaybookName&gt;*.**Too many requests, exceeding throttling limits. | Learn more about [throttling limits](https://learn.microsoft.com/en-us/en-us/azure/azure-resource-manager/management/request-limits-and-throttling). |
| **Could not trigger playbook: *&lt;PlaybookName&gt;*.**Access was forbidden. Managed identity is missing configuration or Logic Apps network restriction has been set. | If the playbook uses managed identity, [make sure the managed identity was assigned with permissions](https://learn.microsoft.com/en-us/azure/sentinel/authenticate-playbooks-to-sentinel#authenticate-with-managed-identity). The playbook may have network restriction rules preventing it from being triggered as they block Microsoft Sentinel service. |
| **Could not trigger playbook: *&lt;PlaybookName&gt;*.**The subscription or resource group was locked. | Remove the lock to allow Microsoft Sentinel trigger playbooks in the locked scope. Learn more about [locked resources](https://learn.microsoft.com/en-us/en-us/azure/azure-resource-manager/management/lock-resources?tabs=json). |
| **Could not trigger playbook: *&lt;PlaybookName&gt;*.**Caller is missing required playbook-triggering permissions on playbook, or Microsoft Sentinel is missing permissions on it. | The user trying to trigger the playbook on demand is missing Logic Apps Contributor role on the playbook or to trigger the playbook. [Restrict access to a logic app by IP address range](https://learn.microsoft.com/en-us/en-us/azure/logic-apps/logic-apps-securing-a-logic-app?tabs=azure-portal#restrict-access-by-ip-address-range) |
| **Could not trigger playbook: *&lt;PlaybookName&gt;*.**Invalid credentials in connection. | [Check the credentials your connection is using](https://learn.microsoft.com/en-us/azure/sentinel/authenticate-playbooks-to-sentinel#manage-your-api-connections) in the **API connections** service in the Azure portal. |
| **Could not trigger playbook: *&lt;PlaybookName&gt;*.**Playbook ARM ID is not valid. |  |

## Get the complete automation picture

Microsoft Sentinel's health monitoring table allows you to track when playbooks are triggered, but to monitor what happens inside your playbooks and their results when they're run, you must also [turn on diagnostics in Azure Logic Apps](https://learn.microsoft.com/en-us/en-us/azure/logic-apps/monitor-workflows-collect-diagnostic-data) to ingest the following events to the *AzureDiagnostics* table:

- {Action name} started
- {Action name} ended
- Workflow (playbook) started
- Workflow (playbook) ended

These added events provide additional insights into the actions being taken in your playbooks.

### Turn on Azure Logic Apps diagnostics

For each playbook you're interested in monitoring, [enable Log Analytics for your logic app](https://learn.microsoft.com/en-us/en-us/azure/logic-apps/monitor-workflows-collect-diagnostic-data). Make sure to select **Send to Log Analytics workspace** as your log destination, and choose your Microsoft Sentinel workspace.

### Correlate Microsoft Sentinel and Azure Logic Apps logs

Now that you have logs for your automation rules and playbooks *and* logs for your individual Logic Apps workflows in your workspace, you can correlate them to get the complete picture. Consider the following sample query:

```kusto
SentinelHealth 
| where SentinelResourceType == "Automation rule"
| mv-expand TriggeredPlaybooks = ExtendedProperties.TriggeredPlaybooks
| extend runId = tostring(TriggeredPlaybooks.RunId)
| join (AzureDiagnostics 
    | where OperationName == "Microsoft.Logic/workflows/workflowRunCompleted"
    | project
        resource_runId_s,
        playbookName = resource_workflowName_s,
        playbookRunStatus = status_s)
    on $left.runId == $right.resource_runId_s
| project
    RecordId,
    TimeGenerated,
    AutomationRuleName= SentinelResourceName,
    AutomationRuleStatus = Status,
    Description,
    workflowRunId = runId,
    playbookName,
    playbookRunStatus
```

See more information on the following items used in the preceding examples in the Kusto documentation:

- [***where*** operator](https://learn.microsoft.com/en-us/en-us/kusto/query/where-operator?view=microsoft-sentinel&amp;preserve-view=true)
- [***mv-expand*** operator](https://learn.microsoft.com/en-us/en-us/kusto/query/mv-expand-operator?view=microsoft-sentinel&amp;preserve-view=true)
- [***extend*** operator](https://learn.microsoft.com/en-us/en-us/kusto/query/extend-operator?view=microsoft-sentinel&amp;preserve-view=true)
- [***join*** operator](https://learn.microsoft.com/en-us/en-us/kusto/query/join-operator?view=microsoft-sentinel&amp;preserve-view=true)
- [***project*** operator](https://learn.microsoft.com/en-us/en-us/kusto/query/project-operator?view=microsoft-sentinel&amp;preserve-view=true)
- [***tostring()*** function](https://learn.microsoft.com/en-us/en-us/kusto/query/tostring-function?view=microsoft-sentinel&amp;preserve-view=true)

For more information on KQL, see [Kusto Query Language (KQL) overview](https://learn.microsoft.com/en-us/en-us/kusto/query/?view=microsoft-sentinel&amp;preserve-view=true).

Other resources:

- [KQL quick reference](https://learn.microsoft.com/en-us/en-us/kusto/query/kql-quick-reference?view=microsoft-sentinel&amp;preserve-view=true)
- [Kusto Query Language learning resources](https://learn.microsoft.com/en-us/en-us/kusto/query/kql-learning-resources?view=microsoft-sentinel&amp;preserve-view=true)

## Use the health monitoring workbook

The **Automation health** workbook helps you visualize your health data, as well as the correlation between Microsoft Sentinel *SentinelHealth* logs and Azure Logic Apps *AzureDiagnostics* logs. The **Automation health** workbook includes the following displays:

- Automation rule health and details
- Playbook trigger health and details
- Playbook runs health and details (requires Azure Diagnostic enabled on the Playbook level)
- Automation details per incident

For example:



Select the **Playbooks run by Automation Rules** tab to see playbook activity.



Select a playbook to see the list of its runs in the drill-down chart below.



Select a particular run to see the results of the actions in that playbook run.


