import requests

def get_wiki_images(title):
    url = "https://en.wikipedia.org/w/api.php"
    params = {
        "action": "query",
        "prop": "images",
        "titles": title,
        "format": "json",
        "imlimit": 20
    }
    res = requests.get(url, params=params).json()
    pages = res.get("query", {}).get("pages", {})
    images = []
    for page_id, page in pages.items():
        if "images" in page:
            for img in page["images"]:
                title = img["title"]
                if title.lower().endswith((".jpg", ".png", ".jpeg")):
                    images.append(title)
    
    urls = []
    for img_title in images:
        img_params = {
            "action": "query",
            "titles": img_title,
            "prop": "imageinfo",
            "iiprop": "url",
            "format": "json"
        }
        res2 = requests.get(url, params=img_params).json()
        pages2 = res2.get("query", {}).get("pages", {})
        for page_id, page in pages2.items():
            if "imageinfo" in page:
                urls.append(page["imageinfo"][0]["url"])
    return urls

print("Sydney:", get_wiki_images("Sydney Sweeney"))
print("Tom:", get_wiki_images("Tom Holland"))
print("Ana:", get_wiki_images("Ana de Armas"))
print("Penelope:", get_wiki_images("Penélope Cruz"))
