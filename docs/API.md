# Streamliftsmm API v2

**Endpoint:** `https://streamliftsmm.com/api/v2`
**Method:** `POST`, `application/x-www-form-urlencoded`
**Authentication:** `key` parameter. Keep it on your server, never in browser or app code.

## Errors
Errors come back with **HTTP 200** and `{"error": "message"}`, so check the body, not only the status code.
Batch calls can also return an error for a single item.

## Services list
Parameters: `key`, `action=services`
```json
[{"service":1,"name":"Followers","type":"Default","category":"Instagram","rate":"0.9000","min":"50","max":"10000","refill":true,"cancel":false}]
```

## Add order
Parameters: `key`, `action=add`, `service`, `link`, `quantity`.
For Custom Comments services, send `comments` (one per line) instead of `quantity`.
```json
{"order": 23501}
```

## Order status
Parameters: `key`, `action=status`, `order`
```json
{"charge":"0.2780","start_count":"3572","status":"Partial","remains":"157","currency":"USD"}
```

## Multiple orders status
Parameters: `key`, `action=status`, `orders=1,10,100` (up to 100)
```json
{"1":{"charge":"0.2780","start_count":"3572","status":"Partial","remains":"157","currency":"USD"},"10":{"error":"Incorrect order ID"}}
```

## Create refill
Parameters: `key`, `action=refill`, `order`
```json
{"refill": 1}
```

## Refill status
Parameters: `key`, `action=refill_status`, `refill`
```json
{"status": "Completed"}
```

## Cancel orders
Parameters: `key`, `action=cancel`, `orders=9,10` (up to 100)
```json
[{"order":9,"cancel":2},{"order":10,"cancel":{"error":"Cancel is not available for this service."}}]
```

## User balance
Parameters: `key`, `action=balance`
```json
{"balance":"100.8429","currency":"USD"}
```

## curl
```bash
curl -X POST https://streamliftsmm.com/api/v2 --data-urlencode "key=$SMM_API_KEY" -d action=balance
```

## PHP
```php
$response = file_get_contents('https://streamliftsmm.com/api/v2', false, stream_context_create(['http' => [
    'method'  => 'POST',
    'header'  => 'Content-type: application/x-www-form-urlencoded',
    'content' => http_build_query(['key' => 'YOUR_KEY', 'action' => 'balance']),
]]));
print_r(json_decode($response, true));
```
