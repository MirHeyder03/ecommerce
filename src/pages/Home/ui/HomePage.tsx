import { Footer } from "@/widgets/Footer";
import { Header } from "@/widgets/Header";
import styles from "./HomePage.module.scss";
import { Spinner } from "@/shared/ui";

const HomePage = () => {
  return (
    <div className={styles.pageWrapper}>
      <Header />
      <main className={styles.content}>
        <h1>salam</h1>
        <Spinner />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
