# Edit watchlists - Microsoft Sentinel

> Source: https://learn.microsoft.com/en-us/azure/sentinel/watchlists-manage  
> Microsoft doc last updated: unknown


We recommend you edit an existing watchlist instead of deleting and recreating a watchlist. Log analytics has a five-minute SLA for data ingestion. If you delete and recreate a watchlist, you might see both the deleted and recreated entries in Log Analytics during this five-minute window. If you see these duplicate entries in Log Analytics for a longer period of time, submit a support ticket.

Important

After **March 31, 2027**, Microsoft Sentinel will no longer be supported in the Azure portal and will be available only in the Microsoft Defender portal. All customers using Microsoft Sentinel in the Azure portal will be [redirected to the Defender portal and will use Microsoft Sentinel in the Defender portal only](https://learn.microsoft.com/en-us/azure/sentinel/overview#microsoft-sentinel-in-the-azure-portal-retirement-timeline).

If you're still using Microsoft Sentinel in the Azure portal, we recommend that you start planning your [transition to the Defender portal](https://learn.microsoft.com/en-us/azure/sentinel/move-to-defender) to ensure a smooth transition and take full advantage of the [unified security operations experience offered by Microsoft Defender](https://learn.microsoft.com/en-us/en-us/defender-xdr/isoc-overview).

## Edit a watchlist item

Edit a watchlist to edit or add an item to the watchlist.

1. For Microsoft Sentinel in the [Defender portal](https://security.microsoft.com/), select **Microsoft Sentinel** &gt; **Configuration** &gt; **Watchlist**. For [ISOC in Microsoft Defender](https://learn.microsoft.com/en-us/en-us/defender-xdr/isoc-overview), select **Setup & configuration** &gt; **Data management** &gt; **Watchlist**. For Microsoft Sentinel in the [Azure portal](https://portal.azure.com), under **Configuration**, select **Watchlist**.
2. Select the watchlist you want to edit.
3. On the details pane, select **Update watchlist** &gt; **Edit watchlist items**.

    
4. To edit an existing watchlist item,

    1. Select the checkbox of that watchlist item.
    2. Edit the item.
    3. Select **Save**.

        
    4. Select **Yes** at the confirmation prompt.

        
5. To add a new item to your watchlist,

    1. Select **Add new**.

        
    2. Fill in the fields of the **Add watchlist item** panel.
    3. At the bottom of that panel, select **Add**.

## Bulk update a watchlist

When you have many items to add to a watchlist, use bulk update. A bulk update of a watchlist appends items to the existing watchlist. Then, it de-duplicates the items in the watchlist where all the value in each column match.

If you've deleted an item from your watchlist file and upload the file, bulk update won't delete the item in the existing watchlist. Delete the watchlist item individually. Or, when you have a lot of deletions, delete and recreate the watchlist.

The updated watchlist file you upload must contain the search key field used by the watchlist with no blank values.

To bulk update a watchlist,

1. For Microsoft Sentinel in the [Azure portal](https://portal.azure.com), under **Configuration**, select **Watchlist**. For Microsoft Sentinel in the [Defender portal](https://security.microsoft.com/), select **Microsoft Sentinel** &gt; **Configuration** &gt; **Watchlist**. For [ISOC in Microsoft Defender](https://learn.microsoft.com/en-us/en-us/defender-xdr/isoc-overview), select **Setup & configuration** &gt; **Data management** &gt; **Watchlist**.
2. Select the watchlist you want to edit.
3. On the details pane, select **Update watchlist** &gt; **Bulk update**.

    
4. Under **Upload file**, drag and drop or browse to the file to upload.

    
5. If you get an error, fix the issue in the file. Then select **Reset** and try the file upload again.
6. Select **Next: Review and update** &gt; **Update**.
