import React from "react";
import { Link } from "react-router";
import { NavMenu } from "@/components/layouts/NavMenu";

export const NavHeader = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo/Brand */}
          <div className="flex items-center">
            <Link
              to="/"
              className="text-2xl font-bold hover:text-primary transition-colors flex items-center"
            >
              <img
                src="/nimbusflow-icon.png"
                alt="nimbus flow icon"
                className="inline-block w-12 mr-2"
              />
              NimbusFlow
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <NavMenu />
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <span className="sr-only">Open main menu</span>
              {mobileMenuOpen ? (
                <svg
                  className="block h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="block h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-background border-t">
            <MobileNavLink
              to="/dashboard"
              onClick={() => setMobileMenuOpen(false)}
            >
              Dashboard
            </MobileNavLink>
            <MobileNavLink
              to="/projects"
              onClick={() => setMobileMenuOpen(false)}
            >
              Projects
            </MobileNavLink>
            <MobileNavLink
              to="/guests"
              onClick={() => setMobileMenuOpen(false)}
            >
              Guests
            </MobileNavLink>
            <MobileNavLink to="/live" onClick={() => setMobileMenuOpen(false)}>
              Live
            </MobileNavLink>
            <MobileNavLink
              to="/profile"
              onClick={() => setMobileMenuOpen(false)}
            >
              Profile
            </MobileNavLink>
          </div>
        </div>
      )}
    </header>
  );
};

function MobileNavLink({
  to,
  children,
  onClick,
}: {
  to: string;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="block px-3 py-2 rounded-md text-base font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
    >
      {children}
    </Link>
  );
}
