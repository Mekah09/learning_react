function CardProps({ avatar, name, role, }) {
  return (
  <div className="card">
      <img src={avatar} alt={name} className="card-image" />
      <div className="card-content">
        <h2 className="card-title">{name}</h2>
        <p className="card-description">{role}</p>
      </div>
    </div>
  );
}

export default CardProps;