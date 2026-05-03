import React from 'react'
import './HomeBanner.css'
import bnd from '../../assets/b&d.avif'
import calcium from '../../assets/Calcium.webp'
import cholesterol from '../../assets/cholesteroll.webp'

const HomeBanner2 = () => {

  const plans = [
   
  {
    title: "Weight Loss",
    desc: "Low-calorie, high-protein and fiber-rich diet for fat loss.",
    img: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=500"
  },
  {
    title: "Weight Gain",
    desc: "High-calorie, nutrient-dense foods to build healthy weight.",
    img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500"
  },
  {
    title: "Vitamin B12 & D",
    desc: "Boost energy, immunity & bone health.",
    img: bnd
  },
  {
    title: "Calcium Deficiency",
    desc: "Strengthen bones with calcium-rich foods.",
    img: calcium
  },
  {
    title: "High Cholesterol",
    desc: "Heart-friendly low-fat diet.",
    img: cholesterol
  
  },
  {
    title: "Diabetes Control",
    desc: "Balanced low-sugar meals.",
    img: "https://jsshospital.in/wp-content/uploads/2022/03/Blog.jpg"
  },
  {
    title: "Iron Deficiency",
    desc: "Iron-rich foods to boost hemoglobin.",
    img: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=500"
  },
  {
    title: "PCOS Diet",
    desc: "Hormone-balancing nutrition.",
    img: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=500"
  }
];
  return (
    <div className='health-section'>

      <h1 className='mainhead1'>Health Issue Diet Plans</h1>

      <p className='para1'>
        Choose diet plans based on your health goals and conditions. 
        These plans are designed to improve your overall health and lifestyle.
      </p>

      <div className='health-grid'>
        {plans.map((plan, index) => (
          <div className='health-card' key={index}>

            {/* Image */}
            <div className='health-image'>
              <img src={plan.img} alt={plan.title} />
            </div>

            {/* Content */}
            <div className='health-content'>
              <h2>{plan.title}</h2>
              <p>{plan.desc}</p>
            </div>

          </div>
        ))}
      </div>

    </div>
  )
}

export default HomeBanner2