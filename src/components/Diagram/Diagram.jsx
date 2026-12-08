import './Diagram.css';


export function ProgressBar(props) {
  return (
    <div className="progress_bar">
      <div className="progress_bar_fill" style={{ width: props.value + '%' }} />
    </div>
  );
}
