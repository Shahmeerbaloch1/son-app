import { Badge, Button } from "@material-tailwind/react";
import { ShoppingBag } from "lucide-react";
 
 function Shop() {
  return (
    <Badge content="5">
      <Button className=" bg-white dark:bg-gray-900 text-black dark:text-white bg-transparent hover:shadow-none shadow-none"><ShoppingBag/></Button>
    </Badge>
  );
}
export default Shop