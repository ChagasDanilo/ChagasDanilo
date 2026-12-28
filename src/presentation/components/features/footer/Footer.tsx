type Props = {
  name: string;
  jobTitle: string;
  location: string;
};

export function Footer({ name, jobTitle, location }: Props) {
  return (
    <footer className="bg-bg-base pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom,0px))]">
      <p className="mx-auto w-full max-w-6xl px-5 text-sm sm:px-8 text-fg-muted">
        © {new Date().getFullYear()} {name}, {jobTitle}. {location}.
      </p>
    </footer>
  );
}
