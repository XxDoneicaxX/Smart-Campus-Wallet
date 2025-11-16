import DashboardHeader from "../components/DashboardHeader";
import ProfileCard from "../components/ProfileCard";

export default function Profile() {
  return (
    <div className="px-2">
      <DashboardHeader title="My Profile" />

      <div className="mt-8 flex justify-center">
        <ProfileCard />
      </div>
    </div>
  );
}
