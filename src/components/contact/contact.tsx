import "./contact.css";

export default function Contact() {
  return (
    <section id="contact">
      <h2 className="section-title">Contact</h2>
      <label htmlFor="am-i-a-good-fit" className="amiagf-label">
        Am I a good fit for your job?
        <p className="amiagf-para">
          Paste below the requirements for your job and an AI model will determine how much of a
          good fit I am for it.
        </p>
      </label>
      <textarea
        id="am-i-a-good-fit"
        className="amiagf-area"
        defaultValue="Under Construction..."
        disabled
      ></textarea>
      <div className="icons">
        <a href="https://codeberg.org/Youssie" target="_blank">
          <i className="fa-brands fa-codeberg"></i>
        </a>
        <a href="https://github.com/YAbdelkarim" target="_blank">
          <i className="fa-brands fa-github"></i>
        </a>
        <a href="https://www.linkedin.com/in/youssef-abd-elkarim/" target="_blank">
          <i className="fa-brands fa-linkedin"></i>
        </a>
        <a href="mailto:y.abdelkarim@proton.me" target="_blank">
          <i className="fa-regular fa-envelope"></i>
        </a>
        <a href="tel:+201554836677" target="_blank">
          <i className="fa-solid fa-phone"></i>
        </a>
      </div>
    </section>
  );
}
