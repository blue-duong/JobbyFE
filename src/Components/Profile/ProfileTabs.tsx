import React from "react";

interface ProfileTabsProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  tabs: { id: string; label: string }[];
  loggedInUserId: string;
  profile: any;
}

const ProfileTabs: React.FC<ProfileTabsProps> = ({
  activeTab,
  setActiveTab,
  tabs,
  loggedInUserId,
  profile,
}) => {
  return (
    <div className="flex flex-wrap border-b border-gray-300">
      {tabs
        .filter(
          (tab) =>
            profile.employee?.UserId === loggedInUserId ||
            !["applied", "approved"].includes(tab.id)
        )
        .map((tab) => (
          <button
            key={tab.id}
            className={`lg:flex-1 md:flex-1 py-2 text-center text-md font-semibold
              ${
                activeTab === tab.id
                  ? "border-b-4 rounded-tl-xl rounded-tr-xl bg-green-500 border-green-500 text-white max-w-64"
                  : "text-white border-gray-400 bg-gray-300 rounded-tl-xl rounded-tr-xl border max-w-64"
              }
              sm:flex-1 sm:text-sm sm:min-w-24 
              md:flex-1 md:text-sm md:min-w-32
              lg:flex-1 lg:text-md lg:min-w-48
              xl:flex-1 xl:text-lg xl:min-w-64`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
    </div>
  );
};

export default ProfileTabs;
