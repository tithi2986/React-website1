import experienceData from "../experienceData";
import ExperienceCard from "./experienceCard";
import Heading from "./Heading";

function ExperienceSection() {
  return (
    <section className="experience-section py-5" id="experience">
     <div className="text-center mb-5">
       <Heading subtitle="OVER 10 YEARS OF EXPERIENCE" title="My Experience"/>
     </div>
      <div className="container">
        {experienceData.map((item) => (
          <ExperienceCard key ={item.id} item={item} buttonText="Contact Me"/>
        ))}
      </div>
      
    </section>
  );
}

export default ExperienceSection;
