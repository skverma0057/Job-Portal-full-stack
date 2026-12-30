 import {jobList} from "../Data/JobsData";
import JobCard from "../Findjobs/JobCard";
 
 
 const RecommendedJob = () => {
    return(
           <div>
            <div className="text-xl font-semibold text-center mb-5">
            recommended jobs
        </div>
        <div className="flex  flex-col flex-wrap gap-5  ">
            {
                jobList.map((job:any,index:any) =>index<6&&
                    <JobCard key={index} {...job}/>
                )
            }

        </div>

        </div>
    )

 }
 export default RecommendedJob;