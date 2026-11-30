const API_PREFIX = '/api'

export async function uploadSingle(file) {
  const fd = new FormData()
  fd.append('file', file)

  const res = await fetch(`${API_PREFIX}/upload/single`, {
    method: 'POST',
    body: fd
  })

  if (!res.ok) throw new Error(await res.text())
  return res
}

export async function uploadMultiple(files) {
  const fd = new FormData()
  files.forEach((f) => fd.append('files', f))

  const res = await fetch(`${API_PREFIX}/upload/multiple`, {
    method: 'POST',
    body: fd
  })

  if (!res.ok) throw new Error(await res.text())
  return res
}

export async function uploadImage(file) {
  const fd = new FormData()
  fd.append('file', file)

  const res = await fetch(`${API_PREFIX}/upload/image`, {
    method: 'POST',
    body: fd
  })

  if (!res.ok) throw new Error(await res.text())
  return await res.json()
}

export async function getReport(url) {
  const res = await fetch(`${API_PREFIX}/__ssrsreport?url=${encodeURIComponent(url)}`)
  if (!res.ok) throw new Error(await res.text())
  // return raw text/stream depending on usage
  return await res.text()
}

export async function proxyToSsrs(path) {
  // path should be the path after ssrsproxy/
  const res = await fetch(`${API_PREFIX}/ssrsproxy/${path}`)
  if (!res.ok) throw new Error(await res.text())
  return res
}
