import FooterLink from "./FooterLink";

function MainFooter() {
  return (
    <footer className="w-full border-t border-white/5 bg-[#0a0a0a] py-5 px-10 mt-5">
      <div className="w-full max-w-7xl mx-auto flex   justify-between items-start  gap-5">
        {/* left side */}
        <div>
          <h2 className="text-2xl font-bold py-4 text-white">DevCollab</h2>

          <div className="flex  gap-74 text-sm uppercase text-blue-200/50">
            <FooterLink>System Status</FooterLink>
            <FooterLink>Terms of Service</FooterLink>
            <FooterLink>Privacy Policy</FooterLink>
            <FooterLink>Security</FooterLink>
          </div>

          <p className="text-sm text-blue-200/50 mt-5 uppercase">
            © 2026 DevCollab. Engineered for the kinetic monolith.
          </p>
        </div>

       
      </div>
    </footer>
  );
}

export default MainFooter;
