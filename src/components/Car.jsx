const Car = ({ make, model, year, price }) => {
  return (
    <li className="car-row">
      <div>
        <strong>Make : {make}</strong>
        <div className="muted">Model : {model}</div>
      </div>

      <span className="muted"> Year : {year} </span>

      <span className="price">
        Price : {Number(price).toLocaleString()}
      </span>
    </li>
  );
};

export default Car;
