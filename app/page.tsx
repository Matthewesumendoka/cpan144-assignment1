// Main page of the Student Helper App
// Imports all components used in the application
import Navbar from "@/components/Navbar";
import WelcomeCard from "@/components/WelcomeCard";
import TaskTracker from "@/components/TaskTracker";
import MoodSelector from "@/components/MoodSelector";

export default function Home() {
  return (
    <main>
      <Navbar />

      <section className="container">
        {/* Welcome component */}
        <WelcomeCard
          name="Matthew"
          message="Welcome to my Student Helper App built with React and Next.js!"
        />
{/* Task tracking component */}
        <TaskTracker title="Study Task Tracker" />
{/* Mood selection component */}
        <MoodSelector studentName="Matthew" />
      </section>
    </main>
  );
}