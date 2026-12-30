 import { IconBookmark,IconBookmarkFilled  } from '@tabler/icons-react';
import { IconClockHour3 } from '@tabler/icons-react';
 import { Text, Divider,Button } from '@mantine/core';
 import {  Link } from 'react-router-dom';
 import { IconCalendarMonth } from '@tabler/icons-react';
 
 const Card = (props:any)=>{
    return(
        <Link to="/jobs" className='bg-mine-shaft-900 p-4 w-80 flex flex-col gap-3 rounded rounded-xl hover:shadow-[0_0_5px_1px_yellow] !shadow-brightSun-400'>
            <div className='flex justify-between'>
                <div className='flex gap-2 items-center'>
                    <div className='p-2 bg-mine-shaft-800 rounded-md'>
                        <img className='h-7' src={`/Icons/${props.company}.png`}  alt=""></img>
                    </div>
                    <div>
                        <div className='font-semibold'>{props.jobTitle}</div>
                        <div className='text-xs text-mine-shaft-300'>{props.company} &#x2022; {props.applicants}</div>
                    </div>
                </div>
                {
                    props.saved?<IconBookmarkFilled className="text-bright-sun-400 cursor-pointer"></IconBookmarkFilled>:<IconBookmark className='text-mine-shaft-300 cursor-pointer' stroke={2} />
                }
                
            </div>


            <div className='flex gap-2 [&>div]:py-1 [&>div]:px-2 [&>div]:bg-mine-shaft-800   [&>div]:text-bright-sun-400 [&>div]:rounded-lg text-xs '>
                <div>{props.experience}</div>
                <div>{props.jobType}</div>
                <div>{props.location}</div>
            </div>


             <Text className='text-xs text-justify !text-mine-shaft-300' lineClamp={3}>
   {props.description}
    </Text>
     <Divider size="xs"  color='mineShaft.7' />
            <div className='flex justify-between'>
                <div className='fotn-semibold text-mine-shaft-200'>
                    &#8377;{props.package}
                </div>
                <div className='flex gap-1 text-xs  text-mine-shaft-400 item-center'> <IconClockHour3 className='h-5 w-5' stroke={1.5} />{props.applied || git commit -m "Initial commit"props.interviewing?"APPLIED":props.offered?"Interview":"POSTED"}  {props.postedDaysAgo} days ago</div>
            </div>
            {
              props.offered &&  <div className='flex gap-2'>
                     <Button
                                color="brightSun.4"
                                variant="outline"
                                radius="sm"
                                fullWidth
                            >
                                ACCEPT
                            </Button>

                             <Button
                                        color="brightSun.4"
                                        variant="light"
                                        radius="sm"
                                        fullWidth
                                    >
                                        REJECT
                                    </Button>

                </div>

            }

            {
              props.interviewing &&   <div  className='flex gap-1 items-center text-sm '>
                    <IconCalendarMonth stroke={1.5} className=' text-bright-sun-400 w-5 h-5' />
                    Sun,29 december&bull; <span className='text-mine-shaft-400'>10:00 AM</span>
                </div>
            }
          
        </Link>

    )
 }

 export default Card;