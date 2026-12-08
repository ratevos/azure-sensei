# Monitor the health of your Microsoft Sentinel data connectors

> Source: https://learn.microsoft.com/en-us/azure/sentinel/monitor-data-connector-health  
> Microsoft doc last updated: unknown


To ensure complete and uninterrupted data ingestion in your Microsoft Sentinel service, keep track of your data connectors' health, connectivity, and performance.

The following features allow you to perform this monitoring from within Microsoft Sentinel:

- **Data & connectors Overview tab (preview)**: In the Microsoft Defender portal, review connector counts, ingestion volume and growth, connector errors, table ingestion fluctuations, and ingestion latency in one workspace-level view.
- **Data collection health monitoring workbook**: This workbook provides additional monitors, detects anomalies, and gives insight regarding the workspace’s data ingestion status. You can use the workbook’s logic to monitor the general health of the ingested data, and to build custom views and rule-based alerts.
- ***SentinelHealth* data table**: Querying this table provides insights on health drifts, such as latest failure events per connector, or connectors with changes from success to failure states, which you can use to create alerts and other automated actions. The *SentinelHealth* data table is currently supported only for selected data connectors, such as Amazon Web Services, Dynamics 365, Office 365, and others listed in the Supported data connectors section later in this article.
- [**View the health and status of your connected SAP systems**](https://learn.microsoft.com/en-us/azure/sentinel/monitor-sap-system-health): Review health information for your SAP systems under the SAP data connector, and use an alert rule template to get information about the health of the SAP agent's data collection.

This article explains how to use the Data & connectors Overview tab in the Defender portal, the data collection health monitoring workbook and the *SentinelHealth* data table to monitor data connector health, run diagnostic queries, and configure automated alerts for health drifts.

## Monitor connector health and ingestion in the Defender portal (preview)

Use the **Overview** tab on the **Data & connectors** page to review ingestion trends and identify connectors and tables that need attention. This experience is available in public preview in commercial cloud environments. Microsoft Sentinel must be onboarded to the Microsoft Defender portal, with unified role-based access control enabled. To view connector errors, [enable Microsoft Sentinel health monitoring](https://learn.microsoft.com/en-us/azure/sentinel/enable-monitoring) for the workspace and ensure that connector health events are being collected in the SentinelHealth table.

1. In the Microsoft Defender portal, select **Setup & configuration** &gt; **Data & connectors**.
2. Select the **Overview** tab.
3. Select a time range and review the following information:

    | **Information** | **What to review** |
    | --- | --- |
    | Connector counts | Total installed connectors, connected connectors, and connectors with errors. |
    | Total ingestion volume | Combined ingestion volume across the Analytics and Data Lake tiers for the selected time range. |
    | Month-over-month volume growth | Percentage change in combined Analytics and Data Lake ingestion volume over the last 30 days compared with the preceding 30 days. This comparison is independent of the selected time range. |
    | Ingestion volume and growth by tier | Ingestion volumes for the Analytics and Data Lake tiers, and their growth percentages for the selected time range. |
    | Ingestion volume trend | Daily ingestion volume with an average reference to help you compare daily volumes. |
    | Connectors that need attention | Connector errors reported in the SentinelHealth table, including error type, failure count, and last successful ingestion. |
    | Table ingestion fluctuations | Tables with unexpected ingestion-volume spikes or drops, with comfigurable thresholds. |
    | Data ingestion volume by table | Per-day volume trends of top ingesting tables, ranked by daily volume. |
    | Ingestion latency by table | Per-day trend of latency or time between data generation and availability for use. |
4. Review **Connectors that need attention** to identify reported connector failures. Use the **Connectors** tab to find the affected connector and review its configuration and health.
5. Review table ingestion fluctuations, volume, and latency to identify tables that need further investigation. Use the **Tables** tab to review table details.

    

    

## Use the health monitoring workbook

To get started, install the **Data collection health monitoring** workbook from the **Content hub** and view or create a copy of the template from the **Workbooks** section of Microsoft Sentinel.

1. For Microsoft Sentinel in the [Azure portal](https://portal.azure.com), under **Content management**, select **Content hub**. For Microsoft Sentinel in the [Defender portal](https://security.microsoft.com/), select **Microsoft Sentinel** &gt; **Content management** &gt; **Content hub**.
2. In the **Content hub**, enter *health* in the search bar, and select **Data collection health monitoring** from among the results.
3. Select **Install** from the details pane. When you see a notification message that the workbook is installed, or if instead of *Install*, you see *Configuration*, proceed to the next step.
4. In Microsoft Sentinel, under **Threat management**, select **Workbooks**.
5. In the **Workbooks** page, select the **Templates** tab, enter *health* in the search bar, and select **Data collection health monitoring** from among the results.
6. Select **View template** to use the workbook as is, or select **Save** to create an editable copy of the workbook. When the copy is created, select **View saved workbook**.
7. Once in the workbook, first select the **subscription** and **workspace** you wish to view, then define the **TimeRange** to filter the data according to your needs. Use the **Show help** toggle to display in-place explanation of the workbook.

    

There are three tabbed sections in this workbook:

- The **Overview** tab shows the general status of data ingestion in the selected workspace: volume measures, EPS rates, and time last log received.
- The **Data collection anomalies** tab will help you to detect anomalies in the data collection process, by table and data source. Each tab presents anomalies for a particular table (the **General** tab includes a collection of tables). The anomalies are calculated using the **series\_decompose\_anomalies()** function that returns an **anomaly score**. [Learn more about the series_decompose_anomalies() function](https://learn.microsoft.com/en-us/en-us/kusto/query/series-decompose-anomalies-function?view=microsoft-sentinel&amp;preserve-view=true&amp;WT.mc_id=Portal-fx). Set the following parameters for the function to evaluate:

    - **AnomaliesTimeRange**: This time picker applies only to the data collection anomalies view.
    - **SampleInterval**: The time interval in which data is sampled in the given time range. The anomaly score is calculated only on the last interval's data.
    - **PositiveAlertThreshold**: This value defines the positive anomaly score threshold. It accepts decimal values.
    - **NegativeAlertThreshold**: This value defines the negative anomaly score threshold. It accepts decimal values.

        
- The **Agent info** tab shows you information about the health of the agents installed on your various machines, whether Azure VM, other cloud VM, on-premises VM, or physical. Monitor system location, heartbeat status and latency, available memory and disk space, and agent operations.

    In this section you must select the tab that describes your machines’ environment: choose the **Azure-managed machines** tab if you want to view only the Azure Arc-managed machines; choose the **All machines** tab to view both managed and non-Azure machines with the Azure Monitor Agent installed.

    

## Use the SentinelHealth data table

To get data connector health data from the *SentinelHealth* data table, you must first turn on the Microsoft Sentinel health feature for your workspace. For more information, see [Turn on health monitoring for Microsoft Sentinel](https://learn.microsoft.com/en-us/azure/sentinel/enable-monitoring).

Once the health feature is turned on, the *SentinelHealth* data table is created at the first success or failure event generated for your data connectors.

### Supported data connectors

The *SentinelHealth* data table is currently supported only for the following data connectors:

- [Amazon Web Services (CloudTrail and S3)](https://learn.microsoft.com/en-us/azure/sentinel/connect-aws)
- [Dynamics 365](https://learn.microsoft.com/en-us/azure/sentinel/connect-dynamics-365)
- [Office 365](https://learn.microsoft.com/en-us/azure/sentinel/connect-office-365)
- [Microsoft Defender for Endpoint](https://learn.microsoft.com/en-us/azure/sentinel/connect-microsoft-defender-advanced-threat-protection)
- [Threat Intelligence - TAXII](https://learn.microsoft.com/en-us/azure/sentinel/connect-threat-intelligence-taxii)
- [Threat Intelligence Platforms](https://learn.microsoft.com/en-us/azure/sentinel/connect-threat-intelligence-tip)
- Any connector based on [Codeless Connector Framework](https://learn.microsoft.com/en-us/azure/sentinel/isv/create-codeless-connector)

### Understanding SentinelHealth table events

The *SentinelHealth* table is a Microsoft Sentinel log table that stores health events for supported data connectors. The following types of health events are logged in this table:

- **Data fetch status change**. To prevent redundant auditing and reduce table size, Microsoft Sentinel logs this event once an hour while a data connector's status remains stable with either continuous success or failure events. If the data connector's status has continuous failures, additional details about the failures are included in the *ExtendedProperties* column.

    If the data connector's status changes, either from a success to failure, from failure to success, or has changes in failure reasons, the event is logged immediately to allow your team to take proactive and immediate action.

    Potentially transient errors, such as source service throttling, are logged only after they've continued for more than 60 minutes. These 60 minutes allow Microsoft Sentinel to overcome a transient issue in the backend and catch up with the data, without requiring any user action. Errors that are definitely not transient are logged immediately.
- **Failure summary**. Logged once an hour, per connector, per workspace, with an aggregated failure summary. Failure summary events are created only when the connector has experienced polling errors during the given hour. They contain any extra details provided in the *ExtendedProperties* column, such as the time period for which the connector's source platform was queried, and a distinct list of failures encountered during the time period.

For more information, see [SentinelHealth table columns schema](https://learn.microsoft.com/en-us/azure/sentinel/health-table-reference#sentinelhealth-table-columns-schema).

### Run queries to detect health drifts

Create queries on the *SentinelHealth* table to help you detect health drifts in your data connectors. For example:

**Detect latest failure events per connector**:

```kusto
SentinelHealth
| where TimeGenerated > ago(3d)
| where OperationName == 'Data fetch status change'
| where Status in ('Success', 'Failure')
| summarize TimeGenerated = arg_max(TimeGenerated,*) by SentinelResourceName, SentinelResourceId
| where Status == 'Failure'
```

**Detect connectors with changes from fail to success state**:

```kusto
let latestStatus = SentinelHealth
| where TimeGenerated > ago(12h)
| where OperationName == 'Data fetch status change'
| where Status in ('Success', 'Failure')
| project TimeGenerated, SentinelResourceName, SentinelResourceId, LastStatus = Status
| summarize TimeGenerated = arg_max(TimeGenerated,*) by SentinelResourceName, SentinelResourceId;
let nextTolatestStatus = SentinelHealth
| where TimeGenerated > ago(12h)
| where OperationName == 'Data fetch status change'
| where Status in ('Success', 'Failure')
| join kind = leftanti (latestStatus) on SentinelResourceName, SentinelResourceId, TimeGenerated
| project TimeGenerated, SentinelResourceName, SentinelResourceId, NextToLastStatus = Status
| summarize TimeGenerated = arg_max(TimeGenerated,*) by SentinelResourceName, SentinelResourceId;
latestStatus
| join kind=inner (nextTolatestStatus) on SentinelResourceName, SentinelResourceId
| where NextToLastStatus == 'Failure' and LastStatus == 'Success'
```

**Detect connectors with changes from success to fail state**:

```kusto
let latestStatus = SentinelHealth
| where TimeGenerated > ago(12h)
| where OperationName == 'Data fetch status change'
| where Status in ('Success', 'Failure')
| project TimeGenerated, SentinelResourceName, SentinelResourceId, LastStatus = Status
| summarize TimeGenerated = arg_max(TimeGenerated,*) by SentinelResourceName, SentinelResourceId;
let nextTolatestStatus = SentinelHealth
| where TimeGenerated > ago(12h)
| where OperationName == 'Data fetch status change'
| where Status in ('Success', 'Failure')
| join kind = leftanti (latestStatus) on SentinelResourceName, SentinelResourceId, TimeGenerated
| project TimeGenerated, SentinelResourceName, SentinelResourceId, NextToLastStatus = Status
| summarize TimeGenerated = arg_max(TimeGenerated,*) by SentinelResourceName, SentinelResourceId;
latestStatus
| join kind=inner (nextTolatestStatus) on SentinelResourceName, SentinelResourceId
| where NextToLastStatus == 'Success' and LastStatus == 'Failure'
```

See more information on the following Kusto operators and functions used in the SentinelHealth health-drift queries, in the Kusto documentation:

- [***let*** statement](https://learn.microsoft.com/en-us/en-us/kusto/query/let-statement?view=microsoft-sentinel&amp;preserve-view=true)
- [***where*** operator](https://learn.microsoft.com/en-us/en-us/kusto/query/where-operator?view=microsoft-sentinel&amp;preserve-view=true)
- [***project*** operator](https://learn.microsoft.com/en-us/en-us/kusto/query/project-operator?view=microsoft-sentinel&amp;preserve-view=true)
- [***summarize*** operator](https://learn.microsoft.com/en-us/en-us/kusto/query/summarize-operator?view=microsoft-sentinel&amp;preserve-view=true)
- [***join*** operator](https://learn.microsoft.com/en-us/en-us/kusto/query/join-operator?view=microsoft-sentinel&amp;preserve-view=true)
- [***ago()*** function](https://learn.microsoft.com/en-us/en-us/kusto/query/ago-function?view=microsoft-sentinel&amp;preserve-view=true)
- [***arg\_max()*** aggregation function](https://learn.microsoft.com/en-us/en-us/kusto/query/arg-max-aggregation-function?view=microsoft-sentinel&amp;preserve-view=true)

For more information on KQL, see [Kusto Query Language (KQL) overview](https://learn.microsoft.com/en-us/en-us/kusto/query/?view=microsoft-sentinel&amp;preserve-view=true).

Other resources:

- [KQL quick reference](https://learn.microsoft.com/en-us/en-us/kusto/query/kql-quick-reference?view=microsoft-sentinel&amp;preserve-view=true)
- [Kusto Query Language learning resources](https://learn.microsoft.com/en-us/en-us/kusto/query/kql-learning-resources?view=microsoft-sentinel&amp;preserve-view=true)

### Configure alerts and automated actions for health issues

While you can use the Microsoft Sentinel [analytics rules](https://learn.microsoft.com/en-us/azure/sentinel/automate-incident-handling-with-automation-rules) to configure automation in Microsoft Sentinel logs, if you want to be notified and take immediate action for health drifts in your data connectors, we recommend that you use [Azure Monitor alert rules](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/alerts/alerts-overview).

The following steps show how to create an Azure Monitor alert rule that uses a SentinelHealth query to detect data connector health drifts:

1. In an Azure Monitor alert rule, select your Microsoft Sentinel workspace as the rule scope, and **Custom log search** as the first condition.
2. Customize the alert logic as needed, such as frequency or lookback duration, and then use the health drift detection queries from the Run queries to detect health drifts section to search for health drifts.
3. For the rule actions, select an existing action group or create a new one as needed to configure push notifications or other automated actions such as triggering a Logic App, Webhook, or Azure Function in your system.

For more information, see [Azure Monitor alerts overview](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/alerts/alerts-overview) and [Azure Monitor alerts log](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/alerts/alerts-log).
