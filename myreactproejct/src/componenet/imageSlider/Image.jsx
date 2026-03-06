import { useState, useEffect } from "react";

// import img1 from "../../assets/person-m-6.jpg";
// import img2 from "../../assets/person-m-8.jpg";
// import img3 from "../../assets/person-m-9.jpg";
import img1 from "../../assets/person-m-6.webp";
import img2 from "../../assets/person-m-8.webp";
import img3 from "../../assets/person-m-9.webp";

const slides = [img1, img2, img3];   // 👈 your images here

const Image = () => {
  const [current, setCurrent] = useState(0);
  const length = slides.length;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === length - 1 ? 0 : prev + 1));
    }, 3000);

    return () => clearInterval(timer);
  }, [length]);

  const nextSlide = () => {
    setCurrent(current === length - 1 ? 0 : current + 1);
  };

  const prevSlide = () => {
    setCurrent(current === 0 ? length - 1 : current - 1);
  };

  return (
    <div className="slider">
      <button className="left-arrow" onClick={prevSlide}>❮</button>
      <button className="right-arrow" onClick={nextSlide}>❯</button>

      {slides.map((slide, index) => (
        <div
          className={index === current ? "slide active" : "slide"}
          key={index}
         >
          {index === current && (
            <img src={slide} alt="slide" className="image" style={{width:"10%",height:"10%"}} />
          )}
        </div>
      ))}

      <div className="dots">
        {slides.map((_, i) => (
          <span
            key={i}
            className={i === current ? "dot active-dot" : "dot"}
            onClick={() => setCurrent(i)}
          />
        ))}
      </div>
    </div>
  );
};

export default Image;
