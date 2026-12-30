
import { work } from "../Data/Data";
import { Avatar } from '@mantine/core';

const   Working = () => {
    return (
        
         <div className="mt-20 pb-5">

            <div className="text-4xl text-center font-semibold mb-3 text-mine-shaft-100">
                HOW IT  <span className="text-bright-sun-400">WORKS</span> 
            </div>

            <div className="text-lg   mb-10 mx-auto text-mine-shaft-300 text-center w-1/2 mb-10">
               Effortlessly navigate through the process and land your dream job
            </div>
            {/*left and right section*/}
            <div className="flex  px-16 justify-between items-center">
                <div  className="relative">
                    {/* //left section */}
                    <img src="/Working/Girl.png" alt="girl" className=" w-[30rem] " />
                    <div className="w-36 flex top-[15%]  right-0 absolute flex-col gap-1 items-center border border-bright-sun-400 px-1 py-3 rounded-xl backdrop-blur-md">
                           <Avatar  className="!w-16 !h-16" src="avatar1.png" alt="it's me" />
                           <div className="text-mine-shaft-200 text-sm font-semibold text-center">
                                Complete your profile
                           </div>
                           <div className="text-mine-shaft-300  text-sm">
                                70% completed
                           </div>
                    </div>

                </div>
             

<div className="flex flex-col gap-10">
    {work.map((item, index) => (
        <div key={index} className="flex gap-4 items-center mb-5">
            <div className="p-2.5 bg-bright-sun-300 rounded-full">
                <img
                    className="w-12 h-12"
                    src={`/Working/${item.name}.png`}
                    alt={item.name}
                />
            </div>

            <div>
                <div className="text-xl font-semibold text-mine-shaft-200">
                    {item.name}
                </div>

                <div className="text-mine-shaft-300">
                    {item.desc}
                </div>
            </div>
        </div>
    ))}
</div>


            </div>

        </div>

    )
       

}
export default Working