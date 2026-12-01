import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "clients"))
from streamlift import Streamlift, StreamliftError

URL, LINK = "http://127.0.0.1:8765", "https://example.com/a?b=1&c=2"
c = Streamlift("test", URL)
assert c.services()[0]["service"] == 1
assert c.add(1, LINK, quantity=100)["order"] == 23501
assert c.add(1, LINK, comments=["one", "two"])["order"] == 23501
assert c.status(1)["status"] == "Partial"
assert "error" in c.statuses([1, 10])["10"]
assert c.refill(1)["refill"] == 1
assert c.refill_status(1)["status"] == "Completed"
assert c.cancel([9, 10])[0]["cancel"] == 2
assert c.balance()["currency"] == "USD"
try:
    Streamlift("wrong", URL).balance()
    raise SystemExit("expected error")
except StreamliftError as e:
    assert str(e) == "Invalid API key"
print("Python client OK")
