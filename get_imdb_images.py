import urllib.request
import re

def get_imdb_images(name, nm_id):
    url = f"https://www.imdb.com/name/{nm_id}/mediaindex"
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    try:
        html = urllib.request.urlopen(req).read().decode('utf-8')
        # find m.media-amazon.com links
        links = re.findall(r'https://m\.media-amazon\.com/images/M/[A-Za-z0-9_@.,]+_V1_\.jpg', html)
        return list(set(links))[:5]
    except Exception as e:
        print("Error:", e)
        return []

print("Sydney:", get_imdb_images("Sydney Sweeney", "nm2858875"))
print("Tom:", get_imdb_images("Tom Holland", "nm4043618"))
print("Dakota:", get_imdb_images("Dakota Johnson", "nm0424880"))
print("Ana:", get_imdb_images("Ana de Armas", "nm1869101"))
print("Penelope:", get_imdb_images("Penelope Cruz", "nm0004851"))
