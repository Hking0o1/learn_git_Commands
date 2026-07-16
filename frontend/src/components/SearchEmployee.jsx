export default function SearchEmployee({ value, onChange }) {
  return (
    <div className="mb-3 p-2 d-inline-flex gap-3 input-group ">
      <label className="fs-5">Search</label>
      <input
        type="text"
        className="form-control w-75 form-control-dark bg-dark text-light rounded-pill border-primary"
        placeholder="Search by any field..."
        value={value}
        onChange={onChange}
      />
    </div>
  );
}
