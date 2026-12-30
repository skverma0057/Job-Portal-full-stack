
import { talents } from "../Data/TalentData";

import TalentCard from "../FindTalentsPage/TalentCard";
import {  Tabs} from '@mantine/core';

import { Badge } from '@mantine/core';
import JobDesc from '../JobDesc/JobDesc';

const PostedJobDesc = () => {
    return (
        <div className="mt-5 w-3/4 px-5">
            <div className="text-2xl font-semibold flex items-center">
                SOFTWARE ENGINEER
                <Badge
                    variant="light"
                    ml="sm"
                    color="brightSun.4"
                    size="sm"
                >
                    Active
                </Badge>
            </div>

            <div className="font-medium text-mine-shaft-300 mb-5">
                New York, United States
            </div>
            <div>
                 <Tabs    variant="outline" radius="lg" defaultValue="about">
      <Tabs.List className="[&_button]:!text-lg font-semibold mb-5  [&_button[data-active='true']]:text-bright-sun-400">
        <Tabs.Tab value="about">OVERVIEW</Tabs.Tab>
        <Tabs.Tab value="jobs">APPLICANTS</Tabs.Tab>
         <Tabs.Tab value="employees">INVITED</Tabs.Tab>
      </Tabs.List>

      <Tabs.Panel value="about" className='[&>div]:w-full'>
        <JobDesc edit/>

      </Tabs.Panel>
      <Tabs.Panel value="jobs">
        <div className="mt-10 flex flex-wrap gap-5  justify-around ">
         {
            
            talents.map((talent, index) => index < 6 &&
    <TalentCard key={index} {...talent}  posted={true}/>
)
                
 
         }
           
            

        </div>

      </Tabs.Panel>
      <Tabs.Panel value="employees">
         <div className="mt-10 flex flex-wrap gap-5  justify-around ">
         {
            
            talents.map((talent, index) => index < 6 &&
    <TalentCard key={index} {...talent}  invited={true}/>
)
                
 
         }
           </div>

      </Tabs.Panel>
    </Tabs>

            </div>
        </div>
    );
};

export default PostedJobDesc;
