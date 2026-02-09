import '../App.css';
import { motion } from 'framer-motion';

const Contact = () => {
    return (
        <div className="page-container glass-panel">
            <div className="content-wrapper">
                <motion.h1 initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="page-title">Get in Touch</motion.h1>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="contact-info">
                    <p>hello@dogstudio.co</p>
                    <p>+1 (555) 123-4567</p>
                    <br />
                    <p>Chicago, IL</p>
                    <p>Namur, Belgium</p>
                </motion.div>
            </div>
        </div>
    );
};

export default Contact;
