import {
  Button,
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
// import { ThemeSwitch } from "@/components/theme-switch";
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
  const user = useAuthStore((state) => state.user);
  const navigation = useNavigate();

  const logoutMutation = useLogout();
  const handleLogout = () => {
    logoutMutation.mutate();
  };
  const displayName =
    [user?.firstName, user?.lastName].filter(Boolean).join(" ").trim() ||
    user?.email ||
    "Signed In";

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
          <NavbarItem className="hidden sm:flex items-center gap-3">
            {!isAuthenticated ? (
                <Button color="primary" onPress={() => navigation("/login")}>
                  Login
                </Button>
            ) : (
                <>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-foreground">{displayName}</p>
                  </div>
                  <Button
                      color="danger"
                      isLoading={logoutMutation.isPending}
                      variant="flat"
                      onPress={handleLogout}
                  >
                    Logout
                  </Button>
                </>
            )}
            {/*<ThemeSwitch />*/}
          </NavbarItem>
        </NavbarContent>

        <NavbarContent className="sm:hidden basis-1 pl-4" justify="end">
          {/*<ThemeSwitch />*/}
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
            <NavbarMenuItem>
              {!isAuthenticated ? (
                  <Button
                      className="w-full"
                      color="primary"
                      onPress={() => navigation("/login")}
                  >
                    Login
                  </Button>
              ) : (
                  <div className="flex flex-col gap-3 pt-2">
                    <div>
                      <p className="text-xs uppercase tracking-[0.18em] text-default-500">
                        Signed In
                      </p>
                      <p className="text-sm font-semibold text-foreground">{displayName}</p>
                    </div>
                    <Button
                        className="w-full"
                        color="danger"
                        isLoading={logoutMutation.isPending}
                        variant="flat"
                        onPress={handleLogout}
                    >
                      Logout
                    </Button>
                  </div>
              )}
            </NavbarMenuItem>
          </div>
        </NavbarMenu>
      </HeroUINavbar>
  );
};
