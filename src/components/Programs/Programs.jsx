import "./Programs.css";
import program_1 from "../../assets/pro1.webp";
import program_2 from "../../assets/pro2.jpeg";
import program_3 from "../../assets/pro3.webp";
import icon from'../../assets/gicon.png';

export default function Programs() {
  return (
    <div className="programs">
      <div className="program">
        <img src={program_1} alt="" />
        <div className="caption">
          <img src={icon} alt="" />
          <p>Graduate</p>
        </div>
      </div>

      <div className="program">
        <img src={program_2} alt="" />
        <div className="caption">
          <img src={icon} alt="" />
          <p>Graduate</p>
        </div>
      </div>

      <div className="program">
        <img src={program_3} alt="" />
        <div className="caption">
          <img src={icon} alt="" />
          <p>Graduate</p>
        </div>
      </div>
    </div>
  );
}
