



import {
    IconDeviceGamepad3,
    IconBrandFacebook,
    IconBrandInstagram,
    IconBrandX
} from '@tabler/icons-react';

import { footerLinks } from '../Data/Data';

const Footer = () => {
    return (
        <div className="pt-20 pb-5 flex flex-wrap gap-10 justify-around bg-mine-shaft-900 font-['poppins']">

            {/* Logo and social links */}
            <div className="w-1/4 flex flex-col gap-4">

                <div className="flex items-center gap-2 text-2xl font-bold text-bright-sun-400">
                    <IconDeviceGamepad3
                        className="h-6 w-6"
                        stroke={2.5}
                    />
                    <div>ijobs</div>
                </div>

                <div className="text-sm text-mine-shaft-300">
                    Job portal with user profiles, skill updates,
                    certifications, work experience and admin job postings.
                </div>

                <div className="flex gap-3 text-bright-sun-400 
                    [&>div]:bg-mine-shaft-900
                    [&>div]:p-2
                    [&>div]:rounded-full
                    [&>div]:cursor-pointer
                    [&>div]:hover:bg-mine-shaft-700">

                    <div><IconBrandFacebook stroke={2} /></div>
                    <div><IconBrandInstagram stroke={2} /></div>
                    <div><IconBrandX stroke={2} /></div>

                </div>
            </div>

            {/* Footer navigation links */}
            {footerLinks.map((item, index) => (
                <div key={index}>

                    <div className="text-lg font-semibold mb-4 text-bright-sun-400">
                        {item.title}
                    </div>

                    {item.links.map((link, index) => (
                        <div
                            key={index}
                            className="text-mine-shaft-300 text-sm
                            hover:text-bright-sun-400
                            cursor-pointer mb-2
                            hover:translate-x-2
                            transition duration-300 ease-in-out"
                        >
                            {link}
                        </div>
                    ))}

                </div>
            ))}

        </div>
    );
};

export default Footer;
