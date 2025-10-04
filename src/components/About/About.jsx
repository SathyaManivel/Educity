import "./About.css";
import about from "../../assets/graduate.jpg";
import play_icon from "../../assets/icon2.png";

export default function About() {
  return (
    <div className="about">
      <div className="about-left">
        <img src={about} alt="" className="about-img" />
        <img src={play_icon} alt="" className="play-icon" />
      </div>
      <div className="about-right">
        <h3>ABOUT UNIVERSITY</h3>
        <h2>Nuturing Tomorrow's Leaders</h2>
        <p>
          Edusity is a Canadian-based, multi-disciplinary online learning
          platform designed to make education accessible to a wide audience.
          Targeting freelance instructors, individual students, businesses, and
          educational institutions, Edusity provides a flexible, secure, and
          interactive online learning environment. With features like a virtual
          classroom, live webinars, and customizable Learning Management Systems
          (LMS).
        </p>
        <p>
          Edusity empowers independent educators to share their knowledge and
          helps companies and schools deliver effective training and course
          materials. Through its proprietary cloud-based technology and a
          strategic merger with academic consultancy The Babb Group in 2022,
          Edusity offers a powerful and engaging platform for both content
          delivery and curriculum development. Its user-friendly and
          feature-rich system is aimed at removing barriers to education for all
          learners and knowledge-sharers
        </p>
        <p>
          Edusity provides features like an interactive whiteboard, webcam and
          chat functions, gamification tools, and robust analytics to enhance
          the online learning experience. A strategic merger with the academic
          consultancy The Babb Group in 2022 further solidified its commitment
          to combining powerful technology with strong pedagogical principles.
        </p>
      </div>
    </div>
  );
}
