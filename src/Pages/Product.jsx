import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import { ShopContext } from "../Context/ShopContext"; 
import Breadcrums from '../Components/Breadcrums/Breadcrums';
import ProductDisplay from "../Components/ProductDisplay/ProductDisplay";
import {Description}  from "../Components/Description/Description";
import Relatedproduct from "../Components/Relatedproduct/Relatedproduct";
const Product = () => {
  const {all_products} = useContext(ShopContext);
  const {productId} = useParams();
  const product = all_products.find((e) => e.id === Number(productId));
  return (
    <div>
      <Breadcrums product={product}/>
      <ProductDisplay product={product}/>
      <Description/>
      <Relatedproduct/>
    </div>
  )
}

export default Product