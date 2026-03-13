interface TourProps {
  id: string;
  name: string;
  info: string;
  onRemove: (id: string) => void;
}

const Tour: React.FC<TourProps> = ({ id, name, info, onRemove }) => {
  return (
    <div className="tour-card">
      <h3>{name}</h3>
      <p>{info}</p>
      <button onClick={() => onRemove(id)}>Remove</button>
    </div>
  );
};

export default Tour;