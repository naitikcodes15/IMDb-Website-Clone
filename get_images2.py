import urllib.request
import re

def get_bing_images(query):
    url = "https://www.bing.com/images/search?q=" + urllib.parse.quote(query)
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    try:
        html = urllib.request.urlopen(req).read().decode('utf-8')
        links = re.findall(r'murl&quot;:&quot;(.*?)&quot;', html)
        return [l for l in links if 'themoviedb.org' in l or 'tmdb.org' in l][:5]
    except:
        return []

print("Sydney:", get_bing_images("site:themoviedb.org sydney sweeney"))
print("Tom:", get_bing_images("site:themoviedb.org tom holland"))
print("Dakota:", get_bing_images("site:themoviedb.org dakota johnson"))
print("Ana:", get_bing_images("site:themoviedb.org ana de armas"))
print("Penelope:", get_bing_images("site:themoviedb.org penelope cruz"))
