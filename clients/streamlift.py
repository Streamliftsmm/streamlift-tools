"""Streamliftsmm API v2 client (Python 3.8+, standard library only)."""
import json
from urllib.parse import urlencode
from urllib.request import Request, urlopen


class StreamliftError(Exception):
    pass


class Streamlift:
    def __init__(self, key, url="https://streamliftsmm.com/api/v2", timeout=30):
        self.key, self.url, self.timeout = key, url, timeout

    def _call(self, action, **params):
        data = urlencode({"key": self.key, "action": action, **params}).encode()
        request = Request(self.url, data=data, headers={"User-Agent": "streamlift-python"})
        with urlopen(request, timeout=self.timeout) as response:
            body = response.read()
        try:
            result = json.loads(body)
        except ValueError:
            raise StreamliftError("Response was not JSON")
        if isinstance(result, dict) and "error" in result:
            raise StreamliftError(result["error"])
        return result

    @staticmethod
    def _ids(ids):
        ids = list(ids)
        if not 1 <= len(ids) <= 100:
            raise ValueError("Send 1 to 100 order IDs")
        return ",".join(str(i) for i in ids)

    def services(self):
        return self._call("services")

    def add(self, service, link, quantity=None, comments=None):
        """Give quantity, or comments (list) for Custom Comments services.
        Do not retry blindly after a timeout: the order may already exist."""
        if (quantity is None) == (comments is None):
            raise ValueError("Give exactly one of quantity or comments")
        extra = {"quantity": quantity} if comments is None else {"comments": "\n".join(comments)}
        return self._call("add", service=service, link=link, **extra)

    def status(self, order):
        return self._call("status", order=order)

    def statuses(self, orders):
        return self._call("status", orders=self._ids(orders))

    def refill(self, order):
        return self._call("refill", order=order)

    def refill_status(self, refill):
        return self._call("refill_status", refill=refill)

    def cancel(self, orders):
        return self._call("cancel", orders=self._ids(orders))

    def balance(self):
        return self._call("balance")
