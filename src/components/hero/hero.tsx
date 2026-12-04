import "./hero.css";

export default function Hero() {
  return (
    <section id="hero">
      <div className="clouds-carousel cloud-1">
        <div className="cloud-group cloud-group-1">
          <img className="cloud" src="./images/scenery/Cloud1.png" alt="" />
        </div>
        <div className="cloud-group cloud-group-1">
          <img className="cloud" src="./images/scenery/Cloud1.png" />
        </div>
      </div>
      <div className="clouds-carousel cloud-2">
        <div className="cloud-group cloud-group-2">
          <img className="cloud" src="./images/scenery/Cloud2.png" />
          <img className="cloud" src="./images/scenery/Cloud1.png" />
        </div>
        <div className="cloud-group cloud-group-2">
          <img className="cloud" src="./images/scenery/Cloud2.png" />
          <img className="cloud" src="./images/scenery/Cloud1.png" />
        </div>
      </div>
      <div className="clouds-carousel cloud-3">
        <div className="cloud-group cloud-group-3">
          <img className="cloud" src="./images/scenery/Cloud1.png" />
        </div>
        <div className="cloud-group cloud-group-3">
          <img className="cloud" src="./images/scenery/Cloud1.png" />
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
        <img className="block" src="./images/scenery/brickBlock.png" />
        <img className="questionBlock" />
        <img className="block" src="./images/scenery/brickBlock.png" />
      </div>
      <img className="bush" src="./images/scenery/bush.png" />
      <img className="pipe" src="./images/scenery/Pipe.png" />
      <img className="mountain" src="./images/scenery/mountain.png" />
      <img className="bush2" src="./images/scenery/bush2.png" />
      <div className="character">
        <img className="mario" />
      </div>
      <div className="character">
        <img className="goomba" />
      </div>
      <div className="character">
        <div className="hundred"></div>
      </div>
    </section>
  );
}
