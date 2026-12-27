"""Vendor Risk: localized fictional supplier qualification reference and menu context."""
from html.parser import HTMLParser
from pathlib import Path
from unittest import TestCase, main

ROOT = Path(__file__).resolve().parents[1]
ORIGIN = "https://ziontechgroup.com/"
BASE = ORIGIN + "vendor-onboarding-copilot/"
EXPECTED = {
    "en": (BASE + "#onboarding-example", "en", "Review a fictional supplier qualification example"),
    "pt": (BASE + "index-pt-br.html#onboarding-example", "pt-BR", "Revisar um exemplo fictício de qualificação de fornecedor"),
    "es": (BASE + "index-es.html#onboarding-example", "es", "Revisar un ejemplo ficticio de cualificación de un proveedor"),
    "fr": (BASE + "index-fr.html#onboarding-example", "fr", "Examiner un exemple fictif de qualification d’un fournisseur"),
    "de": (BASE + "index-de.html#onboarding-example", "de", "Ein fiktives Beispiel zur Lieferantenqualifikation prüfen"),
}
NATIVE = ["ai-compliance-auditor", "security-awareness-coach", "zion-ai-threat-modeler", "synthetic-data-lab"]
ENGLISH = ["zion-ai-procurement", "zion-ai-compliance-monitor", "zion-ai-threat-intel", "zion-ai-contract-review", "zion-ai-legal-ops"]


class ExampleLinks(HTMLParser):
    def __init__(self):
        super().__init__()
        self.current = None
        self.links = []
        self.details = 0
        self.nav = []
        self.native_links = []
        self.english_links = []
        self.page_lang = None

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "html":
            self.page_lang = attrs.get("lang")
        if tag == "details":
            self.details += 1
        if tag == "nav":
            self.nav.append((attrs.get("class", "").split(), attrs.get("lang")))
        if tag == "a":
            href = attrs.get("href", "")
            native = bool(self.nav and "tools" in self.nav[-1][0])
            in_english_nav = any(lang == "en" for _, lang in self.nav)
            if native:
                self.native_links.append(href)
            if self.details and in_english_nav:
                self.english_links.append(href)
            if href.startswith(BASE):
                self.current = [href, attrs.get("hreflang"), [], native, self.details, in_english_nav]

    def handle_data(self, data):
        if self.current is not None:
            self.current[2].append(data)

    def handle_endtag(self, tag):
        if tag == "a" and self.current is not None:
            href, language, label, native, details, in_english_nav = self.current
            self.links.append((href, language, "".join(label).strip(), native, details, in_english_nav))
            self.current = None
        if tag == "nav" and self.nav:
            self.nav.pop()
        if tag == "details":
            self.details -= 1


class LocalizedQualificationExampleLink(TestCase):
    def test_native_supplier_qualification_example_destination(self):
        for locale, expected in EXPECTED.items():
            with self.subTest(locale=locale):
                path = "index.html" if locale == "en" else f"{locale}/index.html"
                parser = ExampleLinks()
                parser.feed((ROOT / path).read_text(encoding="utf-8"))
                suffix = "" if locale == "en" else locale + "/"
                expected_native = [ORIGIN + app + "/" + suffix for app in NATIVE]
                expected_english = [ORIGIN + app + "/" for app in ENGLISH]
                expected_native.append(expected[0])
                context = (True, 0, False)
                self.assertEqual(parser.page_lang, "en" if locale == "en" else expected[1])
                self.assertEqual(parser.links, [expected + context])
                self.assertEqual(parser.native_links, expected_native)
                self.assertEqual(parser.english_links, expected_english)


if __name__ == "__main__":
    main()
