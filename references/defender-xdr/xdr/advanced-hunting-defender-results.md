# Work with results containing Microsoft Sentinel data - Microsoft Defender XDR

> Source: https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-defender-results  
> Microsoft doc last updated: unknown


## Explore advanced hunting results

Use the following options to inspect and work with advanced hunting results inline.



In advanced hunting, you can explore query results inline with the following features:

- Expand a result by selecting the dropdown arrow at the left of each result.
- Where applicable, expand details for results that are in JSON or array format by selecting the dropdown arrow at the left of applicable result row for added readability.
- Open the side pane to see a record's details (concurrent with expanded rows).

You can also right-click on any result value in a row so that you can use it to:

- Add more filters to the existing query
- Copy the value for use in further investigation
- Update the query to extend a JSON field to a new column

For Microsoft Defender XDR data, you can take further action by selecting the checkboxes to the left of each result row. Select **Link to incident** to link the selected results to an incident (read [Link query results to an incident](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-link-to-incident)) or **Take actions** to open the Take actions wizard (read [Take action on advanced hunting query results](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-take-action)).

## Link query results to an incident

You can use the link to incident feature to add advanced hunting query results to a new or existing incident under investigation. The **Link to incident** feature helps you capture records from advanced hunting activities, which allows you to create a richer timeline or context of events regarding an incident.

### Link results to new or existing incidents

Perform the following steps to link advanced hunting query results to a new or existing incident.

1. In the advanced hunting query pane, enter your query in the query field provided, then select **Run query** to get your results. 
2. In the Results page, select the events or records that are related to a new or current investigation you're working on, then select **Link to incident**. 
3. In the **Alert details** section in the Link to incident pane, select **Create new incident** to convert the events to alerts and group them to a new incident:

    You can also select **Link to an existing incident** to add the selected records to an existing incident. Choose the related incident from the dropdown list of existing incidents. You can also enter the first few characters of the incident name or ID to find the incident you want.
4. Whether you selected **Create new incident** or **Link to an existing incident**, provide the following details, then select **Next**:

    - **Alert title** – A descriptive title for the results that your incident responders can understand; this descriptive title becomes the alert title
    - **Severity** – Choose the severity applicable to the group of alerts
    - **Category** – Choose the appropriate threat category for the alerts
    - **Description** – Give a helpful description of the grouped alerts
    - **Recommended actions** – List the recommended remediation actions for the security analysts who are investigating the incident
5. In the **Entities** section, select the entities that are involved in the suspicious events. Those entities are used to correlate other alerts to the linked incident and are visible from the incident page.

    For Microsoft Defender XDR data, the entities are automatically selected. If the data is from Microsoft Sentinel, you need to select the entities manually.

    There are two sections for which you can select entities:

    a. **Impacted assets** – Impacted assets that appear in the selected events should be added here. The following types of assets can be added:

    - Account
    - Device
    - Mailbox
    - Cloud application
    - Azure resource
    - Amazon Web Services resource
    - Google Cloud Platform resource

    b. **Related evidence** – Non-assets that appear in the selected events can be added in this section. The supported entity types are:

    - Process
    - File
    - Registry value
    - IP
    - OAuth application
    - DNS
    - Security group
    - URL
    - Mail cluster
    - Mail message

Note

For queries containing only Defender data, only entity types that are available in Defender tables are shown.

1. After an entity type is selected, select an identifier type that exists in the selected records so that it can be used to identify this entity. Each entity type has a list of supported identifiers, as can be seen in the relevant drop down. Read the description displayed when hovering over each identifier to better understand the identifier.
2. After selecting the identifier, select a column from the query results that contain the selected identifier. You can select **Explore query and results** to open the advanced hunting context panel. The advanced hunting context panel allows you to explore your query and results to make sure you chose the right column for the selected identifier.  In our example, we used a query to find events related to a possible email exfiltration incident, therefore the recipient's mailbox and recipient's account are the impacted entities, and the sender's IP as well as email message are related evidence.

    

    A different alert is created for each record with a unique combination of impacted entities. In our example, if there are three different recipient mailboxes and recipient object ID combinations, for instance, then three alerts are created and linked to the chosen incident.
3. Select **Next**.
4. Review the details you've provided in the Summary section.
5. Select **Done**.

### View linked records in the incident

You can select the incident link generated in the Summary step of the wizard, or select the incident name from the incident queue, to view the incident to which the events are linked.



In our example, the three alerts, representing the three selected events, were linked successfully to a new incident. In each of the alert pages, you can find the complete information on the event or events in timeline view (if available) and the query results view.

You can also select the event from the timeline view or from the query results view to open the **Inspect record** pane.



### Filter for events added using advanced hunting

You can view which alerts were generated from advanced hunting by filtering incidents and alerts by **Manual** detection source.


