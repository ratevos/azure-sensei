# Data Intune sends to Zebra - Microsoft Intune

> Source: https://learn.microsoft.com/en-us/intune/privacy/data-sharing/ref-intune-to-zebra  
> Microsoft doc last updated: 2023-12-07


When Zebra LifeGuard Over-the-Air (LG OTA) is enabled for your tenant, Microsoft Intune establishes a connection with Zebra and shares the following data with Zebra:

The following table lists the data that Microsoft Intune sends to Google when device management is enabled on a device:

| Data sent to Zebra | Used for | Example |
| --- | --- | --- |
| Serial number | Used to prove ownership of device against a known service contract with Zebra, determine current state of the device, and for the Android update process. | Unique identifier, example format: 124411614K0593 |
| Deployment settings | Used to deliver Android updates. | - Device Model: TC8300<br>- Update type: Custom Time zone offset in minutes: 300<br>- BSP (Board Support Package): 11.15.05.00<br>- OS Version: 11<br>- Patch Number: U20<br>- Schedule mode: Latest<br>- Schedule duration in days: 20<br>- Download network type: Wifi<br>- Download start date and time:<br>- 2022-03-25T15:04:51.8607086Z<br>- Installation start date and time:<br>- 2022-03-25T15:04:51.8607086Z<br>- Installation window start time: 19:00:00<br>- Installation window end time: 19:00:00<br>- Minimum Battery level percentage: 30<br>- Require device to be on charger: true |

To stop using Zebra services with Microsoft Intune and delete the data, you must both disconnect from Zebra LifeGuard OTA in Microsoft Intune, and also delete the data from your Zebra account by filing a customer request with Zebra.
