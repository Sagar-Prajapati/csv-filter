export default function FileUpload({ onFile }) {
  return (
    <div className="upload-block">
      <label className="upload">
        Upload CSV
        <input
          type="file"
          accept=".csv,text/csv"
          onChange={(e) => {
            const file = e.target.files?.[0]
            if (file) onFile(file)
            e.target.value = ''
          }}
        />
      </label>
      <p className="upload-hint">CSV only, max 5 MB</p>
    </div>
  )
}
