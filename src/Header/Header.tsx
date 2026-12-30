import {
    IconDeviceGamepad3,
    IconBell,
    IconSettings
} from '@tabler/icons-react';

import { Avatar, Indicator } from '@mantine/core';
import NavLinks from './NavLinks';


const Header = () => {
    return (
        <div className="w-full bg-mine-shaft-900 text-white h-20 flex justify-between px-8 items-center  font-['poppins']">

            {/* Logo */}
            <div className="flex items-center gap-2 text-2xl font-bold  text-bright-sun-400">
                <IconDeviceGamepad3 className="h-10 w-10 text-bright-sun-400" />
                <div>ijobs</div>
            </div>

            {/* Navigation */}
            <NavLinks />

            {/* Profile */}
            <div className="flex gap-5 items-center">
               

                <div className="flex gap-2 items-center">
                    <div>Marshal</div>
                   
                    <Avatar src="/avatar.png" alt="Profile" />
                </div>
                <div className="bg-mine-shaft-800 p-1.5 rounded-md">
                <IconSettings stroke={1.5} className="cursor-pointer" />
                 </div>
                <div className="bg-mine-shaft-800 p-1.5 rounded-md">
                     <Indicator processing color="brightSun.4" offset={4} size={10}  rounded-md>
                      <IconBell stroke={1.5} className="cursor-pointer" />
                     </Indicator>
               
                  </div>
            </div>

        </div>
    );
};

export default Header;