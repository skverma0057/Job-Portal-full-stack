
 import {  Divider } from '@mantine/core';
import {  IconMapPin ,IconBriefcase} from '@tabler/icons-react';
import {  Button } from '@mantine/core';
import ExpCard from './ExpCard';
import Certify from './Certifiy';
const Profile =( props:any)=>{
    console.log("Profile props:", props);
    return(
        <div className="w-2/3">
            <div className="relative">
                <img className="rounded-t-2xl" src="/Profile/banner.jpg" alt=""></img>
                  <img className="rounded-full w-48 h-48 -bottom-1/3 absolute left-3 border-mine-shaft-950 border-8" src="/avatar.png" alt=""></img> 
            </div>

            <div className="px-3 mt-16">
                <div className='text-3xl font-semibold flex justify-between'>{props.name}  <Button color="brightSun.4" variant="light" radius="sm" >
                                    Message
                                </Button></div>
                <div className='text-xl flex gap-1 items-center'> <IconBriefcase stroke={2} className='h-5 w-5' />{props.role} &bull; {props.company}</div>
                <div className='flex gap-1 text-lg text-mine-shaft-300 items-center'>
                    <IconMapPin stroke={2} className='h-5 w-5' />
                    {props.location}
                </div>


            </div>
            <Divider size="xs"  my="xl" />
            <div className='px-3'>
                <div className='text-2xl font-semibold mb-3'>about</div>
                <div className='text-sm text-mine-shaft-300 text-justify'>
                    {props.about}
                </div>
             </div>
             <Divider   my="xl" />

             <div className='px-3'>
                <div className='text-2xl font-semibold mb-3'>skills</div>


                <div className=' flex flex-wrap gap-2'>

                    {
                        props.skills.map((skill:any,index:any) =>
                             <div  key={index}className='bg-bright-sun-300  text-sm font-medium bg-opacity-15 rounded-3xl text-bright-sun-400 px-3 py-1' >{skill}</div>

                        )
                    }
                   
               
            </div>
            </div>

            <Divider   mx="xs" my="xl" />

             <div className='px-3 '>
                <div className='text-2xl font-semibold mb-5'>exprience</div>
                <div className='flex flex-col gap-6'>
                    

                {props.experience.map((exp: any, index: number) => (
    <ExpCard key={index} {...exp} />
))}
                

                </div>
                
                </div>

                <Divider  mx="xs" my="xl" />

             <div className='px-3'>
                <div className='text-2xl font-semibold mb-5'>Certification</div>

                <div className='flex flex-col gap-6'>
                    {
                    props.certifications.map((certi:any,index:any)=>(
                        <Certify key={index} {...certi}/>
                    ))
                }
                

                </div>

               
                </div>

        </div>

    )
}
export default Profile;