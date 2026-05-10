import StudentCard from "@/components/StudentCard";

function App() {
  return (
    <div>
      <StudentCard name="Luka" grade={95} isOnline={true} />
      <StudentCard name="Giorgi" grade={80} isOnline={false} />
    </div>
  );
}

export default App;
