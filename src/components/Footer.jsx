export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-3">
      <div className="text-center">
        <p className="text-sm">© {new Date().getFullYear()} Abhijit Mondal</p>
        <p className="text-xs mt-1">Built with React + Tailwind CSS</p>
      </div>
    </footer>
  );
}
