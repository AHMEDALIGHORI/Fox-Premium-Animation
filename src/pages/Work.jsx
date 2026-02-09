import '../App.css';
import { motion } from 'framer-motion';

const Work = () => {
    return (
        <div className="page-container glass-panel">
            <h1 className="page-title">Selected Work</h1>
            <div className="titles">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} img-title="tomorrowland" className="title">
                    <small>2020 - ONGOING</small>
                    <h1>Tomorrowland</h1>
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} img-title="navy-pier" className="title">
                    <small>2020 - ONGOING</small>
                    <h1> Navy Pier</h1>
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} img-title="msi-chicago" className="title">
                    <small>2020 - ONGOING</small>
                    <h1>  MSI Chicago</h1>
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} img-title="phone" className="title">
                    <small>2020 - ONGOING</small>
                    <h1>This Was Louise’s Phone</h1>
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} img-title="kikk" className="title">
                    <small>2020 - ONGOING</small>
                    <h1>KIKK Festival 2018</h1>
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} img-title="kennedy" className="title">
                    <small>2020 - ONGOING</small>
                    <h1>The Kennedy Center</h1>
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} img-title="opera" className="title">
                    <small>2020 - ONGOING</small>
                    <h1>Royal Opera Of Wallonia</h1>
                </motion.div>
            </div>
            <div className="images">
                <img id='tomorrowland' src="/tommorowland.png" alt="" />
                <img id='navy-pier' src="/navy-pier.png" alt="" />
                <img id='msi-chicago' src="/msi-chicago.png" alt="" />
                <img id='phone' src="/phone.png" alt="" />
                <img id='kikk' src="/kikk.png" alt="" />
                <img id='kennedy' src="/kennedy.png" alt="" />
                <img id='opera' src="/opera.png" alt="" />
            </div>
        </div>
    );
};

export default Work;
