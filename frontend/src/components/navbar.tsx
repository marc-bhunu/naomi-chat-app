import {
  Avatar,
  Button,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
  Link,
  Navbar as HeroUINavbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenu,
  NavbarMenuItem,
  NavbarMenuToggle,
} from "@heroui/react";
import type { NavbarProps as HeroNavbarProps } from "@heroui/react";
import { link as linkStyles } from "@heroui/theme";
import clsx from "clsx";
import { useNavigate } from "react-router-dom";

import { CheckUserLoggedIn } from "./PrivateRoute";

import { siteConfig } from "@/config/site";
import { ThemeSwitch } from "@/components/theme-switch";
import { useLogout } from "@/mutations/useAuthMutations";
import { useAuthStore } from "@/store/useAuthStore";

type AppNavbarProps = {
  maxWidth?: HeroNavbarProps["maxWidth"];
  wrapperClassName?: string;
};

export const Navbar = ({
  maxWidth = "xl",
  wrapperClassName,
}: AppNavbarProps) => {
  const { isAuthenticated } = CheckUserLoggedIn();
  const navigation = useNavigate();

  const logoutMutation = useLogout();
  const handleLogout = () => {
    logoutMutation.mutate();
  };

  return (
      <HeroUINavbar
        classNames={{
          wrapper: wrapperClassName,
        }}
        maxWidth={maxWidth}
        position="sticky"
      >
        <NavbarContent className="basis-1/5 sm:basis-full" justify="start">
          <NavbarBrand className="gap-3 max-w-fit">
            <Link
                className="flex justify-start items-center gap-1"
                color="foreground"
                href="/"
            >
              <p className="font-bold text-inherit">GSU Chat</p>
            </Link>
          </NavbarBrand>
        </NavbarContent>

        <NavbarContent className="hidden sm:flex gap-4" justify="center">
          <div className="hidden md:flex lg:flex gap-4 justify-start ml-2">
            {siteConfig.navItems.map((item) => (
                <NavbarItem key={item.href}>
                  <Link
                      className={clsx(
                          linkStyles({ color: "foreground" }),
                          "data-[active=true]:text-primary data-[active=true]:font-medium",
                      )}
                      color="foreground"
                      href={item.href}
                  >
                    {item.label}
                  </Link>
                </NavbarItem>
            ))}
          </div>
        </NavbarContent>

        <NavbarContent
            className="hidden sm:flex basis-1/5 sm:basis-full"
            justify="end"
        >
          <NavbarItem className="hidden sm:flex gap-2">

            <Dropdown placement="bottom-end">
              <DropdownTrigger>
                <Avatar
                    isBordered
                    as="button"
                    className="transition-transform"
                    color="secondary"
                    name="Jason Hughes"
                    size="sm"
                    src="https://i.pravatar.cc/150?u=a042581f4e29026704d"
                />
              </DropdownTrigger>
              <DropdownMenu aria-label="Profile Actions" variant="flat">
                {isAuthenticated ? (
                    <DropdownItem key="profile" className="h-14 gap-2">
                      <p className="font-semibold">Signed in as</p>
                      <p className="font-semibold">
                        {useAuthStore.getState().user?.email}
                      </p>
                    </DropdownItem>
                ) : null}
                {!isAuthenticated ? (
                    <DropdownItem
                        key="sign-in"
                        as={Button}
                        color="primary"
                        onClick={() => navigation("/login")}
                    >
                      Sign In
                    </DropdownItem>
                ) : null}
                {isAuthenticated && useAuthStore.getState().user?.enabled ? (
                    <DropdownItem
                        key="manage-account"
                        as={Link}
                        onClick={() => navigation("/manage-account")}
                    >
                      Manage Account
                    </DropdownItem>
                ) : null}
                {isAuthenticated ? (
                    <DropdownItem
                        key="logout"
                        as={Button}
                        color="danger"
                        onClick={handleLogout}
                    >
                      Log Out
                    </DropdownItem>
                ) : null}
              </DropdownMenu>
            </Dropdown>
            <ThemeSwitch />
          </NavbarItem>
        </NavbarContent>

        <NavbarContent className="sm:hidden basis-1 pl-4" justify="end">
          <ThemeSwitch />
          <NavbarMenuToggle />
        </NavbarContent>

        <NavbarMenu>
          <div className="mx-4 mt-2 flex flex-col gap-2">
            {siteConfig.navMenuItems.map((item, index) => (
                <NavbarMenuItem key={`${item}-${index}`}>
                  <Link
                      color={
                        index === 2
                            ? "primary"
                            : index === siteConfig.navMenuItems.length - 1
                                ? "danger"
                                : "foreground"
                      }
                      href=""
                      size="lg"
                  >
                    {item.label}
                  </Link>
                </NavbarMenuItem>
            ))}
          </div>
        </NavbarMenu>
      </HeroUINavbar>
  );
};
