


import { TextInput, Avatar } from '@mantine/core';
import { IconSearch } from '@tabler/icons-react';

const DreamJob = () => {
    return (
        <div className=" min-h-[600px] flex justify-between items-center px-20">

            {/* Left Section */}
            <div className="flex flex-col gap-6 w-[45%]">

                <div className="text-6xl font-bold text-mine-shaft-100">
    Find your
    <span className="text-bright-sun-400"> dream</span>
    <span className="text-bright-sun-400"> job</span> with us
</div>
     
           

              

                <div className="text-mine-shaft-400 text-lg">
                    Good life begins with a good company. Start exploring
                    thousands of jobs in one place.
                </div>

                {/* Search Section */}
                <div className="flex gap-3 items-end">

                    <TextInput
                        className="bg-mine-shaft-800 rounded-lg p-1 px-2 text-mine-shaft-100 [&_input]:text-mine-shaft-100 flex-1"
                        variant="unstyled"
                        label="Job Title"
                        placeholder="Software Engineer"
                    />

                    <TextInput
                        className="bg-mine-shaft-800 rounded-lg p-1 px-2 text-mine-shaft-100 [&_input]:text-mine-shaft-100 flex-1"
                        variant="unstyled"
                        label="Job Type"
                        placeholder="Full-time"
                    />

                    <button
                        type="button"
                        className="flex justify-center items-center h-14 w-20 bg-bright-sun-400 rounded-lg text-mine-shaft-100 p-2 cursor-pointer hover:bg-bright-sun-300"
                    >
                        <IconSearch stroke={2} className="h-[85%] w-[85%]" />
                    </button>

                </div>
            </div>

            {/* Right Section */}
            <div className="w-[55%] flex justify-center items-center">

                <div className="w-[30rem] relative">

                    {/* Main Image */}
                    <img
                        src="/Boy.png"
                        alt="Dream Job"
                        className="w-full"
                    />

                    {/* Got Jobs Card */}
                    <div className="w-fit border border-bright-sun-400 rounded-lg p-2 backdrop-blur-md text-sm absolute top-[50%] -right-10">

                        <div className="text-center mb-1 text-sm text-mine-shaft-300">
                            10k+ got jobs
                        </div>

                        <Avatar.Group>
                            <Avatar src="/avatar.png" />
                            <Avatar src="/avatar1.png" />
                            <Avatar src="/avatar2.png" />
                            <Avatar>+9k</Avatar>
                        </Avatar.Group>

                    </div>

                    {/* Google Job Card */}
                    <div className="w-fit border border-bright-sun-400  rounded-lg p-2 backdrop-blur-md text-sm absolute top-[28%] gap-3 flex flex-col -left-5">

                        {/* Company Details */}
                        <div className="flex gap-2 items-center mb-1">

                            <div className="w-10 h-10 p-1 bg-mine-shaft-800 rounded-lg">
                                <img
                                    src="/Icons/Google.png"
                                    alt="Google"
                                    className="w-full h-full object-contain"
                                />
                            </div>

                            <div className="text-mine-shaft-300 text-sm">
                                <div>Software Engineer</div>

                                <div className="text-mine-shaft-300 text-xs">
                                    New York
                                </div>
                            </div>

                        </div>

                        {/* Job Information */}
                        <div className="flex justify-around gap-2 text-mine-shaft-300 text-xs">
                            <span>1 day ago</span>
                            <span>120 applications</span>
                        </div>

                    </div>

                </div>
            </div>

        </div>
    );
};

export default DreamJob;

