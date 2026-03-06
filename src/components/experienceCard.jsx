import Button from "./Button";

function ExperienceCard({ item ,buttonText}) {
  return (
        <div className="d-flex flex-column flex-md-row gap-4 p-4 mb-4 hero-card">
      
      <img
        src={item.image}
        alt={item.title}
        className="rounded-4 img-fluid"
        width="200"
      />

      <div className="flex-grow-1">
        <span className="badge bg-secondary mb-2 rounded-5">
          {item.period}
        </span>

        <h3 className="text-white mt-2">{item.title}</h3>
        <p className="text-light mb-1 fs-5">{item.role}</p>
        <p className="text-light">{item.company}</p>
      </div>

      <div className="align-self-md-center text-md-end">
        <Button text ={buttonText} />
      </div>

    </div>
  );
}

export default ExperienceCard;
