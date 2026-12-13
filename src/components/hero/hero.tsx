import "./hero.css";

export default function Hero() {
  return (
    <section id="hero">
      <div className="ceiling"></div>
      <div className="clouds-carousel cloud-1">
        <div className="cloud-group cloud-group-1">
          <img className="cloud cloud-1-img" alt="" />
        </div>
        <div className="cloud-group cloud-group-1">
          <img className="cloud cloud-1-img" />
        </div>
      </div>
      <div className="clouds-carousel cloud-2">
        <div className="cloud-group cloud-group-2">
          <img className="cloud cloud-2-img" />
          <img className="cloud cloud-1-img" />
        </div>
        <div className="cloud-group cloud-group-2">
          <img className="cloud cloud-2-img" />
          <img className="cloud cloud-1-img" />
        </div>
      </div>
      <div className="clouds-carousel cloud-3">
        <div className="cloud-group cloud-group-3">
          <img className="cloud cloud-1-img" />
        </div>
        <div className="cloud-group cloud-group-3">
          <img className="cloud cloud-1-img" />
        </div>
      </div>
      <h1>
        Hello, I am <span className="youssef">Youssef!</span>
      </h1>
      <p className="title">
        <span className="hover-text">
          <span style={{ fontFamily: "Minecraft", fontWeight: "800" }}>&lt; </span>
        </span>
        Full Stack Engineer
        <span className="hover-text">
          <span style={{ fontFamily: "Minecraft", fontWeight: "800" }}> /&gt;</span>
        </span>
      </p>
      <div className="blocks">
        <img className="block" />
        <img className="questionBlock" />
        <img className="block" />
      </div>
      <img className="bush" />
      <img className="pipe" src="./images/scenery/Pipe.png" />
      <img className="mountain" />
      <img className="bush2" />
      <div className="character">
        <img className="mario" />
      </div>
      <div className="character">
        <img className="goomba" />
      </div>
      <div className="character">
        <div className="hundred"></div>
      </div>
      <div
        className="seperator"
        style={{ width: "100%", position: "absolute", bottom: "0px" }}
      ></div>
    </section>
  );
}
