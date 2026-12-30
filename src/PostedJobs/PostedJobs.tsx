//  {*/import { activeJobs } from '../Data/PostedJob';
 
//  import { Tabs } from '@mantine/core';
// import PostedjobCard from './PostedJobCard';
//  const PostedJobs=()=>{
//     return(
//         <div className="w-1/6 mt-5">
//              <div className="text-2xl font-semibold ">jobs</div>
//              <div>
//                 <Tabs autoContrast variant="pills"  defaultValue="active">
//       <Tabs.List className="[&_button[aria-selected='false']]:bg-mine-shaft-900 font-medium">
//         <Tabs.Tab value="active">Active[4]</Tabs.Tab>
//         <Tabs.Tab value="draft">Draft[1]</Tabs.Tab>
//       </Tabs.List>

//       <Tabs.Panel value="active">f
//      <div className='flex flex-col'>
//         {
//             activeJobs.map((item,index)=>PostedjobCard  key={index} {..item} />)
//         }
//      </div>

//       </Tabs.Panel>
//       <Tabs.Panel value="draft">s</Tabs.Panel>
//     </Tabs>
//              </div>

//         </div>

//     )
// }
// export default PostedJobs;*/}








import { activeJobs } from '../Data/PostedJob';
import { Tabs } from '@mantine/core';
import PostedJobCard from '../PostedJobs/PostedJobCard';

const PostedJobs = () => {
    return (
        <div className="w-1/6 mt-5">
            <div className="text-2xl font-semibold">Jobs</div>

            <Tabs autoContrast variant="pills" defaultValue="active">
                <Tabs.List className="[&_button[aria-selected='false']]:bg-mine-shaft-900 font-medium">
                    <Tabs.Tab value="active">Active[4]</Tabs.Tab>
                    <Tabs.Tab value="draft">Draft[1]</Tabs.Tab>
                </Tabs.List>

                <Tabs.Panel value="active">
                    <div className="flex flex-col gap-5 mt-4">
                        {
                            activeJobs.map((item, index) => (
                                <PostedJobCard key={index} {...item} />
                            ))
                        }
                    </div>
                </Tabs.Panel>

                <Tabs.Panel value="draft">
                    Draft Jobs
                </Tabs.Panel>
            </Tabs>
        </div>
    );
};

export default PostedJobs;
