 import { IconBookmark } from '@tabler/icons-react';
import {  Button } from '@mantine/core';
import { Link } from 'react-router-dom';

 import {  Divider,ActionIcon, } from '@mantine/core';


import { card, desc, skills } from '../Data/JobDescData';
//@ts-ignore

import DOMPurify from 'dompurify';

const JobDesc = (props:any) => {
    const data = DOMPurify.sanitize(desc);
    return (
        <div className="w-2/3">
             <div className='flex justify-between '>
                <div className='flex gap-2 items-center'>
                    <div className='p-3 bg-mine-shaft-800 rounded-xl'>
                        <img className='h-14' src={`/Icons/Google.png`}  alt=""></img>
                    </div>
                    <div>
                        <div className='font-semibold text-2xl'>Software-Engineer</div>
                        <div className='text-lg text-mine-shaft-300'>Google &bull; 3 days ago &#x2022; Applicants</div>
                    </div>
                </div>
                <div className='flex flex-col gap-2 items-center w-40px '>
                    <Link to ='/apply-job'>
                    <Button   color="brightSun.4" variant="light" radius="sm" fullWidth>
                                          {props.edit?"EDIT":"Apply Now" }  
                                        </Button>
                                        {props.edit ?  <Button   color="red.5" variant="outline" radius="sm" fullWidth>
                                          DELETE  
                                        </Button>:
                                         <IconBookmark className='text-bright-sun-400   cursor-pointer' stroke={2} />}
                                         </Link>
                </div>
               

               
            </div>
             <Divider   mx="xs" my="xl" />
             <div className='flex justify-between'>
                {
                    card.map((item :any,index:any) =>
                         <div key ={index} className='flex flex-col items-center gap-1'>
                       <ActionIcon  color="brightSun.4" className=" !h-12 !w-12"  radius="xl" aria-label="Settings" variant="light">
      <item.icon  className=" h-4/5 w-4/5" />
    </ActionIcon>
    <div className="text-mine-shaft-300 text-sm">{item.name}</div>
    <div className='font-semibold'>{item.value}</div>
                </div>
                    )
                }
               
             </div>
             <Divider   mx="xs" my="xl" />
             <div>
                <div className='font-semibold text-xl mb-5'>
             Required skills</div>
             <div className='flex gap-3 flex-wrap'>
                {
                    skills.map((item :any,index:any) =><ActionIcon  key={index} color="brightSun.4" className="!w-fit !h-fit  font-medium"  radius="xl" p="xs" aria-label="Settings" variant="light">
    {item}
    </ActionIcon>)
                }
                 

             </div>

             </div>
             <Divider   mx="xs" my="xl" />
             <div className="[&_h4]:text-xl [&_*]:text-mine-shaft-300 [&_li]:marker:text-bright-sun-400  [&_li]:marker:mb-1[&_h4]:my-5 [&_h4]:font-semibold [&_h4]:text-mine-shaft-200 [&_p]:text-justify " dangerouslySetInnerHTML={{ __html: data }} >

             </div>
              <Divider   mx="xs" my="xl" />
              <div>
                <div className='font-semibold text-xl mb-5'>
             About company</div>
             
              <div className='flex   justify-between mb-3'>
                <div className='flex gap-2 items-center'>
                    <div className='p-3 bg-mine-shaft-800 rounded-xl'>
                        <img className='h-8' src={`/Icons/Google.png`}  alt=""></img>
                    </div>
                    <div className='flex flex-col '>
                        <div className='font-medium text-lg'>google</div>
                        <div className='text-lg text-mine-shaft-300'>10k+ employees </div>
                    </div>
                </div>
               
                    <Link to = '/company'>
                    <Button   color="brightSun.4" variant="light"  >
                                            company page
                                        </Button>
                                        </Link>
                                        
                </div>
                 <div className='text-mine-shaft-300 text-justify'>Lorem ipsum dolor sit amet consectetur adipisicing elit. A iste deserunt doloribus voluptatibus praesentium unde architecto minus excepturi quam, amet at facere blanditiis sint! A, quibusdam hic illo ducimus ex maiores. Magni tenetur natus neque quasi sapiente deserunt beatae ducimus!</div>
               
               

               
            </div>

              </div>
             
           
        
        
    );
}

export default JobDesc;