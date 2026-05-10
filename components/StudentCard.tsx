type StudentCardProps = {
  name: string;
  grade: number;
  isOnline: boolean;
};

export default function StudentCard({ name, grade, isOnline }: StudentCardProps) {
  return (
    <div className="border rounded-lg p-4 shadow-sm">
      <h2 className="text-lg font-semibold">{name}</h2>
      <p>Grade: {grade}</p>
      <p>Status: {isOnline ? "Online" : "Offline"}</p>
    </div>
  );
}
