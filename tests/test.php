<?php
require __DIR__ . '/../clients/Streamlift.php';
function check($ok, $what) { if (!$ok) { fwrite(STDERR, "FAIL: $what\n"); exit(1); } }
$url = 'http://127.0.0.1:8765'; $link = 'https://example.com/a?b=1&c=2';
$c = new Streamlift('test', $url);
check($c->services()[0]['service'] === 1, 'services');
check($c->add(1, $link, 100)['order'] === 23501, 'add');
check($c->add(1, $link, null, ['one', 'two'])['order'] === 23501, 'comments');
check($c->status(1)['status'] === 'Partial', 'status');
check(isset($c->statuses([1, 10])['10']['error']), 'statuses');
check($c->refill(1)['refill'] === 1, 'refill');
check($c->refillStatus(1)['status'] === 'Completed', 'refill status');
check($c->cancel([9, 10])[0]['cancel'] === 2, 'cancel');
check($c->balance()['currency'] === 'USD', 'balance');
try { (new Streamlift('wrong', $url))->balance(); check(false, 'error'); }
catch (StreamliftException $e) { check($e->getMessage() === 'Invalid API key', 'error message'); }
echo "PHP client OK\n";
