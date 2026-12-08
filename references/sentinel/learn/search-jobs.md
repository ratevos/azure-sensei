# Search for Specific Events Across Large Datasets in Microsoft Sentinel

> Source: https://learn.microsoft.com/en-us/azure/sentinel/search-jobs  
> Microsoft doc last updated: unknown


Use a search job to retrieve data stored in [long-term retention](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/logs/data-retention-configure#interactive-long-term-and-total-retention), or to scan through large volumes of data, if the log query time-out of 10 minutes isn't sufficient. A search job scans through up to a year of data in a table for specific events. The search job sends its results to a new Analytics table in the same workspace as the source data.

This article explains how to run a search job in Microsoft Sentinel and how to work with the search job results.

Search jobs across certain data sets might incur extra charges. For more information, see [Microsoft Sentinel pricing page](https://learn.microsoft.com/en-us/azure/sentinel/billing).

Important

After **March 31, 2027**, Microsoft Sentinel will no longer be supported in the Azure portal and will be available only in the Microsoft Defender portal. All customers using Microsoft Sentinel in the Azure portal will be [redirected to the Defender portal and will use Microsoft Sentinel in the Defender portal only](https://learn.microsoft.com/en-us/azure/sentinel/overview#microsoft-sentinel-in-the-azure-portal-retirement-timeline).

If you're still using Microsoft Sentinel in the Azure portal, we recommend that you start planning your [transition to the Defender portal](https://learn.microsoft.com/en-us/azure/sentinel/move-to-defender) to ensure a smooth transition and take full advantage of the [unified security operations experience offered by Microsoft Defender](https://learn.microsoft.com/en-us/en-us/defender-xdr/isoc-overview).

## Implementation considerations

See [Search job considerations](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/logs/search-jobs#considerations) in the Azure Monitor documentation.

## Start a search job

Go to **Search** in Microsoft Sentinel from the Azure portal or the Microsoft Defender portal to enter your search criteria. Depending on the size of the target dataset, search times vary. While most search jobs take a few minutes to complete, searches across massive data sets that run up to 24 hours are also supported.

1. For Microsoft Sentinel in the [Defender portal](https://security.microsoft.com/), select **Microsoft Sentinel** &gt; **Search**. For Microsoft Sentinel in the [Azure portal](https://portal.azure.com), under **General**, select **Search**.
2. Select the **Table** menu and choose a table for your search.
3. In the **Search** box, enter a search term.

# [Defender portal](#tab/defender-portal)


# [Azure portal](#tab/azure-portal)
## 

---
4. Select the **Start** to preview your results for a set time range in **Simple Mode**. If needed, go to the dropdown menu and switch from **Simple mode** to **KQL mode** to open the advanced Kusto Query Language (KQL) editor.
5. Change the KQL query as needed and select **Run** to get an updated preview of the search results. Resolve any KQL issues indicated by a squiggly red line in the editor.

    
6. When you're satisfied with the query and the search results preview, select the ellipses **...** and select **Search job** to open the **Search Job Mode** window.

    
7. Specify the search job date range using the **Time range** selector. If your query also specifies a time range, Microsoft Sentinel runs the search job on the union of the time ranges.
8. Enter a new table name to store the search job results.
9. Select **Run search job**.
10. Wait for the notification **Search job is done** and select the button to go to the table and view the results.

## View search job results

View the status and results of your search job by going to the **Saved Searches** tab.

1. In Microsoft Sentinel, select **Search** &gt; **Saved Searches**.
2. On the search card, select **View search results**.

    

    By default, you see all the results that match the criteria used for the selected search job.
3. To refine the list of results returned from the search table, select **Add filter**.
4. As you're reviewing your search job results, select **Add bookmark**, or select the bookmark icon to preserve a row. Adding a bookmark allows you to tag events, add notes, and attach these events to an incident for later reference.

    
5. Select the **Columns** button and select the checkbox next to columns you'd like to add to the results view.
6. Add the **Bookmarked** filter to only show preserved entries.
7. Select **View all bookmarks** to go the **Hunting** page where you can add a bookmark to an existing incident.
