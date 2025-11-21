import styles from './style/sitestyle.module.css'

function MyButton({children})
{
  return (
    <div className={styles.styleForContainer}>
      {children}
    </div>
  )
}

export default MyButton;