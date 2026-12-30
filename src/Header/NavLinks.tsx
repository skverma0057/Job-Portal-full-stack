
import { Link, useLocation } from "react-router-dom";

const NavLinks = () => {

    const links = [
        { name: "FIND JOBS", url: "/find-jobs" },
        { name: "FIND TALENT", url: "/find-talent" },
        { name: "POST JOB", url: "/post-job" },
        { name: "POSTED JOB", url: "/posted-job" },
        {name:"Job History",url:"job-history"},
    ];

    const location = useLocation();

    return (
        <div className="flex gap-5 h-full items-center text-mine-shaft-400">

            {links.map((link, index) => (
                <div
                    key={index}
                    className={`${
                        location.pathname === link.url
                            ? "border-bright-sun-400 text-bright-sun-400"
                            : "border-transparent"
                    } border-t-[3px] h-full flex items-center`}
                >

                    <Link to={link.url}>
                        {link.name}
                    </Link>

                </div>
            ))}

        </div>
    );
};

export default NavLinks;
