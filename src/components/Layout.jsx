import Navigation from "./Navigation";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex bg-neutral-950 text-neutral-100">
      <Navigation />

      <div className="flex-1 px-4 py-6 lg:px-8 pb-20">
        {children}
      </div>
    </div>
  );
}

