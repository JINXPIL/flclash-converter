"""Run with python3 tests/test_mihomo_routes.py (PyYAML)."""
from pathlib import Path
import yaml

root = Path(__file__).resolve().parents[1]
html = (root / "index.html").read_text(encoding="utf-8")
template = html.split('id="tpl-crimea-rules">', 1)[1].split("</script>", 1)[0]
ultimate = yaml.safe_load((root / "MIHOMO/ULTIMATE.yml").read_bytes())
groups = {g["name"]: g for g in ultimate["proxy-groups"]}
assert groups["MEDIA"]["proxies"][0] == "🚀 Выбор сервера"
assert 'name: "MEDIA"' in html
for doc in (ultimate, yaml.safe_load(template)):
    rules = doc["rules"]
    for domain in ("gemini.google.com", "push.clients6.google.com", "content-push.googleapis.com"):
        matches = [r.split(",")[-1] for r in rules if "," + domain + "," in r]
        assert matches == ["🤖 Premium AI (Auto)"], (domain, matches)
    for service in ("telegram", "youtube", "tiktok"):
        assert "GEOSITE," + service + ",MEDIA" in rules
    assert "GEOIP,telegram,MEDIA" in rules
    assert "DOMAIN-SUFFIX,mtalk.google.com,DIRECT" in rules

routing = (root / "MIHOMO/routing.yaml").read_bytes()
assert routing == (root / "tests/rules/mihomo-rules-v5.yaml").read_bytes()
providers = yaml.safe_load(routing)["rule-providers"]
assert "push.clients6.google.com" not in providers["system-domains"]["payload"]
assert {"+.google.com", "+.googleapis.com"} <= set(providers["proxy-domains"]["payload"])
print("OK: embedded template, ULTIMATE, routing and reference profile")
