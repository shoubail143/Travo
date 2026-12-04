// app/protected/layout.tsx
export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen flex flex-col items-center bg-[#FAF9F6] dark:bg-[#2C2B30]">
      <div className="flex-1 w-full flex flex-col items-center">
        <div className="w-full max-w-7xl p-5">{children}</div>
      </div>
    </main>
  );
}
