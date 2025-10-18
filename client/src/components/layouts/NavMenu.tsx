import { Link, useNavigate } from "react-router";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "../ui/navigation-menu";
import { AnimatedThemeToggler } from "@/components/magicui/animated-theme-toggler";
import { Button } from "@/components/ui/button";
import * as Typography from "@/components/ui/typography";
import { useAuth } from "@/contexts/AuthContext";
import { LogIn, LogOut } from "lucide-react";

export const NavMenu = () => {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleClick = async () => {
    if (isAuthenticated) {
      await logout();
    }

    return navigate("/signin");
  };
  return (
    <NavigationMenu>
      <NavigationMenuList>
        {isAuthenticated && (
          <NavigationMenuItem>
            <MenuLink to="/dashboard">Dashboard</MenuLink>
          </NavigationMenuItem>
        )}
        {isAuthenticated && (
          <NavigationMenuItem>
            <MenuLink to="/projects">Projects</MenuLink>
          </NavigationMenuItem>
        )}
        {isAuthenticated && (
          <NavigationMenuItem>
            <MenuLink to="/guests">Guests</MenuLink>
          </NavigationMenuItem>
        )}
        <NavigationMenuItem>
          <MenuLink to="/live">Live</MenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <AnimatedThemeToggler />
        </NavigationMenuItem>
        <NavigationMenuItem></NavigationMenuItem>
        <NavigationMenuItem>
          <Button
            variant={isAuthenticated ? "destructive" : "outline"}
            className="rounded-full"
            onClick={handleClick}
          >
            {isAuthenticated ? (
              <>
                <LogOut className="w-4 h-4" />
                <Typography.Small>Sign Out</Typography.Small>
              </>
            ) : (
              <>
                <LogIn className="w-4 h-4" />
                <Typography.Small>Sign In</Typography.Small>
              </>
            )}
          </Button>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
};

function MenuLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <NavigationMenuLink
      asChild
      className="hover:text-primary transition-colors"
    >
      <Link to={to}>{children}</Link>
    </NavigationMenuLink>
  );
}
