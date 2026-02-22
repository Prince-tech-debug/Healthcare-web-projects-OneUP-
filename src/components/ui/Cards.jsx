
import {Link} from 'react-router-dom'
const Cards = ({heading,click,image,link}) => {
  return (
    <div className='bg-white items-center w-[80%] h-24  rounded-xl border border-slate-200 shadow-lg shadow-cyan-300 flex  justify-between overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1'>
    
  
  <Link to={link} target='_blank'>
  <button 
    onClick={click} 
    className="h-full w-full flex items-center gap-[4vw]  "
    
  >
    <img src={image} className="h-[120px] w-[20vw] " alt="featured image" />
    <h3 className='block  text-l text-slate-800 font-bold'>
    {heading}
  </h3> 
  </button></Link>

</div>
  )
}

export default Cards
