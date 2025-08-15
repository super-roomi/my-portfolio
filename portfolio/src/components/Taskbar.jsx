import { useState } from "react";
import { FaInstagram } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa6";


function Taskbar() {
    const [open, setOpen] = useState(false)

    return (
        <>
            <div className="window glass taskbar w-full h-14 p-0 m-0">
                <div className="p-0 m-0">
                    <img src="/Start Regular.png" alt="" className="start-button" onClick={() => setOpen((prev) => !prev)} />
                    <div className=" ml-18 border w-14 h-13.5 pt-2 rounded glass border-white">
                        <img src="/ie.png" alt="" className="w-10 ml-1.5 mb-1" />
                    </div>
                    {open &&
                        <div className="flex start-menu glass window origin-bottom max-w-90">
                            <div className="flex-2/3 bg-white rounded m-2">
                                <button className="start-menu-sidebar-button w-full rounded h-7"><a href="https://github.com/super-roomi/Dyno-Music"></a>Dyno Repo</button>
                                <button className="start-menu-sidebar-button w-full rounded h-7"><a href="mathio3.netlify.app"></a>Math.io</button>
                                <button className="start-menu-sidebar-button w-full rounded h-7"><a href=""></a>Tugo</button>
                            </div>

                            <div className="flex-1/3 text-center m-2">
                                <button className="start-menu-sidebar-button w-full">hello</button>
                                <button className="start-menu-sidebar-button w-full">hello</button>
                                <button className="start-menu-sidebar-button w-full">hello</button>
                                <button className="start-menu-sidebar-button w-full">hello</button>
                                <button className="start-menu-sidebar-button w-full">hello</button>

                                <hr />

                                <p className="text-left text-xl mb-2 mt-2 mr-2">Socials: </p>
                                <div className="flex flex-col gap-y-2">
                                    <p className="flex gap-x-2">
                                        <FaInstagram className="text-xl" />
                                        <a className="mt-1" href="https://www.instagram.com/roomishere_/">Instagram</a>
                                    </p>
                                    <p className="flex gap-x-2">
                                        <FaGithub className="text-xl" />
                                        <a className="mt-1" href="https://github.com/super-roomi">Github</a>
                                    </p>
                                    <p className="flex gap-x-2">
                                        <FaFacebook className="text-xl" />
                                        <a className="mt-1" href="https://github.com/super-roomi">Facebook</a>
                                    </p>
                                </div>
                            </div>
                        </div>
                    }
                </div>
            </div>
        </>
    );
}

export default Taskbar;
