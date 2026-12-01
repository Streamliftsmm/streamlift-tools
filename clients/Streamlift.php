<?php
/** Streamliftsmm API v2 client (PHP 7.4+, no extensions beyond the defaults). */
class StreamliftException extends RuntimeException {}

class Streamlift
{
    private $key;
    private $url;
    private $timeout;

    public function __construct(string $key, string $url = 'https://streamliftsmm.com/api/v2', int $timeout = 30)
    {
        $this->key = $key;
        $this->url = $url;
        $this->timeout = $timeout;
    }

    private function call(string $action, array $params = []): array
    {
        $context = stream_context_create(['http' => [
            'method'  => 'POST',
            'header'  => 'Content-type: application/x-www-form-urlencoded',
            'content' => http_build_query(['key' => $this->key, 'action' => $action] + $params, '', '&'),
            'timeout' => $this->timeout,
        ]]);
        $body = @file_get_contents($this->url, false, $context);
        if ($body === false) {
            throw new StreamliftException('Request failed');
        }
        $result = json_decode($body, true);
        if (!is_array($result)) {
            throw new StreamliftException('Response was not JSON');
        }
        if (isset($result['error'])) {
            throw new StreamliftException((string) $result['error']);
        }
        return $result;
    }

    private function ids(array $ids): string
    {
        if (count($ids) < 1 || count($ids) > 100) {
            throw new InvalidArgumentException('Send 1 to 100 order IDs');
        }
        return implode(',', $ids);
    }

    public function services(): array { return $this->call('services'); }

    /** Give $quantity, or $comments for Custom Comments services.
     *  Do not retry blindly after a timeout: the order may already exist. */
    public function add(int $service, string $link, ?int $quantity = null, ?array $comments = null): array
    {
        if (($quantity === null) === ($comments === null)) {
            throw new InvalidArgumentException('Give exactly one of quantity or comments');
        }
        $extra = $comments === null ? ['quantity' => $quantity] : ['comments' => implode("\n", $comments)];
        return $this->call('add', ['service' => $service, 'link' => $link] + $extra);
    }

    public function status(int $order): array { return $this->call('status', ['order' => $order]); }
    public function statuses(array $orders): array { return $this->call('status', ['orders' => $this->ids($orders)]); }
    public function refill(int $order): array { return $this->call('refill', ['order' => $order]); }
    public function refillStatus(int $refill): array { return $this->call('refill_status', ['refill' => $refill]); }
    public function cancel(array $orders): array { return $this->call('cancel', ['orders' => $this->ids($orders)]); }
    public function balance(): array { return $this->call('balance'); }
}
