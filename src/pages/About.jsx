import '../App.css';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <div className="page-container glass-panel">
            <div className="content-wrapper">
                <motion.h1 initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="page-title">About Us</motion.h1>
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
                    Dogstudio is a multidisciplinary creative studio at the intersection of art, design and technology.
                    We are a pack of designers, developers, and strategists who believe in the power of good shit.
                </motion.p>
                <br />
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                    We craft immersive digital experiences, brand identities, and interactive installations that leave a lasting impression.
                </motion.p>
            </div>
        </div>
    );
};

export default About;
