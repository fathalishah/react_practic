import { useState } from "react";


import { IoStarSharp } from "react-icons/io5";
const Stars = ({ totalstars }) => {
  const [rating, setRating] = useState(0);

  return (
    <div className="stars-rating">
       {Array(totalstars)
        .fill(0)
        .map((_, index) => {
          const startvalue = index + 1;

          return (
            <span
              key={index}
              onClick={() => setRating(startvalue)}
              style={{
                cursor: "pointer",
                fontSize: "30px",
                color: startvalue <= rating ? "gold" : "gray",
              }}
            ><IoStarSharp /></span>
          );
        })}

        <p>your rate {rating}</p>
    </div>
  );
};

export default Stars;
