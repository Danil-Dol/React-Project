import styles from './style/sitestyle.module.css'

function Card({children})
{
  return (
    <div className={styles.styleForCard}>
      {children}
    </div>
  )
}

export default Card;