import React from "react";
import "./Contact.css";
import msg_icon from "../../assets/email.png";
import mail_icon from "../../assets/mail.png";
import phone_icon from "../../assets/phone.png";
import location_icon from "../../assets/location.png";
import arrow from "../../assets/arrowicon.png";

export default function Contact() {
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "025a39d6-411d-474f-b0d9-005df17a9c07");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };

  return (
    <div className="contact">
      <div className="contact-col">
        <h3>
          Send us a message <img src={msg_icon} alt="" />
        </h3>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum, iure
          mollitia numquam cumque iusto expedita placeat laboriosam commodi
          voluptatem nam.
        </p>
        <ul>
          <li>
            <img src={mail_icon} alt="" />
            Contact@SathyaManivel.dev
          </li>
          <li>
            <img src={phone_icon} alt="" />
            +1 123-456-789{" "}
          </li>
          <li>
            <img src={location_icon} alt="" />
            77 Massachustetts Ave, Cambridge <br /> MA 02139, United States{" "}
          </li>
        </ul>
      </div>
      <div className="contact-col">
        <form onSubmit={onSubmit}>
          <label>Your Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            required
          />
          <label>Phone Number</label>
          <input type="tel" name="phone" placeholder="Phone No" required />
          <label>Write your message here</label>
          <textarea
            name="message"
            rows={"6"}
            placeholder="Enter your message"
            required
          ></textarea>
          <button type="submit" className="btn dark-btn">
            Submit <img src={arrow} alt="" />
          </button>
        </form>
        <span>{result}</span>
      </div>
    </div>
  );
}
