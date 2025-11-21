import styles from './style/sitestyle.module.css'

function ButtonCard({children})
{
  return (
    <button className={styles.styleForButtonCard}>
        {children}
    </button>
  )
}

export default ButtonCard;