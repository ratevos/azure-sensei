# Supported Microsoft Defender for Endpoint APIs - Microsoft Defender for Endpoint

> Source: https://learn.microsoft.com/en-us/defender-endpoint/api/exposed-apis-list  
> Microsoft doc last updated: unknown


Important

Advanced hunting capabilities are not included in Defender for Business.

## Endpoint URI and versioning

### Endpoint URI

> 
> The service base URI is: https://api.security.microsoft.com
> 
> The queries based OData have the '/api' prefix. For example, to get Alerts you can send GET request to https://api.security.microsoft.com/api/alerts

### Versioning

> 
> The API supports versioning.
> 
> 
> > 
> > The current version is **V1.0**. To use a specific version, use this format: `https://api.security.microsoft.com/api/{Version}`. For example: `https://api.security.microsoft.com/api/v1.0/alerts`
> 
> 
> If you don't specify any version (e.g. `https://api.security.microsoft.com/api/alerts`) you will get to the latest version.

Note

If you're a US Government customer, use the URIs listed in [Microsoft Defender for Endpoint for US Government customers](https://learn.microsoft.com/en-us/en-us/defender-endpoint/gov#api).

Tip

For better performance, instead of using api.security.microsoft.com, use a server closer to your geolocation:

- us.api.security.microsoft.com
- eu.api.security.microsoft.com
- uk.api.security.microsoft.com
- au.api.security.microsoft.com
- swa.api.security.microsoft.com
- ina.api.security.microsoft.com
- aea.api.security.microsoft.com

Learn more about the individual supported entities where you can run API calls to and details such as HTTP request values, request headers and expected responses.
