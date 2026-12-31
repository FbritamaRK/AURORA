// Mengunduh foto berlisensi bebas dari Wikimedia Commons ke public/images
import { existsSync } from 'node:fs'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
const list = JSON.parse(await readFile('src/credits.json', 'utf8'))
await mkdir('public/images', { recursive: true })
for (const { name, file, width, url } of list) {
  if (existsSync(`public/images/${name}.jpg`)) continue
  try {
    const res = await fetch(url ?? `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${width}`, { headers: { 'User-Agent': 'aurora-landing/1.0 (local project)' } })
    if (!res.ok || !res.headers.get('content-type')?.startsWith('image/')) throw new Error(res.status)
    await writeFile(`public/images/${name}.jpg`, Buffer.from(await res.arrayBuffer()))
    console.log('OK   ', name)
  } catch (e) { console.log('GAGAL', name, e.message) }
  await new Promise(r => setTimeout(r, 1500))
}
