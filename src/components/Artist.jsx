import { Avatar } from "@material-tailwind/react";
 
 function Artist() {
  return (
    <div className="flex gap-4">
     <div> <Avatar
        src="https://i.dawn.com/large/2019/04/5caaf0059ef6a.png"
        alt="avatar"
        withBorder={true}
        className="p-0.5 "
      />
      <h1 className="font-normal text-sm p-1">Atif Aslam</h1>
      </div>
     <div> 
      <Avatar
        src="https://cdn-images.dzcdn.net/images/artist/50ec10310486b2dd0db809fa0b3414ab/1900x1900-000000-80-0-0.jpg"
        alt="avatar"
        withBorder={true}
        className="p-0.5"
      />
      <h1 className="font-normal text-sm p-1">Kaifi Khalil</h1></div>
      <div>
      <Avatar
        src="https://w0.peakpx.com/wallpaper/791/288/HD-wallpaper-arijit-singh-thumbnail.jpg"
        alt="avatar"
        withBorder={true}
        className="p-0.5"
      />
      <h1 className="font-normal text-sm p-1">Arijit Singh</h1>
      </div>
     <div>
     <Avatar
        src="https://c.saavncdn.com/artists/Anuv_Jain_001_20231206073013_500x500.jpg"
        alt="avatar"
        withBorder={true}
        className="p-0.5"
      />
      <h1 className="font-normal text-sm p-1">Anuv Jain</h1>
     </div>
     <div>
     <Avatar
        src="https://i.dawn.com/primary/2017/06/5955c5b89051a.png"
        alt="avatar"
        withBorder={true}
        className="p-0.5"
      />
      <h1 className="font-normal text-sm p-1">Ali Zafar</h1>
     </div>
     <div>
     <Avatar
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfRycTzdgEMUX1Bo3YBPUs3sw_XIQf58xpcw&s"
        alt="avatar"
        withBorder={true}
        className="p-0.5"
      />
      <h1 className="font-normal text-sm p-1">Imran Khan</h1>
     </div>
     <div>
     <Avatar
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-lzdzq4kDpKxovqHZJKTT1EkFCPGdje8X6w&s"
        alt="avatar"
        withBorder={true}
        className="p-0.5"
      />
      <h1 className="font-normal text-sm p-1">Farhan Saeed</h1>
     </div>
      
    </div>
  );
}
export default Artist