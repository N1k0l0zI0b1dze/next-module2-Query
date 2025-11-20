import { LocaleSwitcherSelect } from "@/features/i18n/components/LocalSwitcherSelect";
import { useTransition } from "react";


const Home = () => {

  const t = useTransition("HomePage");
  return <div>
    <LocaleSwitcherSelect />
    <h1>t{t("about")}</h1>
  </div>;
};

export default Home;
