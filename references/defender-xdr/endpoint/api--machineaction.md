# machineAction resource type - Microsoft Defender for Endpoint

> Source: https://learn.microsoft.com/en-us/defender-endpoint/api/machineaction  
> Microsoft doc last updated: unknown


- For more information, see [Response Actions](https://learn.microsoft.com/en-us/defender-endpoint/respond-machine-alerts).

## Properties

| Property | Type | Description |
| --- | --- | --- |
| ID | Guid | Identity of the [Machine Action](https://learn.microsoft.com/en-us/defender-endpoint/api/machineaction) entity. |
| type | Enum | Type of the action. Possible values are: `RunAntiVirusScan`, `Offboard`, `LiveResponse`, `CollectInvestigationPackage`, `Isolate`, `Unisolate`, `StopAndQuarantineFile`, `RestrictCodeExecution`, and `UnrestrictCodeExecution`. |
| scope | string | Scope of the action. `Full` or `Selective` for Isolation, `Quick` or `Full` for antivirus scan. |
| requestor | String | Identity of the person that executed the action. |
| externalID | String | Id the customer can submit in the request for custom correlation. |
| requestSource | string | The name of the user/application that submitted the action. |
| commands | array | Commands to run. Allowed values are PutFile, RunScript, GetFile. |
| cancellationRequestor | String | Identity of the person that canceled the action. |
| requestorComment | String | Comment that was written when issuing the action. |
| cancellationComment | String | Comment that was written when canceling the action. |
| status | Enum | Current status of the command. Possible values are: `Pending`, `InProgress`, `Succeeded`, `Failed`, `TimeOut`, and `Cancelled`. |
| machineId | String | ID of the [machine](https://learn.microsoft.com/en-us/defender-endpoint/api/machine) on which the action was executed. |
| computerDnsName | String | Name of the [machine](https://learn.microsoft.com/en-us/defender-endpoint/api/machine) on which the action was executed. |
| creationDateTimeUtc | DateTimeOffset | The date and time when the action was created. |
| cancellationDateTimeUtc | DateTimeOffset | The date and time when the action was canceled. |
| lastUpdateDateTimeUtc | DateTimeOffset | The last date and time when the action status was updated. |
| title | String | Machine action title. |
| relatedFileInfo | Class | Contains two Properties. string `fileIdentifier`, Enum `fileIdentifierType` with the possible values: `Sha1`, `Sha256`, and `Md5`. |

## Json representation

```json
{
        "id": "5382f7ea-7557-4ab7-9782-d50480024a4e",
        "type": "Isolate",
        "scope": "Selective",
        "requestor": "Analyst@TestPrd.onmicrosoft.com",
        "requestorComment": "test for docs",
        "status": "Succeeded",
        "machineId": "7b1f4967d9728e5aa3c06a9e617a22a4a5a17378",
        "computerDnsName": "desktop-test",
        "creationDateTimeUtc": "2019-01-02T14:39:38.2262283Z",
        "lastUpdateDateTimeUtc": "2019-01-02T14:40:44.6596267Z",
        "relatedFileInfo": null
}
```
