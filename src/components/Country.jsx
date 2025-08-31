import {
    Menu,
    MenuHandler,
    Button,
    MenuList,
    MenuItem,
    Input,
  } from "@material-tailwind/react";
import { Earth } from "lucide-react";
   
  function Country() {
    return (
      <Menu 
        dismiss={{
          itemPress: false,
        }}
      >
        <MenuHandler>
          <Button  className="bg-white dark:bg-gray-900 text-black shadow-none hover:shadow-none dark:text-white bg-transparent"><Earth  /></Button>
        </MenuHandler>
        <MenuList>
          <Input
            label="Search"
            containerProps={{
              className: "mb-4",
            }}
          />
          <MenuItem>English(UK)</MenuItem>
          <MenuItem>汉语(Chinese)</MenuItem>
          <MenuItem>français(French)</MenuItem>
          <MenuItem>عربى(Arabic)</MenuItem>
        </MenuList>
      </Menu>
    );
  }
  export default Country