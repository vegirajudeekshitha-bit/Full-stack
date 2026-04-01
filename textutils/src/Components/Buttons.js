export default function Buttons(props) {
  return (
    <div>
      <div className="btn-group" role="group" aria-label="Basic mixed styles example">
  <button type="button" className="btn btn-danger" onClick={props.onToUpper}>ToUpper</button>
  <button type="button" className="btn btn-warning" onClick={props.onToLower}>ToLower</button>
  <button type="button" className="btn btn-success" onClick={props.onClear}>Clear</button>
  <button type="button" className="btn btn-primary" onClick={props.onReverse}>Reverse</button>
  <button type="button" className="btn btn-secondary" onClick={props.onLength}>Length</button>
</div>
    </div>
  )
}

