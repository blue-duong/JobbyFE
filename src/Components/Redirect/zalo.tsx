import React from "react";

const ZaloButton: React.FC = () => {
    const goToMessenger = () => {
        window.open("https://zalo.me/0355938634", "_blank");
    };

    return (
        <div className="z-50 bg-blue-200 fixed bottom-8  right-4 rounded-full shadow-lg hover:bg-blue-300 w-10 h-10 sm:w-14 sm:h-14 transition duration-300 flex justify-center items-center">
            <button
                onClick={goToMessenger}
                className="bg-blue-300 rounded-full shadow-lg  hover:bg-blue-300 w-8 h-8 sm:w-12 sm:h-12 transition duration-300 animate-wiggle animate-pulse flex justify-center items-center"
            >
                <img src="https://res.cloudinary.com/dyilvah0c/image/upload/v1740820568/Jobby/hibhucx25kpldxxkuvvf.png" alt="Zalo" className="rounded-full w-6 h-6  sm:w-10 sm:h-10" />
            </button>
        </div>

    );
};

export default ZaloButton;