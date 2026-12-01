"""Offline mock of the documented API, for tests only."""
import json
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.parse import parse_qs


class Handler(BaseHTTPRequestHandler):
    def do_POST(self):
        p = {k: v[0] for k, v in parse_qs(self.rfile.read(int(self.headers["Content-Length"])).decode()).items()}
        a = p.get("action")
        if p.get("key") != "test":
            r = {"error": "Invalid API key"}
        elif a == "services":
            r = [{"service": 1, "name": "Followers"}]
        elif a == "add":
            ok = p.get("service") == "1" and p.get("link") == "https://example.com/a?b=1&c=2" and (p.get("quantity") == "100" or p.get("comments") == "one\ntwo")
            r = {"order": 23501} if ok else {"error": "bad add"}
        elif a == "status" and "orders" in p:
            r = {"1": {"status": "Partial"}, "10": {"error": "Incorrect order ID"}} if p["orders"] == "1,10" else {"error": "bad"}
        elif a == "status" and p.get("order") == "1":
            r = {"status": "Partial"}
        elif a == "refill" and p.get("order") == "1":
            r = {"refill": 1}
        elif a == "refill_status" and p.get("refill") == "1":
            r = {"status": "Completed"}
        elif a == "cancel" and p.get("orders") == "9,10":
            r = [{"order": 9, "cancel": 2}, {"order": 10, "cancel": {"error": "x"}}]
        elif a == "balance":
            r = {"balance": "100.8429", "currency": "USD"}
        else:
            r = {"error": "Unknown request"}
        body = json.dumps(r).encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *args):
        pass


HTTPServer(("127.0.0.1", 8765), Handler).serve_forever()
