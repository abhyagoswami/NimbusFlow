import { Link } from "react-router";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "../ui/navigation-menu";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { ModeToggle } from "@/components/mode-toggle";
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
          <ModeToggle />
        </NavigationMenuItem>
        <NavigationMenuItem>
          <MenuLink to="profile">
            <Avatar>
              <AvatarImage
                src="https://freshc0w.github.io/odin-to-do-list/imgs/lazy-cow.gif"
                alt="User Avatar"
              />
              <AvatarFallback>FB</AvatarFallback>
            </Avatar>
          </MenuLink>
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
