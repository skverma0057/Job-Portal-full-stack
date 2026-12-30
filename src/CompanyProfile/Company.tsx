
 import {  Divider } from '@mantine/core';
import {  IconMapPin ,IconBriefcase} from '@tabler/icons-react';
import {  Button } from '@mantine/core';
import { Avatar , Tabs} from '@mantine/core';
import AboutComp from './AboutComp';
import CompanyJob from './CompanyJobs';
import CompanyEmployees from './CompanyEmployees';


const Company = () => {
  
  return (
    <div className="w-3/4">
        
       <div className="relative">
                    <img className="rounded-t-2xl" src="/Profile/banner.jpg" alt=""></img>
                      <img className="rounded-3xl bg-mine-shaft-950 w-36 h-36 -bottom-1/4 p-2 absolute left-5 border-mine-shaft-950 border-8" src="/Icons/Google.png" alt=""></img> 
                </div>
    
                <div className="px-3 mt-12">
                    <div className='text-3xl font-semibold flex justify-between'>Google 
                      <Avatar.Group>
      <Avatar src="avatar.png" />
      <Avatar src="avatar1.png" />
      <Avatar src="avatar2.png" />
      <Avatar>+10k</Avatar>
    </Avatar.Group></div>
                    <div className='text-xl flex gap-1 items-center'> <IconBriefcase stroke={2} className='h-5 w-5' />software engineer &bull; google</div>
                    <div className='flex gap-1 text-lg text-mine-shaft-300 items-center'>
                        <IconMapPin stroke={2} className='h-5 w-5' />
                       chennai
                    </div>
                    <Divider my="md" />
                    <div>
                        <Tabs    variant="outline" radius="lg" defaultValue="gallery">
      <Tabs.List className="[&_button]:!text-lg font-semibold mb-5  [&_button[data-active='true']]:text-bright-sun-400">
        <Tabs.Tab value="about">about</Tabs.Tab>
        <Tabs.Tab value="jobs">jobs</Tabs.Tab>
         <Tabs.Tab value="employees">employees</Tabs.Tab>
      </Tabs.List>

      <Tabs.Panel value="about"><AboutComp /></Tabs.Panel>
      <Tabs.Panel value="jobs"><CompanyJob/></Tabs.Panel>
      <Tabs.Panel value="employees"><CompanyEmployees/></Tabs.Panel>
    </Tabs>
                    </div>
    
    
                </div>

    </div>
    

  )
}
export default Company;