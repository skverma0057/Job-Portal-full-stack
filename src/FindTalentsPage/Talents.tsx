//  import { jobList } from "../Data/JobsData";
// import JobCard from "./JobCard";
import { talents } from "../Data/TalentData";
 import Sort from "../Findjobs/Sort";
import TalentCard from "./TalentCard";
 const Talents = ()=>{
    return(
        <div  className="p-5 ">
        <div className="flex justify-between">
            <div className="text-2xl font-semibold">
               Talents
            </div>
          <Sort/>
        </div>
      
        <div className="mt-10 flex flex-wrap gap-5 justify-between px-20">
         {
            talents.map((talent , index) => index<6&&
                <TalentCard key={index} {...talent}/>)
 
         }
           
            

        </div>
       
       
        </div>

    )
 }

 export default Talents;