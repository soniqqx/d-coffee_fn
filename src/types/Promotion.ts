import type { Product } from "./Product";

type Promotion = {
  id?: number
  name: string
  condition: string
  percentDiscount: number
  priceDiscount: number
  minQty: number
  minPrice: number
  start_date: string
  image: string
  end_date: string
  end_date: string;
  product: Product[];
}
function getImageUrl(promotion: Promotion) {
  return `http://localhost:3000/images/promotions/${promotion.image}`
}
export { type Promotion, getImageUrl }
