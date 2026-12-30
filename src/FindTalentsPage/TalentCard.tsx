



import { useRef } from 'react';
import { TimeInput } from '@mantine/dates';
import { IconCalendarMonth } from '@tabler/icons-react';
import { IconHeart, IconMapPin } from '@tabler/icons-react';
import { Text, Divider, Avatar, Button } from '@mantine/core';
import { Link } from 'react-router-dom';
import { Modal, } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { DateInput } from '@mantine/dates';
import { useState } from 'react';
interface TalentCardProps {
    name: string;
    role: string;
    company: string;
    topSkills: string[];
    about: string;
    expectedCtc: string;
    location: string;
    image: string;
    posted?: boolean;
    invited?: boolean;
}

const TalentCard = (props: TalentCardProps) => {
      const [opened, { open, close }] = useDisclosure(false);
       const [value, setValue] = useState<string | null>(null);
       const ref = useRef<HTMLInputElement>(null);

// const TalentCard = (props: any) => {
    return (
        <div className='bg-mine-shaft-900 p-4  w-96 flex flex-col gap-3 rounded-xl hover:shadow-[0_0_5px_1px_yellow] !shadow-brightSun-400'>

            <div className='flex justify-between'>
                <div className='flex gap-2 items-center'>
                    <div className='p-2 bg-mine-shaft-800 rounded-full'>
                        <Avatar size="lg" src={`/${props.image}.png`} alt="" />
                    </div>

                    <div>
                        <div className='font-semibold text-lg'>
                            {props.name}
                        </div>

                        <div className='text-sm text-mine-shaft-300'>
                            {props.role} &#x2022; {props.company}
                        </div>
                    </div>
                </div>

                <IconHeart className='text-mine-shaft-300 cursor-pointer' stroke={2} />
            </div>

            <div className='flex gap-2'>
                {props.topSkills?.map((skill: string, index: number) => (
                    <div
                        key={index}
                        className='p-2 py-1 bg-mine-shaft-800 text-bright-sun-400 rounded-lg text-xs'
                    >
                        {skill}
                    </div>
                ))}
            </div>

            <Text className='text-xs text-justify !text-mine-shaft-300' lineClamp={3}>
                {props.about}
            </Text>

            <Divider size="xs" color='mineShaft.7' />

            {
                props.invited?<div  className='flex gap-1 text-mine-shaft-200 text-sm '>
                    <IconCalendarMonth stroke={1.5} className='w-5 h-5' />
                    Interview:August 27,2027 10:00 AM
                </div>:
                 <div className='flex justify-between'>
                <div className='font-semibold text-mine-shaft-200'>
                    {props.expectedCtc}
                </div>

                <div className='flex gap-1 text-xs text-mine-shaft-400 items-center'>
                    <IconMapPin stroke={2} className='h-5 w-5' />
                    {props.location}
                </div>
            </div>





            }

           

            <Divider size="xs" color='mineShaft.7' />


<div className='flex [&>*]:w-1/2 [&>*]:p-1'>
{
   !props.invited  &&<>
    <Link to="/talent-profile">
        <Button
            color="brightSun.4"
            variant="outline"
            radius="sm"
            fullWidth
        >
            Profile
        </Button>
    </Link>

    {props.posted ? (
        <Button onClick={open}
            rightSection={<IconCalendarMonth stroke={2} className='w-5 h-5' />}
            color="brightSun.4"
            variant="light"
            radius="sm"
            fullWidth
        >
            SCHEDULE
        </Button>
    ) : (
        <Button
            color="brightSun.4"
            variant="light"
            radius="sm"
            fullWidth
        >
            Message
        </Button>
        )}
    </>
}
{
    props.invited && <>
    <div>
         <Button
            color="brightSun.4"
            variant="outline"
            radius="sm"
            fullWidth
        >
            ACCEPT
        </Button>

    </div>
     <div>
         <Button
            color="brightSun.4"
            variant="light"
            radius="sm"
            fullWidth
        > 
            REJECT
        </Button>
        
    </div>
    </>
}
    
    
</div>
 <Modal opened={opened} onClose={close} title="Schedule Intervieew" centered>
    <div className='flex flex-col gap-4'>
        <DateInput
        minDate={new Date()}
      value={value}
      onChange={setValue}
      label="DATE"
      placeholder="ENTER DATE"
    />
      <TimeInput label="TIME" ref={ref}  onClick={() => ref.current?.showPicker()} />

    </div>
    <Button
            color="brightSun.4"
            variant="light"
            radius="sm"
            fullWidth
        >
            SCHEDULE
        </Button>
       
      </Modal>



            

        </div>
    );
};

export default TalentCard;
