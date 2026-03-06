import { useState } from "react";
import "./data";

const Accordion = () => {
  const data = [
    {
      id: 1,
      question: "What is React?",
      answer:
        "React is a JavaScript library used to build fast and interactive user interfaces.",
    },
    {
      id: 2,
      question: "What is Vite?",
      answer:
        "Vite is a modern frontend build tool that gives you extremely fast development speed.",
    },
    {
      id: 3,
      question: "What is Django?",
      answer:
        "Django is a Python backend framework that helps build secure and scalable web applications.",
    },
    {
      id: 4,
      question: "What is an API?",
      answer:
        "API (Application Programming Interface) allows the frontend and backend to communicate.",
    },
    {
      id: 5,
      question: "What is Tailwind CSS?",
      answer:
        "Tailwind is a utility-first CSS framework used to quickly design websites.",
    },
    {
      id: 6,
      question: "What is Full Stack Development?",
      answer:
        "Full Stack Development means working with both frontend and backend technologies.",
    },
    {
      id: 7,
      question: "What is a Component in React?",
      answer:
        "A Component is a reusable piece of code that returns a part of the UI.",
    },
    {
      id: 8,
      question: "What is State in React?",
      answer: "State is used to store data that can change in a component.",
    },
    {
      id: 9,
      question: "What is Props in React?",
      answer: "Props are used to pass data from one component to another.",
    },
    {
      id: 10,
      question: "What is JSX?",
      answer:
        "JSX allows you to write HTML inside JavaScript code used by React.",
    },
  ];

  const [selected, setSelected] = useState(null);

  const handleAccor = (gecurrentid) => {
    setSelected(selected ==gecurrentid ? null : gecurrentid);
  };
  
  return (
    <div className="wrapper">
      <div className="accordion">
        {data && data.length > 0 ? (
          data.map((dataitem) => (
            <div className="item" onClick={() => handleAccor(dataitem.id) }>
              <div className="faq">
                
                <h3>{dataitem.question}</h3>
                <span>+</span>
              </div>

             {
                selected ==dataitem.id ?
                <div>
                <p>{dataitem.answer}</p>
                </div>
                :null
             }
            </div>
          ))
        ) : (
          <div>no data found</div>
        )
        
        }
       
      </div>
    </div>
  );
};

export default Accordion;
