 
 import { Link, useNavigate } from 'react-router-dom';
 import {  Button,Divider } from '@mantine/core';
 
 import PostedJobs from"../PostedJobs/PostedJobs";
import PostedJobDesc from '../PostedJobs/PostedJobDesc';


 
 
 const PostedJobsPage = () => {
  
    return (
         <div className="min-h-[90vh] bg-mine-shaft-950 font-['poppins'] px-4">
            <Divider size="xs" />
        
            
            
                <div className='flex gap-5 '>
                    <PostedJobs/>
                    <PostedJobDesc/>
                    
                   

                </div>
          

        </div>
    )
}
export default PostedJobsPage;