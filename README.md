# Streamliftsmm tools and API clients

- `web/`     static pages: two calculators and the API docs page
- `docs/`    API reference (Markdown)
- `clients/` PHP, Python and JavaScript API clients with no third-party packages
- `tests/`   offline tests against a mock API (no real key or orders)

## Preview
    cd web && python3 -m http.server 8000

## Test
    sh tests/run.sh

## Before publishing
- Confirm that `rate` is the price per 1000 units. The calculator and docs assume it.
- Choose the page URLs, then add `<link rel="canonical">` to each page and list them in your sitemap.
- Add a LICENSE file if this repository will be public.
- Never commit an API key.
