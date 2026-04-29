import FooterLink from "./FooterLink";

function MainFooter() {
  return (
    <footer className="w-full border-t border-white/5 bg-[#0a0a0a] py-5 px-5 mt-5">

      <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-10">

        {/* left side */}
        <div>
          <h2 className="text-2xl font-bold text-white">
            DevCollab
          </h2>

          <p className="text-sm text-blue-200/50 mt-5 uppercase">
            © 2026 DevCollab. Engineered for the kinetic monolith.
          </p>
        </div>

        {/* right side */}
        <div className="flex flex-col gap-1 text-sm uppercase text-blue-200/50">
          <FooterLink>System Status</FooterLink>
          <FooterLink>Terms of Service</FooterLink>
          <FooterLink>Privacy Policy</FooterLink>
          <FooterLink>Security</FooterLink>
        </div>

      </div>

    </footer>
  );
}

export default MainFooter;