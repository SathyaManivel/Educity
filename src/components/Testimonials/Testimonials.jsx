import "./Testimonials.css";
import next_arrow from "../../assets/arr1.png";
import back_arrow from "../../assets/arr2.png";
import user_1 from "../../assets/user1.webp";
import user_2 from "../../assets/user2.webp";
import user_3 from "../../assets/user3.webp";
import user_4 from "../../assets/user4.png";
import { useRef } from "react";

export default function Testimonials() {
  const slider = useRef();
  let tx = 0;

  const slideForward = () => {
    if (tx > -50) {
      tx -= 25; //25% is the width for all testimonials, To move to the next one,  we have to -25% for that
    }
    slider.current.style.transform = `translateX(${tx}%)`;
  };
  const slideBackward = () => {
    if (tx < 0) {
      tx += 25; //25% is the width for all testimonials, To move to the prevoious one,  we have to +25% for that
    }
    slider.current.style.transform = `translateX(${tx}%)`; //adding styles
  };

  return (
    <div className="testimonials">
      <img
        src={next_arrow}
        alt=""
        className="next-btn"
        onClick={slideForward}
      />
      <img
        src={back_arrow}
        alt=""
        className="back-btn"
        onClick={slideBackward}
      />
      <div className="slider">
        <ul ref={slider}>
          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_1} alt="" />
                <div>
                  <h3>Eva Jackson</h3>
                  <span>Educity, USA</span>
                </div>
              </div>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam
                omnis repellendus, fuga dignissimos mollitia non officiis aut
                officia alias natus et voluptatum vero modi ipsam?
              </p>
            </div>
          </li>

          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_2} alt="" />
                <div>
                  <h3>Emily Francis</h3>
                  <span>Educity, California</span>
                </div>
              </div>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam
                omnis repellendus, fuga dignissimos mollitia non officiis aut
                officia alias natus et voluptatum vero modi ipsam?
              </p>
            </div>
          </li>

          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_3} alt="" />
                <div>
                  <h3>Iniyan Arulappan</h3>
                  <span>Educity, India</span>
                </div>
              </div>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam
                omnis repellendus, fuga dignissimos mollitia non officiis aut
                officia alias natus et voluptatum vero modi ipsam?
              </p>
            </div>
          </li>

          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_4} alt="" />
                <div>
                  <h3>Harley Davidson</h3>
                  <span>Educity, Poland</span>
                </div>
              </div>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam
                omnis repellendus, fuga dignissimos mollitia non officiis aut
                officia alias natus et voluptatum vero modi ipsam?
              </p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}
