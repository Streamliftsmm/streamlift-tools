# API clients

Set your key as an environment variable (`SMM_API_KEY`). Full reference: [../docs/API.md](../docs/API.md).

Python
```python
import os
from streamlift import Streamlift
print(Streamlift(os.environ["SMM_API_KEY"]).balance())
```

JavaScript (Node 18+)
```js
import { Streamlift } from './streamlift.mjs';
console.log(await new Streamlift(process.env.SMM_API_KEY).balance());
```

PHP
```php
require 'Streamlift.php';
print_r((new Streamlift(getenv('SMM_API_KEY')))->balance());
```

Methods: services, add, status, statuses, refill, refill status, cancel, balance.
`add` places a real, paid order.
