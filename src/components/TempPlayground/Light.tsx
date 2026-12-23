import styles from './Light.module.css'
function Light({color}) {
  return <div className={styles.light} style={{"background": color}}></div>
}
export default Light
