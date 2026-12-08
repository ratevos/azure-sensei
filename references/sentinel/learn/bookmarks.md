# Hunt with bookmarks in Microsoft Sentinel

> Source: https://learn.microsoft.com/en-us/azure/sentinel/bookmarks  
> Microsoft doc last updated: unknown


Hunting bookmarks in Microsoft Sentinel helps you preserve the queries and query results that you deem relevant. You can also record your contextual observations and reference your findings by adding notes and tags. Bookmarked data is visible to you and your teammates for easy collaboration. For more information, see [Bookmarks](https://learn.microsoft.com/en-us/azure/sentinel/hunting#bookmarks-to-keep-track-of-data).

This article explains how to create, view, and manage hunting bookmarks in Microsoft Sentinel and how to use them during investigations.

Note

**Microsoft Sentinel hunting bookmarks**: You can only create bookmarks in the Azure portal, under **Microsoft Sentinel** &gt; **Threat management** &gt; **Hunting**. In the Microsoft Defender portal, you can view bookmarks that were already created, but you can't add new ones.

**Advanced hunting bookmarks**: Bookmarks aren't available in Advanced hunting, which provides a unified query experience across Microsoft Defender and Microsoft Sentinel data. However, bookmarks are still available in the Microsoft Sentinel-specific hunting experience:

- In Microsoft Sentinel: **Microsoft Sentinel &gt; Threat management &gt; Hunting**.
- In ISOC main navigation menu: **Investigation & response &gt; Hunts**.

You can also use alternatives such as incident tags, saved queries, or custom hunting tables to preserve and track investigation context.

Important

After **March 31, 2027**, Microsoft Sentinel will no longer be supported in the Azure portal and will be available only in the Microsoft Defender portal. All customers using Microsoft Sentinel in the Azure portal will be [redirected to the Defender portal and will use Microsoft Sentinel in the Defender portal only](https://learn.microsoft.com/en-us/azure/sentinel/overview#microsoft-sentinel-in-the-azure-portal-retirement-timeline).

If you're still using Microsoft Sentinel in the Azure portal, we recommend that you start planning your [transition to the Defender portal](https://learn.microsoft.com/en-us/azure/sentinel/move-to-defender) to ensure a smooth transition and take full advantage of the [unified security operations experience offered by Microsoft Defender](https://learn.microsoft.com/en-us/en-us/defender-xdr/isoc-overview).

## Add a bookmark (Azure portal only)

Create a bookmark to preserve the queries, results, your observations, and findings.

1. Under **Threat management**, select **Hunting**.
2. From the **Queries** tab, select one or more of the hunting queries.
3. From the top command bar, select **Run selected queries**.
4. Select **View query results**. For example:

    

    Selecting **View query results** opens the query results in the **Logs** pane.
5. From the log query results list, use the checkboxes to select one or more rows that contain the information you find interesting.
6. In Azure portal, select **Add bookmark**:

    
7. On the right, in the **Add bookmark** pane, optionally, update the bookmark name, add tags, and notes to help you identify what was interesting about the item.
8. You can optionally map bookmarks to MITRE ATT&CK techniques or sub-techniques. MITRE ATT&CK mappings are inherited from mapped values in hunting queries, but you can also create them manually. Select the MITRE ATT&CK tactic associated with the desired technique from the drop-down menu in the **Tactics & Techniques** section of the **Add bookmark** pane. The menu expands to show all the MITRE ATT&CK techniques, and you can select multiple techniques and sub-techniques in this menu.

    
9. Now an expanded set of entities can be extracted from bookmarked query results for further investigation. In the **Entity mapping** section, use the drop-downs to select [entity types and identifiers](https://learn.microsoft.com/en-us/azure/sentinel/entities-reference). Then map the column in the query results containing the corresponding identifier. For example:

    

    To view the bookmark in the investigation graph, you must map at least one entity. Entity mappings to account, host, IP, and URL entity types you created are supported, preserving backwards compatibility.
10. Select **Create** to commit your changes and add the bookmark. All bookmarked data is shared with other analysts, and is a first step toward a collaborative investigation experience.

The log query results support bookmarks whenever the **Logs** pane is opened from Microsoft Sentinel. For example, if you select **General** &gt; **Logs** from the navigation bar, select event links in the investigations graph, or select an alert ID from the full details of an incident. You can't create bookmarks when the **Logs** pane is opened from another location, such as directly from Azure Monitor.

## View and update bookmarks

Find and update a bookmark from the **Bookmarks** tab.

1. For Microsoft Sentinel in the [Azure portal](https://portal.azure.com), under **Threat management** select **Hunting**. For Microsoft Sentinel in the [Defender portal](https://security.microsoft.com/), use either navigation path:

    - In Microsoft Sentinel: **Microsoft Sentinel &gt; Threat management &gt; Hunting**.
    - In ISOC main navigation menu: **Investigation & response &gt; Hunts**.
2. Select the **Bookmarks** tab to view the list of bookmarks.
3. Search or filter to find a specific bookmark or bookmarks.
4. Select individual bookmarks to view the bookmark details in the right-hand pane.
5. Make your changes as needed. Your changes are automatically saved.

Note

You can only view up to 1,000 bookmarks in the **Bookmarks** tab. You can view the rest of your bookmarked data in your logs. View bookmarked data in logs

## Exploring bookmarks in the investigation graph

Visualize your bookmarked data by launching the investigation experience in which you can view, investigate, and visually communicate your findings by using an interactive entity-graph diagram and timeline.

Important

Each bookmark you want to investigate must have at least one mapped entity. If a bookmark doesn't have a mapped entity, update the bookmark to add one before you begin.

1. From the **Bookmarks** tab, select the bookmark or bookmarks you want to investigate.
2. Select **Investigate** to view the bookmark in the investigation graph.

For instructions to use the investigation graph, see [Use the investigation graph to deep dive](https://learn.microsoft.com/en-us/azure/sentinel/investigate-cases#use-the-investigation-graph-to-deep-dive).

## Add bookmarks to a new or existing incident (Azure portal only)

Add bookmarks to an incident from the bookmarks tab on the **Hunting** page.

1. From the **Bookmarks** tab, select the bookmark or bookmarks you want to add to an incident.
2. Select **Incident actions** from the command bar:

    
3. Select either **Create new incident** or **Add to existing incident**, as appropriate. Then:

    - For a new incident: Optionally update the details for the incident, and then select **Create**.
    - For adding a bookmark to an existing incident: Select one incident, and then select **Add**.
4. To view the bookmark within the incident:

    1. Go to **Microsoft Sentinel** &gt; **Threat management** &gt; **Incidents**.
    2. Select the incident with your bookmark and **View full details**.
    3. On the incident page, in the left pane, select the **Bookmarks**.

## View bookmarked data in logs

View bookmarked queries, results, or their history.

1. From the **Hunting** &gt; **Bookmarks** tab, select the bookmark.
2. From the details pane, select the following links:

    - **View source query** to view the source query in the **Logs** pane.
    - **View bookmark logs** to see all bookmark metadata, which includes who made the update, the updated values, and the time the update occurred.
3. From the command bar on the **Hunting** &gt; **Bookmarks** tab, select **Bookmark Logs** to view the raw bookmark data for all bookmarks.

    

The **Bookmark Logs** view shows all your bookmarks with associated metadata. You can use [Kusto Query Language (KQL)](https://learn.microsoft.com/en-us/en-us/kusto/query/kql-quick-reference?view=microsoft-sentinel&amp;preserve-view=true) queries to filter down to the latest version of the specific bookmark you're looking for.

There can be a significant delay (measured in minutes) between the time you create a bookmark and when it's displayed in the **Bookmarks** tab.

## Delete a bookmark

Deleting the bookmark removes the bookmark from the list in the **Bookmarks** tab. The **HuntingBookmark** table for your Log Analytics workspace continues to contain previous bookmark entries, but the latest entry changes the **SoftDelete** value to **true**, which marks the bookmark as deleted so you can filter out old bookmarks. Deleting a bookmark doesn't remove any entities from the investigation experience that are associated with other bookmarks or alerts.

To delete a bookmark, complete the following steps.

1. From the **Hunting** &gt; **Bookmarks** tab, select the bookmark or bookmarks you want to delete.
2. Right-click, and select the option to delete the bookmarks selected.
