// app/protected/page.tsx
export default function ProtectedPage() {
  return (
    <div className="flex flex-col gap-6 w-full pt-10">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold font-[Nunito_Sans] text-zinc-900 dark:text-zinc-100">
          Welcome to your Workspace
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400">
          This is a frontend-only protected view.
        </p>
      </div>

      {/* Render your custom UI here */}
      <div className="mt-8 p-10 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl flex items-center justify-center text-zinc-400">
        Your Project Manager UI goes here!
      </div>
    </div>
  );
}
