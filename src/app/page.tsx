import ProgressCounter from '@/components/ProgressCounter';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-8 px-4">
      <div className="container mx-auto">
        <ProgressCounter />
      </div>
    </div>
  );
}
