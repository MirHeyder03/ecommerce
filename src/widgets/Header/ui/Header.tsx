import styles from "./Header.module.scss";
import LogoIcon from "@/shared/assets/icons/Logo.svg?react";
import MapPin from "@/shared/assets/icons/MapPin.svg?react";
import SearchIcon from "@/shared/assets/icons/Search.svg?react";
import UsersIcon from "@/shared/assets/icons/Users.svg?react";
import { AppIcon, Button, Input } from "@/shared/ui";
import { LanguageSwitcher } from "./LanguageSwitcher/LanguageSwitcher";
import { ThemeSwitcher } from "./ThemeSwitcher/ThemeSwitcher";
import { useNavigate } from "react-router";
import { routePaths } from "@/shared/config";
import { useTranslation } from "react-i18next";

export const Header = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleLogoClick = () => {
    navigate(routePaths.login);
  };

  return (
    <header className={styles.header}>
      <div className={styles.section}>
        <LogoIcon className={styles.logo} />
        <Button theme="ghost">
          <AppIcon Icon={MapPin} />
          <span>Baku</span>
        </Button>
      </div>
      <div className={styles.section}>
        <Input
          rounded
          placeholder="Search by"
          Icon={<AppIcon size={18} Icon={SearchIcon} />}
        />
      </div>
      <div className={styles.section}>
        <Button theme="secondary">{t("header.cart")}</Button>
        <Button onClick={handleLogoClick} theme="outline">
          <AppIcon Icon={UsersIcon} />
          <span>{t("header.login")}</span>
        </Button>
        <ThemeSwitcher />
        <LanguageSwitcher />
      </div>
    </header>
  );
};
