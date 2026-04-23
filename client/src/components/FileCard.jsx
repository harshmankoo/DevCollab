 export default function FileCard ({file}){
    return(
        <>
        <div className="card">
  <div>
    <h3>{file.name}</h3>
    <p>{file.type}</p>
  </div>

  <div>
    <p>{file.size}</p>
    <p>{file.uploadedBy}</p>
    <p>{file.date}</p>
  </div>

  <span>{file.category}</span>
</div>

        </>
    )
}