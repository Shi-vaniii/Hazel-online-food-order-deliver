import React, { useContext } from 'react'
import './FoodDisplay.css'
import { StoreContext } from '../Context/StoreContext'
import FoodItem from '../FoodItem/FoodItem'

const FoodDisplay = ({category}) => {

    const {food_list} = useContext(StoreContext)

  return (
    <div className='food_display' id='food_display'>
        <h2>Top dishes near  you</h2>
        <div className='food_display_list'>
            {food_list.map((item,index)=>{
                if(category==="All" || category===item.category){
                    return <FoodItem key={index} id={item._id} name={item.name} description={item.description} price={item.price} image={item.image}/>
                }
            })}
        </div>
    </div> 
  )
}

export default FoodDisplay


// const FoodItem = ({id,name,price,description,image}) => {

//     const {cartItems,addToCart, removeFromCart} = useContext(StoreContext)

//   return (
//     <div className='food_item'>
//        <div className='food-item-img-container'>
//             <img className='food-item-image' src={image}/>
//             {
//                 !cartItems[id]
//                 ? <img className='add' onClick={()=>addToCart(id)}src={assets.add_icon_white}/>
//                 : <div className='food-item-couter'>
//                     <img onClick={()=>removeFromCart(id)} src={assets.remove_icon_red}/>
//                     <p>{cartItems[id]}</p>
//                     <img onClick={()=>addToCart(id)}  src={assets.add_icon_green}/>
//                 </div>
//             }
//         </div> 