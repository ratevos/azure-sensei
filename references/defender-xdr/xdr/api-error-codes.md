# Common Microsoft Defender XDR REST API error codes - Microsoft Defender XDR

> Source: https://learn.microsoft.com/en-us/defender-xdr/api-error-codes  
> Microsoft doc last updated: unknown


Note

**Try our new APIs using MS Graph security API**. Find out more at: [Use the Microsoft Graph security API - Microsoft Graph | Microsoft Learn](https://learn.microsoft.com/en-us/en-us/graph/api/resources/security-api-overview).

Important

Some information relates to prereleased product which may be substantially modified before it's commercially released. Microsoft makes no warranties, express or implied, with respect to the information provided here.

Error codes can be returned by an operation on any of the Microsoft Defender APIs. Every error response contains an error message, which can help resolve the problem. The error message column in the table section provides some sample messages. The content of actual messages varies based on the factors that triggered the response. Variable content is indicated by angle brackets (`< >`) in the following table:

## Error codes

| Error code | HTTP status code | Message |
| --- | --- | --- |
| BadRequest | BadRequest (400) | General Bad Request error message. |
| ODataError | BadRequest (400) | Invalid OData URI query &lt;the specific error is specified&gt;. |
| InvalidInput | BadRequest (400) | Invalid input &lt;the invalid input&gt;. |
| InvalidRequestBody | BadRequest (400) | Invalid request body. |
| InvalidHashValue | BadRequest (400) | Hash value &lt;the invalid hash&gt; is invalid. |
| InvalidDomainName | BadRequest (400) | Domain name &lt;the invalid domain&gt; is invalid. |
| InvalidIpAddress | BadRequest (400) | IP address &lt;the invalid IP&gt; is invalid. |
| InvalidUrl | BadRequest (400) | URL &lt;the invalid URL&gt; is invalid. |
| MaximumBatchSizeExceeded | BadRequest (400) | Maximum batch size exceeded. Received: &lt;batch size received&gt;, allowed: {batch size allowed}. |
| MissingRequiredParameter | BadRequest (400) | Parameter &lt;the missing parameter&gt; is missing. |
| OsPlatformNotSupported | BadRequest (400) | OS Platform &lt;the client OS Platform&gt; isn't supported for this action. |
| ClientVersionNotSupported | BadRequest (400) | &lt;The requested action&gt; is supported on client version &lt;supported client version&gt; and later. |
| Unauthorized | Unauthorized (401) | Unauthorized *This error is usually caused by an invalid or expired authorization header.* |
| Forbidden | Forbidden (403) | Forbidden *This error can occur with a valid token but insufficient permission for the action*. |
| DisabledFeature | Forbidden (403) | Tenant feature isn't enabled. |
| DisallowedOperation | Forbidden (403) | &lt;the disallowed operation and the reason&gt;. |
| NotFound | Not Found (404) | General Not Found error message. |
| ResourceNotFound | Not Found (404) | Resource &lt;the requested resource&gt; wasn't found. |
| InternalServerError | Internal Server Error (500) | *If there's no error message, retry the operation. [Contact Microsoft](https://learn.microsoft.com/en-us/en-us/Microsoft-365/admin/get-help-support) if it doesn't get resolved*. |

## Examples

```json
{
    "error": {
        "code": "ResourceNotFound",
        "message": "Machine 123123123 was not found",
        "target": "43f4cb08-8fac-4b65-9db1-745c2ae65f3a"
    }
}
```

```json
{
    "error": {
        "code": "InvalidRequestBody",
        "message": "Request body is incorrect",
        "target": "1fa66c0f-18bd-4133-b378-36d76f3a2ba0"
    }
}
```

## Body parameters

Important

Body parameters are case-sensitive.

If you experience an *InvalidRequestBody* or *MissingRequiredParameter* error, it might be caused by a typo. Review the API documentation and check that the submitted parameters match the relevant example.

## Tracking ID

Each error response contains a unique ID parameter for tracking. The property name of this parameter is *target*. If you contact Microsoft about an error, attaching your tracking ID helps Microsoft find the root cause of the problem.
