import { motion } from "motion/react";

const Home = () => {
  return (
    <section>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Hola
      </motion.div>
    </section>
  );
};

export default Home;
