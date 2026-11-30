import Head from 'next/head'
import { useEffect, useState } from 'react'
import { uploadMultiple as apiUploadMultiple } from '../lib/api'

export default function UploadPage() {
  const [singleFile, setSingleFile] = useState(null)
  const [multipleFiles, setMultipleFiles] = useState([])
  const [message, setMessage] = useState('')
  const [uploadedUrl, setUploadedUrl] = useState('')
  const [progress, setProgress] = useState(0)
  const [previewSrc, setPreviewSrc] = useState('')

  useEffect(() => () => {
    if (previewSrc) URL.revokeObjectURL(previewSrc)
  }, [previewSrc])

  function handleSingleUpload(e) {
    e.preventDefault()
    if (!singleFile) {
      setMessage('Select a file first')
      return
    }

    const fd = new FormData()
    fd.append('file', singleFile)

    const xhr = new XMLHttpRequest()
    xhr.open('POST', '/api/upload/image', true)
    setMessage('Uploading image…')

    xhr.upload.onprogress = function (ev) {
      if (ev.lengthComputable) setProgress(Math.round((ev.loaded / ev.total) * 100))
    }

    xhr.onload = function () {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const json = JSON.parse(xhr.responseText)
          setUploadedUrl(json.Url || json.url || '')
          setMessage('Upload successful')
        } catch (err) {
          setMessage('Upload succeeded but the response could not be read.')
        }
      } else {
        setMessage(`Upload failed: ${xhr.statusText || 'server error'}`)
      }
      setProgress(0)
    }

    xhr.onerror = function () {
      setMessage('Upload failed because the server could not be reached.')
      setProgress(0)
    }

    xhr.send(fd)
  }

  async function handleMultipleUpload(e) {
    e.preventDefault()
    if (multipleFiles.length === 0) {
      setMessage('Select files first')
      return
    }
    try {
      setMessage('Uploading files…')
      await apiUploadMultiple(multipleFiles)
      setMessage('Multiple upload successful')
    } catch (err) {
      setMessage(`Upload failed: ${err.message}`)
    }
  }

  function onSingleFileChange(e) {
    const file = e.target.files && e.target.files[0]
    setSingleFile(file || null)
    setUploadedUrl('')
    setPreviewSrc(file ? URL.createObjectURL(file) : '')
  }

  return (
    <>
      <Head>
        <title>Upload | Ksar Capital</title>
        <meta name="description" content="Upload files to Ksar Capital." />
      </Head>
      <header className="page-heading">
        <p className="eyebrow">Client tools</p>
        <h1>Upload files</h1>
        <p className="lead">Choose an image or select multiple files to upload.</p>
      </header>
      <div className="upload-grid">
        <section className="content-card upload-card" aria-labelledby="single-upload-heading">
          <h2 id="single-upload-heading">Upload a single image</h2>
          <p className="muted-copy">Upload an image and receive a shareable URL.</p>
          <form onSubmit={handleSingleUpload}>
            <label className="field-label" htmlFor="single-file">Choose an image</label>
            <input id="single-file" type="file" accept="image/*" onChange={onSingleFileChange} />
            <button className="button button-primary" type="submit" disabled={!singleFile || progress > 0}>Upload image</button>
          </form>
          {previewSrc && <img className="upload-preview" src={previewSrc} alt="Preview of selected image" />}
          {progress > 0 && (
            <div className="progress-track" role="progressbar" aria-label="Image upload progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow={progress}>
              <div className="progress-value" style={{width: `${progress}%`}} />
            </div>
          )}
          {uploadedUrl && <p className="upload-result">Uploaded: <a href={uploadedUrl}>{uploadedUrl}</a></p>}
        </section>

        <section className="content-card upload-card" aria-labelledby="multiple-upload-heading">
          <h2 id="multiple-upload-heading">Upload multiple files</h2>
          <p className="muted-copy">Select multiple files to upload them together.</p>
          <form onSubmit={handleMultipleUpload}>
            <label className="field-label" htmlFor="multiple-files">Choose files</label>
            <input id="multiple-files" type="file" multiple onChange={e => setMultipleFiles(Array.from(e.target.files || []))} />
            {multipleFiles.length > 0 && <p className="muted-copy">{multipleFiles.length} file{multipleFiles.length === 1 ? '' : 's'} selected</p>}
            <button className="button button-primary" type="submit" disabled={multipleFiles.length === 0}>Upload files</button>
          </form>
        </section>
      </div>
      <p className="status-message" role="status" aria-live="polite">{message}</p>
    </>
  )
}
