import React from "react";

const MessengerButton: React.FC = () => {
    const goToMessenger = () => {
        window.open("https://www.facebook.com/messages/t/393634817164067", "_blank");
    };

    return (
        <div className="z-50 bg-blue-200 fixed bottom-24 right-4 rounded-full shadow-lg hover:bg-blue-300 w-10 h-10 sm:w-14 sm:h-14 transition duration-300 flex justify-center items-center">
            <button
                onClick={goToMessenger}
                className="bg-blue-300 rounded-full shadow-lg hover:bg-blue-300 w-8 h:8 sm:w-12 sm:h-12 transition duration-300 animate-wiggle animate-pulse"
            >
                <img src="https://res.cloudinary.com/dyilvah0c/image/upload/v1740818390/Jobby/taoc2tdlfjxcxhodkbh0.png" alt="Messenger" className="" />
            </button>
        </div>

    );
};

export default MessengerButton;