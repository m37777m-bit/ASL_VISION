"""Group sign demonstrations into dictionary entries."""

from starter_vocabulary import STARTER_ALIASES, STARTER_TOPICS

ENTRY_FIELDS = (
    "description",
    "example_english",
    "example_asl",
    "usage_notes",
    "register",
)
HELLO_DETAILS = {
    "description": "A greeting used when you see or meet someone.",
    "example_english": "Hello! My name is Maya.",
    "example_asl": "HELLO. MY NAME M-A-Y-A.",
    "usage_notes": "Use it to greet someone or start a conversation, such as when you meet a classmate or introduce yourself.",
    "register": "Neutral. Suitable in casual and formal settings.",
}
HELLO_PRIMARY = {
    "video_source_url": "https://www.youtube-nocookie.com/embed/FVjpLa8GqeM",
    "video_creator": "Signs (Dr. Bill Vicars)",
    "video_license_url": None,
}
HELLO_SEED_SOURCES = {
    HELLO_PRIMARY["video_source_url"],
    (
        "https://github.com/StudioGalt/Sign-Language-Mocap-Archive/blob/main/"
        "SG%20ASL%20Dictionary/ASL%20H/SG%20ASL%20Hello%202024-6-9%20Upload/"
        "Documentation/SG%20ASL%20Hello%202024-6-9%20CC.mp4"
    ),
    "https://commons.wikimedia.org/wiki/File:Hello1.ogv",
    "https://commons.wikimedia.org/wiki/File%3AHello1.ogv",
    "https://upload.wikimedia.org/wikipedia/commons/d/d3/Hello1.ogv",
    "https://www.youtube.com/embed/FVjpLa8GqeM",
}


def search_text(value):
    return value.strip().casefold().replace("’", "'").rstrip("?").rstrip()


def build_dictionary(rows, query="", topic=""):
    entries = {}
    for row in rows:
        label = row["label"].strip()
        title = (row.get("entry_label") or "").strip() or label
        key = search_text(title)
        entry = entries.setdefault(key, {"id": key, "label": title, "variants": []})

        row_topic = (row.get("topic") or "").strip()
        if row_topic in STARTER_TOPICS:
            entry.setdefault("topic", row_topic)

        for field in ENTRY_FIELDS:
            value = (row.get(field) or "").strip()
            if value and field not in entry:
                entry[field] = value

        variant = {
            "id": row["id"],
            "label": label,
            "variant_name": row.get("variant_name"),
            "variant_notes": row.get("variant_notes"),
            "video_source_url": row.get("video_source_url"),
            "video_creator": row.get("video_creator"),
            "video_license_url": row.get("video_license_url"),
        }
        if key == "hello" and variant["video_source_url"] in HELLO_SEED_SOURCES:
            variant.update(HELLO_PRIMARY)
        entry["variants"].append(variant)

    hello = entries.setdefault("hello", {"id": "hello", "label": "HELLO", "variants": []})
    for field, value in HELLO_DETAILS.items():
        hello.setdefault(field, value)

    for starter_topic, words in STARTER_TOPICS.items():
        for label, (meaning, example, usage) in words.items():
            key = search_text(label)
            entry = entries.setdefault(key, {"id": key, "label": label, "variants": []})
            entry.setdefault("topic", starter_topic)
            entry.setdefault("description", meaning)
            entry.setdefault("example_english", example)
            entry.setdefault("usage_notes", usage)
            entry["aliases"] = STARTER_ALIASES.get(label, ())
            if label == "WHAT’S UP?":
                entry.setdefault("register", "Informal. Often used with friends.")

    query = search_text(query)
    matches = []
    for entry in entries.values():
        if topic and entry.get("topic") != topic:
            continue

        labels = [entry["label"], *entry.get("aliases", ())]
        for variant in entry["variants"]:
            labels.extend([variant["label"], variant["variant_name"] or ""])
        if any(query in search_text(label) for label in labels):
            matches.append(entry)

    return sorted(matches, key=lambda entry: search_text(entry["label"]))
