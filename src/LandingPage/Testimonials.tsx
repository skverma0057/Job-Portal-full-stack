import { Avatar } from '@mantine/core';
import { Rating } from '@mantine/core';
import { testimonials } from '../Data/Data';


const Testimonials = () => {

    return(
       
         <div className="mt-20 pb-5">

            <div className="text-4xl text-center font-semibold mb-3 text-mine-shaft-100">
                What<span className="text-bright-sun-400">User</span> says about us
            </div>
            <div className="flex justify-evenly">
                {
                testimonials.map((data, index) => <div key={index} className=" flex flex-col gap-3 w-[23%] border border-bright-sun-400 p-3 rounded-xl mt-10 ">
                <div className="flex gap-2 items-center" >
                    <Avatar  className="!w-14 !h-14" src="avatar.png" alt="it's me" />
                    <div>
                        <div className="text-lg font-semibold text-mine-shaft-100">{data.name}</div>
                        <Rating value={data.rating} fractions={2} readOnly />
                    </div>
                    
                </div>
                <div className=" text-xs text-mine-shaft-300 mt-4">
                   {data.testimonial}
                </div>
            </div>)
            }

            </div>
            
            
         </div>
            
    )
}
export default Testimonials;