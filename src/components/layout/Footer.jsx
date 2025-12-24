import {FaFacebook, FaInstagram, FaLinkedin, FaGithub} from 'react-icons/fa'

import styles from './Footer.module.css'

function Footer(){
    return(
        <>
          <footer>
            <ul className={styles.social_list}>
                <li><FaFacebook/></li>
                <li><FaInstagram/></li>
                <li><FaLinkedin/></li> 
                <li><FaGithub/></li>
            </ul>
            <p>
              <span>Costs </span> &copy;   2025
            </p>
         </footer>

   
        </>
    )
}

export default Footer