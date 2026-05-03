import React from 'react'
import './HomeBanner1.css'
import { useNavigate } from 'react-router-dom'

const HomeBanner1 = () => {

  const navigate = useNavigate();

  const plans = [
    {
      title: "Summer Meal Plan",
      desc: "Healthy and refreshing meals for hot days.",
      img: "https://images.unsplash.com/photo-1498837167922-ddd27525d352",
      path: "/summer"
    },
    {
      title: "Monsoon Meal Plan",
      desc: "Warm and immunity-boosting foods for rainy season.",
      img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
      path: "/monsoon"
    },
    {
      title: "Winter Meal Plan",
      desc: "Comforting and energy-rich meals for cold days.",
      img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
      path: "/winter"
    }
  ];

  return (
    <div className='meter'>
      {plans.map((plan, index) => (
        <div
          className={`card ${
            index === 0 ? 'summer' : index === 1 ? 'monsoon' : 'winter'
          }`}
          key={index}
          onClick={() => navigate(plan.path)}   // ✅ navigation added
        >
          <div className='card-image'>
            <img src={plan.img} alt={plan.title} />
          </div>

          <div className='card-content'>
            <h2>{plan.title}</h2>
            <p>{plan.desc}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default HomeBanner1