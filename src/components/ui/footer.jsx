import styles from './style/sitestyle.module.css'

function CustomFooter()
{
  return (
    <div className={styles.styleForFooter}>
      <ul className={styles.styleForUl}>
          <li className={styles.styleForLi}>
            <a className={styles.styleForA} href='#'>Главная</a>
          </li>
          <li className={styles.styleForLi}>
            <a className={styles.styleForA} onClick={() => alert("«О нас» пока не реализовано!")}>О нас</a>
          </li>
          <li className={styles.styleForLi}>
            <a className={styles.styleForA} onClick={() => alert("«Тех.поддержка» пока не реализовано!")}>Тех.поддержка</a>
          </li>
        </ul>
    </div>
  )
}

export default CustomFooter;