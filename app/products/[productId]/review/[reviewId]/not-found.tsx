"use client"; 
import {usePathname} from "next/navigation"
export default function NotFound(){
    const Pathname = usePathname ();
    const productId = Pathname.split("/")[2];
    const reviewId = Pathname.split("/") [4];
    return <h1>  this review {reviewId} for product {productId} not found </h1>
}