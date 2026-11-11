import json
import os
import re
import urllib.parse
import urllib.request
from html.parser import HTMLParser

BASE_URL = "https://josiestargazer.wordpress.com"
WP_API_BASE = "https://public-api.wordpress.com/wp/v2/sites/josiestargazer.wordpress.com"
OUT_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "old_website_content")
IMG_DIR = os.path.join(OUT_DIR, "images")

os.makedirs(IMG_DIR, exist_ok=True)

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
}

def fetch_url(url, as_bytes=False):
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=20) as resp:
        data = resp.read()
        return data if as_bytes else data.decode("utf-8", errors="replace")

def strip_html(html_text):
    text = re.sub(r"<br\s*/?>", "\n", html_text, flags=re.I)
    text = re.sub(r"</p>", "\n\n", text, flags=re.I)
    text = re.sub(r"</h[1-6]>", "\n\n", text, flags=re.I)
    text = re.sub(r"<li>", "- ", text, flags=re.I)
    text = re.sub(r"</li>", "\n", text, flags=re.I)
    text = re.sub(r"<[^>]+>", "", text)
    import html
    text = html.unescape(text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()

def slugify(s):
    s = re.sub(r"[^a-zA-Z0-9_-]+", "-", s).strip("-").lower()
    return s or "item"

downloaded_images = {}

def download_image(img_url):
    # Remove query params like ?w=300 to get full resolution
    parsed = urllib.parse.urlparse(img_url)
    clean_url = f"{parsed.scheme}://{parsed.netloc}{parsed.path}"
    if clean_url in downloaded_images:
        return downloaded_images[clean_url]
    filename = os.path.basename(parsed.path)
    if not filename or "." not in filename:
        filename = f"image_{len(downloaded_images)+1}.jpg"
    # Ensure unique filename
    base, ext = os.path.splitext(filename)
    local_name = filename
    counter = 1
    while os.path.exists(os.path.join(IMG_DIR, local_name)) and local_name not in downloaded_images.values():
        local_name = f"{base}_{counter}{ext}"
        counter += 1
    local_path = os.path.join(IMG_DIR, local_name)
    try:
        img_bytes = fetch_url(clean_url, as_bytes=True)
        with open(local_path, "wb") as f:
            f.write(img_bytes)
        downloaded_images[clean_url] = local_name
        print(f"Downloaded image: {clean_url} -> {local_name} ({len(img_bytes)} bytes)")
        return local_name
    except Exception as e:
        print(f"Failed to download {clean_url}: {e}")
        return None

def main():
    summary_md = [
        "# Archief Oude Website: Josie Stargazer (`josiestargazer.wordpress.com`)",
        "",
        "Dit bestand bevat alle geëxtraheerde teksten, pagina's, berichten en gekoppelde foto's van de bestaande website `https://josiestargazer.wordpress.com/`.",
        ""
    ]

    all_image_urls = set()

    for endpoint in ["pages", "posts", "media"]:
        url = f"{WP_API_BASE}/{endpoint}?per_page=100"
        print(f"Fetching {url} ...")
        try:
            raw = fetch_url(url)
            items = json.loads(raw)
            with open(os.path.join(OUT_DIR, f"wp_{endpoint}.json"), "w", encoding="utf-8") as f:
                json.dump(items, f, indent=2, ensure_ascii=False)
            print(f"Found {len(items)} items in {endpoint}")

            if endpoint in ["pages", "posts"]:
                summary_md.append(f"## {endpoint.capitalize()} ({len(items)})")
                summary_md.append("")
                for item in items:
                    title = strip_html(item.get("title", {}).get("rendered", "Untitled"))
                    link = item.get("link", "")
                    slug = item.get("slug", slugify(title))
                    content_html = item.get("content", {}).get("rendered", "")
                    content_text = strip_html(content_html)

                    # Find images in content_html
                    for m in re.findall(r'https?://[^\s"\'<>]+?\.(?:jpg|jpeg|png|webp|gif)', content_html, flags=re.I):
                        if "josiestargazer" in m or "wp.com" in m or "wordpress.com" in m:
                            all_image_urls.add(m)

                    summary_md.append(f"### {title}")
                    summary_md.append(f"- **Originele URL:** {link}")
                    summary_md.append(f"- **Slug:** `{slug}`")
                    summary_md.append("")
                    summary_md.append(content_text)
                    summary_md.append("")
                    summary_md.append("---")
                    summary_md.append("")

                    # Also write individual page file
                    page_dir = os.path.join(OUT_DIR, endpoint)
                    os.makedirs(page_dir, exist_ok=True)
                    with open(os.path.join(page_dir, f"{slug}.md"), "w", encoding="utf-8") as pf:
                        pf.write(f"# {title}\n\nOriginele URL: {link}\n\n{content_text}\n")
                    with open(os.path.join(page_dir, f"{slug}.html"), "w", encoding="utf-8") as hf:
                        hf.write(content_html)

            elif endpoint == "media":
                for item in items:
                    src = item.get("source_url")
                    if src:
                        all_image_urls.add(src)
        except Exception as e:
            print(f"Error fetching {endpoint}: {e}")

    # Also scrape homepage HTML directly in case widgets/headers have extra text or images
    try:
        home_html = fetch_url(BASE_URL)
        with open(os.path.join(OUT_DIR, "homepage_raw.html"), "w", encoding="utf-8") as f:
            f.write(home_html)
        for m in re.findall(r'https?://[^\s"\'<>]+?\.(?:jpg|jpeg|png|webp|gif)', home_html, flags=re.I):
            if "josiestargazer.wordpress.com/wp-content/uploads" in m or "josiestargazer.files.wordpress.com" in m:
                all_image_urls.add(m)
    except Exception as e:
        print(f"Error fetching homepage directly: {e}")

    summary_md.append("## Gedownloade Foto's & Media")
    summary_md.append("")
    for img_url in sorted(all_image_urls):
        local_name = download_image(img_url)
        if local_name:
            summary_md.append(f"- `{local_name}` (Bron: `{img_url}`)")

    with open(os.path.join(OUT_DIR, "overzicht_oude_website.md"), "w", encoding="utf-8") as f:
        f.write("\n".join(summary_md))
    print("Done! Saved to", OUT_DIR)

if __name__ == "__main__":
    main()
