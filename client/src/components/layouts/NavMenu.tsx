import { Link } from "react-router";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "../ui/navigation-menu";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { AnimatedThemeToggler } from "@/components/magicui/animated-theme-toggler";
import { Button } from "@/components/ui/button";
import * as Typography from "@/components/ui/typography";

export const NavMenu = () => {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <MenuLink to="/dashboard">Dashboard</MenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <MenuLink to="/projects">Projects</MenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <MenuLink to="/guests">Guests</MenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <MenuLink to="/live">Live</MenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <AnimatedThemeToggler />
        </NavigationMenuItem>
        <NavigationMenuItem>
          {/* TODO: implement hiding logic when the user is authenticated */}
          {/* <MenuLink to="profile">
            <Avatar>
              <AvatarImage
                src="https://freshc0w.github.io/odin-to-do-list/imgs/lazy-cow.gif"
                alt="User Avatar"
              />
              <AvatarFallback>FB</AvatarFallback>
            </Avatar>
          </MenuLink> */}
        </NavigationMenuItem>
        <NavigationMenuItem>
          <Button variant="outline" className="rounded-full">
            <Link to="/signin">
              <Typography.Small>Sign In</Typography.Small>
            </Link>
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
