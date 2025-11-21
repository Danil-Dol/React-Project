import styles from './style/sitestyle.module.css'

function CustomHeader()
{
  return (
    <div className={styles.styleForHeader}>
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

export default CustomHeader;