import React from "react";
import { IMAGES } from "../../constants/assets";
import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <footer className="bg-black text-white py-8">
            <div className=" px-20 border-t border-borderColor pt-6 rounded-t-3xl">
                <div className="flex flex-col md:flex-row justify-between items-center md:items-start">
                    {/* Logo Section */}
                    <div className="mb-6 md:mb-0">
                        <img
                            src={IMAGES.LOGO}
                            alt="Logo"
                            className="h-14"
                        />
                    </div>

                    {/* Links Section */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
                        <div>
                            <h3 className="font-semibold text-lg mb-2">
                                Company
                            </h3>
                            <ul className="space-y-1 text-paragraphColor">
                                <li>
                                    <a
                                        href="https://theshortfilmshow.com/about/"
                                        target="_blank"
                                    >
                                        About us
                                    </a>
                                </li>
                                <li>
                                    <Link to="/short-films">Short Films</Link>
                                </li>
                                <li>
                                    <Link to="/subscription">
                                        Subscription Plans
                                    </Link>
                                </li>
                                <li>
                                    <a
                                        href="https://help.theshortfilmshow.com/breach-notification"
                                        target="_blank"
                                    >
                                        Breach Notification
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="https://help.theshortfilmshow.com/content-submission"
                                        target="_blank"
                                    >
                                        Content Submission
                                    </a>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg mb-2">
                                Legal
                            </h3>
                            <ul className="space-y-1 text-paragraphColor">
                                <li>
                                    <a
                                        href="https://help.theshortfilmshow.com/user-terms"
                                        target="_blank"
                                    >
                                        User Terms
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="https://help.theshortfilmshow.com/partners"
                                        target="_blank"
                                    >
                                        Partners
                                    </a>
                                </li>

                                <li>
                                    <a
                                        href="https://theshortfilmshow.com/website-terms-of-use/"
                                        target="_blank"
                                    >
                                        Terms & Conditions
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="https://theshortfilmshow.com/privacy-policy/"
                                        target="_blank"
                                    >
                                        Privacy Policy
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="https://theshortfilmshow.com/cookie-policy/"
                                        target="_blank"
                                    >
                                        Cookies Policy
                                    </a>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg mb-2">
                                Support
                            </h3>
                            <ul className="space-y-1 text-paragraphColor">
                                <li>
                                    <a
                                        href="https://theshortfilmshow.com/contact-us/"
                                        target="_blank"
                                    >
                                        Contact Us
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="https://theshortfilmshow.com/faq/"
                                        target="_blank"
                                    >
                                        FAQs
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="https://help.theshortfilmshow.com/sponsorship-advertising"
                                        target="_blank"
                                    >
                                        Sponsorship & Advertising
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Copyright Section */}
                <div className="border-t border-borderColor mt-6 pt-6 text-center text-white text-sm">
                    Copyright 2025. All Rights Reserved
                </div>
            </div>
        </footer>
    );
};

export default Footer;
