import educationData from "../educationData";
import ExperienceCard from "./experienceCard";
import Heading from "./Heading";

function EducationSection() {
  return (
    <section className="education-section py-5" id="education">
     <div className="text-center mb-5">
       <Heading subtitle="PHD, MASTER AND BACHELO" title="Education"/>
     </div>
      <div className="container text-md-start text-center">
        {educationData.map((item) => (
          <ExperienceCard  key = {item.id} item={item} buttonText = "Admission" />
        ))}

      </div>
    </section>
  );
}

export default EducationSection;