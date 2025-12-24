
import { Link } from 'react-router-dom'
import styles from './LinkButton.module.css'

function LinkButton({to, text }){

    // propriedades importadas e porque :
    // to pra dizer  pra onde  Vai. 
    // text que sera usado
    
  return (
  <>
     <Link  className={styles.btn} to={to}>
         {text}
     </Link>
     
     
   </>
   )
}

export default LinkButton