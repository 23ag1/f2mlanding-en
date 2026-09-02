import pathlib
p = pathlib.Path("/var/www/f2m/app/sitemap.ts")
s = p.read_text(encoding="utf-8")
s = s.replace('''    { url: `${base}/for-business/`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },''',
'''    { url: `${base}/for-business/`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/en/`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/en/for-business/`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },''')
p.write_text(s, encoding="utf-8")
print("sitemap дополнен")
